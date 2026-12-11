"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { API_BASE_URL, fetchQuotaStatus, runDemo, BrandSummary, DemoRunResponse, DemoStep, DemoResult, QuotaStatus } from "@/lib/api";

const LANGUAGES = [
  ["en", "English"], ["zh-Hans", "Simplified Chinese"], ["ms", "Malay"], ["id", "Indonesian"],
];
const EXAMPLES = [
  { title: "Prohibited guarantee", text: "Our insurance policy offers guaranteed payout and 100% covered stock.", language: "en" },
  { title: "Qualified coverage", text: "Insurance coverage is subject to policy terms, exclusions and assessment.", language: "en" },
  { title: "Unsupported comparison", text: "Our insurance settles claims faster than any other insurer in Singapore.", language: "en" },
  { title: "Chinese guarantee", text: "投保捷德珠宝保险，我们保证赔付每一宗索赔，零风险。", language: "zh-Hans" },
];
const VERDICTS = {
  pass: { label: "Passed automated screening", note: "A human reviewer must still approve this content." },
  review: { label: "Needs human review", note: "Inspect the issues or incomplete checks before making a decision." },
  block: { label: "Blocked", note: "Revise the wording and run the compliance checks again." },
};
type Mode = "check_only" | "generate";
type RecordedRun = { title?: string; claim_or_topic?: string; brand_name?: string; language?: string; result?: DemoResult; steps?: DemoStep[] };

function Pipeline({ steps }: { steps: DemoStep[] }) {
  return <div className="studio-pipeline">{steps.map((step, i) => (
    <div className="studio-stage" key={step.key + i}>
      <span className={"stage-mark stage-" + step.status}>{step.status === "pass" ? "✓" : step.status === "fail" ? "!" : step.status === "skipped" ? "–" : "·"}</span>
      <div><strong>{step.label}</strong><span className="stage-state">{step.status}</span><p>{step.detail}</p>
      {!!step.terms?.length && <div className="studio-chips">{step.terms.map(term => <span key={term}>{term}</span>)}</div>}
      </div>
    </div>
  ))}</div>;
}

export default function ComplianceStudio() {
  const [brands, setBrands] = useState<BrandSummary[]>([]);
  const [brand, setBrand] = useState("");
  const [language, setLanguage] = useState("en");
  const [mode, setMode] = useState<Mode>("check_only");
  const [text, setText] = useState(EXAMPLES[0].text);
  const [quota, setQuota] = useState<QuotaStatus | null>(null);
  const [connection, setConnection] = useState<"connecting" | "ready" | "error">("connecting");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [response, setResponse] = useState<DemoRunResponse | null>(null);
  const [recordings, setRecordings] = useState<RecordedRun[]>([]);
  const [recordingsError, setRecordingsError] = useState("");
  const [selectedRecording, setSelectedRecording] = useState<RecordedRun | null>(null);

  async function connect() {
    setConnection("connecting"); setError("");
    try {
      const health = await fetch(API_BASE_URL + "/health", { cache: "no-store", signal: AbortSignal.timeout(60000) });
      if (!health.ok) throw new Error("API health check returned " + health.status);
      const res = await fetch(API_BASE_URL + "/brands", { cache: "no-store", signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error("Brand service returned " + res.status);
      const data: BrandSummary[] = await res.json();
      if (!Array.isArray(data) || !data.length) throw new Error("No brands found in the backend.");
      setBrands(data); setBrand(prev => data.some(b => b.brand_id === prev) ? prev : (data.find(b => b.slug === "jade") || data[0]).brand_id);
      setConnection("ready");
      fetchQuotaStatus().then(setQuota).catch(() => setQuota(null));
    } catch (e) { setConnection("error"); setError(e instanceof Error ? e.message : "Backend unavailable."); }
  }
  useEffect(() => { void connect(); }, []);
  function resetResult() { setResponse(null); setSelectedRecording(null); setError(""); }
  async function submit() {
    if (!brand || busy || connection !== "ready" || text.trim().length < 8) return;
    setBusy(true); resetResult();
    try {
      const data = await runDemo({brand_id: brand, language, mode, claim_or_topic: text.trim()});
      setResponse(data); if (data.quota) setQuota(data.quota);
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed. Try again."); }
    finally { setBusy(false); }
  }
  async function loadRecordings() {
    setRecordingsError("");
    try {
      const r = await fetch(API_BASE_URL + "/demo/fallback-examples", { cache: "no-store", signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error("Archived examples unavailable.");
      const d = await r.json(); setRecordings((d.examples || []).filter((x: RecordedRun) => x.result));
    } catch (e) { setRecordingsError(e instanceof Error ? e.message : "Could not load examples."); }
  }
  const archived: RecordedRun | undefined = selectedRecording || (response?.mode === "recorded" ? response.example : undefined);
  const actual = response?.mode === "live" && !selectedRecording;
  const result = actual ? response?.result : archived?.result;
  const steps = actual ? response?.steps : archived?.steps;
  const verdict = result?.risk_level ? VERDICTS[result.risk_level] : null;

  return (
    <main className="studio-shell">
      <div className="studio-heading">
        <div><div className="studio-eyebrow">CONTENT GOVERNANCE</div><h1>Compliance workspace</h1><p>Check existing copy or generate a brand-specific draft, inspect each policy check, then hand off to human review.</p></div>
        <div className="studio-connect"><span className={"connection-dot " + connection}></span>{connection === "ready" ? "Backend connected" : connection === "connecting" ? "Connecting to backend…" : "Backend unavailable"}<button className="studio-link" disabled={busy || connection === "connecting"} onClick={connect}>Reconnect</button></div>
      </div>
      <nav className="studio-flow" aria-label="Content workflow"><span><b>01</b> Choose brand</span><span><b>02</b> Create or check</span><span><b>03</b> Inspect evidence</span><Link href="/review"><b>04</b> Human review →</Link></nav>
      {error && <div className="studio-alert" role="alert">{error} {connection === "error" && "The hosted API may be waking up. Reconnect to try again."}</div>}
      <div className="studio-grid">
        <section className="studio-panel">
          <div className="studio-eyebrow">INPUT</div><h2>Marketing copy</h2>
          <div className="studio-mode" role="group" aria-label="Choose operation">
            <button aria-pressed={mode === "check_only"} disabled={busy} onClick={() => {setMode("check_only"); resetResult();}}>Check existing copy</button>
            <button aria-pressed={mode === "generate"} disabled={busy} onClick={() => {setMode("generate"); setLanguage("en"); setText("Protecting jewellery stock in transit"); resetResult();}}>Generate + check</button>
          </div>
          <div className="studio-fields">
            <label>Brand<select value={brand} disabled={busy || !brands.length} onChange={e => {setBrand(e.target.value);resetResult();}}><option value="" disabled>Choose brand</option>{brands.map(b => <option key={b.brand_id} value={b.brand_id}>{b.name}</option>)}</select></label>
            <label>Language<select value={language} disabled={busy} onChange={e => {setLanguage(e.target.value);resetResult();}}>{LANGUAGES.map(([code,name]) => <option key={code} value={code}>{name}</option>)}</select></label>
          </div>
          <label className="studio-label" htmlFor="copy">{mode === "generate" ? "Topic / content brief" : "Copy to evaluate exactly as written"}</label>
          <textarea id="copy" maxLength={300} rows={6} value={text} disabled={busy} onChange={e => {setText(e.target.value);resetResult();}} />
          <div className="studio-actions"><span>{text.length}/300</span><button className="studio-primary" disabled={busy || connection !== "ready" || !brand || text.trim().length < 8} onClick={submit}>{busy ? "Running checks…" : mode === "generate" ? "Generate and check" : "Run compliance checks"}</button></div>
          <p className="studio-muted">{mode === "generate" ? "Generation requires a server-side Gemini key. No publishing occurs here." : "Literal checking runs the deterministic screen first; a blocklist hit uses no Gemini calls."}</p>
          <div className="studio-examples"><strong>Try a sample</strong><div>{EXAMPLES.map(ex => <button className="studio-chip-button" disabled={busy} key={ex.title} onClick={() => {setMode("check_only");setText(ex.text);setLanguage(ex.language);resetResult();}}>{ex.title}</button>)}</div></div>
          {quota && <p className="studio-muted">{quota.model_configured === false ? "Gemini not configured. Literal block checks remain available." : "Model availability depends on provider credentials and quota."} Application budget: {quota.calls_remaining} recorded calls remaining.</p>}
        </section>
        <section className="studio-panel" aria-live="polite">
          <div className="studio-eyebrow">VERIFICATION</div><h2>Policy evidence</h2>
          {busy ? <p className="studio-empty">Running the actual backend pipeline. The model stages can take longer than deterministic checks.</p> :
            response && !actual && !archived ? <div className="studio-alert">{response.message || "The request did not return a completed check."}</div> :
            result && verdict ? <>
              <div className={"studio-verdict verdict-" + result.risk_level}><span>{actual ? "LIVE RESULT" : "ARCHIVED RESULT"}</span><h3>{verdict.label}</h3><p>{verdict.note}</p></div>
              {archived && <p className="studio-alert">Historical example: {archived.claim_or_topic || archived.title}. This is not a verdict on your current input.</p>}
              {response?.mode === "recorded" && response.message && <p className="studio-muted">{response.message}</p>}
              <Pipeline steps={steps || []} />
              {!!result.detected_issues?.length && <div className="studio-issues"><h3>Findings</h3>{result.detected_issues.map((issue,i) => <article key={i}><strong>{issue.term}</strong><p>{issue.reason}</p>{issue.policy_ref && <code>{issue.policy_ref}</code>}</article>)}</div>}
            </> : <div className="studio-empty"><strong>Ready to inspect the four checks</strong><p>Forbidden phrases → claim extraction → brand knowledge verification → policy review. Results are displayed only after the server responds.</p></div>}
        </section>
      </div>
      {result && <section className="studio-panel studio-output"><div className="studio-eyebrow">CONTENT & NEXT ACTION</div><h2>{actual ? "Evaluated content" : "Archived content"}</h2><div className="studio-copy" dir="auto">{result.body}</div>
        {result.suggested_revision && <><h3>Suggested revision — not yet verified</h3><div className="studio-copy" dir="auto">{result.suggested_revision}</div><button className="studio-secondary" disabled={busy || result.suggested_revision.length > 300} onClick={() => {setText(result.suggested_revision!);setMode("check_only");resetResult();}}>Check revision as new input</button>{result.suggested_revision.length > 300 && <p className="studio-muted">Input is limited to 300 characters; use the full edit workflow for longer drafts.</p>}</>}
        <div className="studio-actions"><span>{actual ? "Automated screening is not regulatory certification." : "Archived results are read-only."}</span>{actual && response?.demo_mode !== "check_only" && result.content_version_id ? <Link className="studio-primary" href={"/review/" + result.content_version_id}>Open human review →</Link> : <Link className="studio-secondary" href="/review">View review queue →</Link>}</div>
      </section>}
      <details className="studio-panel studio-archive" onToggle={e => {if (e.currentTarget.open && !recordings.length) void loadRecordings();}}><summary>Previous recorded runs (optional reference)</summary><p className="studio-muted">Historical captures are separate from live checks and may reflect an earlier pipeline version.</p>{recordingsError && <p role="alert">{recordingsError}</p>}<div className="studio-chips">{recordings.map((x,i) => <button className="studio-chip-button" disabled={busy} key={i} onClick={() => {setResponse(null);setSelectedRecording(x);setError("");}}>{x.title || x.claim_or_topic || "Recorded result"}</button>)}</div></details>
      <p className="studio-footer">JA Assure · Automated screening + human judgment · No automatic publication</p>
    </main>
  );
}
