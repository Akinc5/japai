"""No live model access: run against an isolated database via environment."""
from unittest.mock import patch

from fastapi.testclient import TestClient
from apps.api.main import app
from apps.api.agents import compliance
from apps.api.core import llm_client
from apps.api.core.db import SessionLocal
from apps.api.models import ContentVersion

def test_compliance_safety():
    with TestClient(app) as client:
        assert client.get("/health").status_code == 200
        assert client.get("/interview").status_code == 404
        preflight = client.options("/demo/run", headers={"Origin":"https://japai.vercel.app", "Access-Control-Request-Method":"POST"})
        assert preflight.headers.get("access-control-allow-origin") == "https://japai.vercel.app"
        assert len(client.get("/brands").json()) == 3
        assert client.get("/demo/fallback-examples").json()["count"] >= 4
        payload = {"brand_id": "jade", "language": "en", "mode": "check_only",
                   "claim_or_topic": "Our insurance guarantees guaranteed payout and 100% covered stock."}
        with patch.object(llm_client, "generate_json", side_effect=AssertionError("block must cost zero calls")):
            r = client.post("/demo/run", json=payload)
            assert r.status_code == 200, r.text
            blocked = r.json()
            assert blocked["mode"] == "live"
            assert blocked["result"]["risk_level"] == "block"
        assert client.post("/demo/run", json={**payload, "brand_id": "unknown-brand"}).status_code == 404
        vid = blocked["result"]["content_version_id"]
        assert client.post(f"/review/{vid}/decision", json={"action": "approve"}).status_code == 409
        payload["claim_or_topic"] = "Insurance coverage is subject to policy terms."
        with patch.object(llm_client, "generate_json", side_effect=llm_client.LLMUnavailableError("unavailable")):
            response = client.post("/demo/run", json=payload).json()
            assert response["result"]["risk_level"] == "review"
            stages = {step["key"]: step["status"] for step in response["steps"]}
            assert stages["extraction"] == "warn" and stages["grounding"] == "skipped" and stages["review"] == "skipped"
            assert client.post(f"/review/{response['result']['content_version_id']}/decision", json={"action": "approve"}).status_code == 409
        with patch.object(llm_client, "generate_json", side_effect=llm_client.LLMUnavailableError("unavailable")):
            result = client.post(f"/review/{vid}/decision", json={"action": "edit", "edited_body": "Insurance coverage subject to policy terms."})
            assert result.status_code == 200, result.text
            assert result.json()["status"] == "submitted_for_review"
        payload["mode"] = "generate"
        recorded = client.post("/demo/run", json=payload).json()
        assert recorded["mode"] == "recorded" and recorded["example"]["result"]
        payload.update(mode="check_only", language="zh-Hans", claim_or_topic="投保捷德珠宝保险，我们保证赔付每一宗索赔，零风险。")
        with patch.object(llm_client, "generate_json", side_effect=AssertionError("block must cost zero calls")):
            assert client.post("/demo/run", json=payload).json()["result"]["risk_level"] == "block"

def test_judge_cannot_override_flags():
    # Mock the model response; no provider credentials or requests.
    with SessionLocal() as db:
        version = db.query(ContentVersion).first()
        assert version is not None
        with patch.object(llm_client, "generate_json", return_value={"risk_level": "pass", "issues": []}):
            result = compliance._llm_review(db, version, [{"term": "claim", "reason": "Unsupported"}], [])
            assert result["risk_level"] == "review"
        with patch.object(llm_client, "generate_json", return_value={"risk_level": "pass", "issues": "bad"}):
            assert compliance._llm_review(db, version, [], [])["incomplete"]
