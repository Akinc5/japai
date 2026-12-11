import Link from "next/link";

const modules = [
  ["Research & opportunities", "Discover topics and inspect deterministic opportunity scores.", "/opportunities"],
  ["Repurpose content", "Create channel-specific drafts from source material.", "/repurpose"],
  ["Lead intelligence", "Explore prospects and draft outreach for review.", "/leads"],
  ["Visual studio", "Generate creative directions, carousel copy and image prompts.", "/visual-studio"],
  ["Events & campaigns", "Explore event-based campaign ideas.", "/events"],
  ["Performance insights", "Explore simulated engagement and prompt guidance.", "/optimization"],
  ["Run logs", "Inspect recorded model status and latency.", "/observability"],
];
export default function Home() {
  return <main className="studio-shell home-shell">
    <section className="home-hero"><div className="studio-eyebrow">BRAND INTELLIGENCE / CONTENT GOVERNANCE</div><h1>Insurance marketing,<br/>with a reviewable AI workflow.</h1><p>Create brand-aware content for Jade, Jaguar Transit and DoctorShield. Check claims against configured policies and approved knowledge before human approval.</p><div className="home-actions"><Link className="studio-primary" href="/demo">Open compliance workspace →</Link><Link className="studio-secondary" href="/review">Review queue</Link></div><div className="studio-chips"><span>Jade · Jewellery</span><span>Jaguar Transit · Cargo</span><span>DoctorShield · Medical indemnity</span></div></section>
    <section className="home-workflow"><h2>Content workflow</h2><div className="home-steps">
      <Link href="/opportunities"><b>01</b><strong>Discover</strong><p>Find relevant brand opportunities.</p></Link>
      <Link href="/demo"><b>02</b><strong>Create & screen</strong><p>Generate or check text using the compliance engine.</p></Link>
      <Link href="/review"><b>03</b><strong>Review</strong><p>Inspect evidence, revise and make a human decision.</p></Link>
      <Link href="/observability"><b>04</b><strong>Audit</strong><p>Inspect agent runs and outcomes.</p></Link>
    </div></section>
    <section><div className="studio-eyebrow">WORKSPACE MODULES</div><h2 className="home-module-title">Explore the platform</h2><div className="home-modules">{modules.map(([title,desc,href]) => <Link href={href} key={href} className="ja-card"><strong>{title}</strong><p>{desc}</p><span>Open module →</span></Link>)}</div></section>
    <p className="studio-footer">Prototype · No regulatory certification or automatic publication · Simulated analytics are not production performance.</p>
  </main>;
}
