"""Browser smoke test for the standalone interview studio."""
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen

import pytest
pytest.importorskip("playwright.sync_api")
from playwright.sync_api import sync_playwright, expect

def test_interview_walkthrough(tmp_path):
    env = dict(os.environ, DATABASE_URL="sqlite:///" + str(tmp_path / "demo.db"),
               JA_INTERVIEW_DEMO="1", JA_INTERVIEW_LIVE="0", GEMINI_API_KEY="")
    proc = subprocess.Popen([sys.executable, "-m", "uvicorn", "apps.api.main:app",
                             "--host", "127.0.0.1", "--port", "8766"],
                            cwd=Path(__file__).resolve().parents[2], env=env)
    try:
        for _ in range(120):
            try:
                with urlopen("http://127.0.0.1:8766/health", timeout=1) as r:
                    if r.status == 200:
                        break
            except OSError:
                time.sleep(.25)
        else:
            raise AssertionError("Demo API failed to start")
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto("http://127.0.0.1:8766/interview")
            expect(page.locator("#status")).to_contain_text("Backend ready")
            page.locator("#check").click()
            expect(page.locator("#verdict")).to_have_text("LIVE · BLOCK")
            expect(page.locator("#steps")).to_contain_text("Steps 2-4 skipped")
            page.locator("#text").fill("Insurance coverage is subject to policy terms.")
            page.locator("#check").click()
            expect(page.locator("#verdict")).to_have_text("LIVE · REVIEW")
            expect(page.locator("#steps")).to_contain_text("Verification incomplete")
            page.locator("#showRecording").click()
            expect(page.locator("#verdict")).to_contain_text("RECORDED")
            expect(page.locator("#status")).to_contain_text("not a verdict on your input")
            page.locator("#generate").click()
            expect(page.locator("#verdict")).to_contain_text("RECORDED")
            assert not errors, errors
            browser.close()
    finally:
        proc.terminate()
        proc.wait(timeout=10)
