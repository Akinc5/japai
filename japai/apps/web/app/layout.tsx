import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "JA Assure — Marketing & Compliance",
  description: "Brand-aware content generation, compliance screening and human review.",
};

const links = [
  ["/demo", "Compliance"], ["/review", "Review queue"], ["/opportunities", "Research"],
  ["/repurpose", "Repurpose"], ["/leads", "Leads"], ["/observability", "Run logs"],
];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <header className="app-header"><div className="app-nav">
      <Link href="/" className="app-brand"><span className="app-logo">JA</span><span>JA ASSURE<small>MARKETING OS</small></span></Link>
      <nav aria-label="Main navigation">{links.map(([href,label]) => <Link href={href} key={href}>{label}</Link>)}</nav>
    </div></header>
    {children}
  </body></html>;
}
