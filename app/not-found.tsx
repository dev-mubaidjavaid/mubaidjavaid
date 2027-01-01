import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("Page Not Found | M Ubaid Javaid", "This page does not exist. Browse the work, services and notes of M Ubaid Javaid instead.", "/404");
export default function Page() {
  return (
    <section className="view" aria-label="Notfound">

  <div className="wrap page-head">
    <span className="kicker">404 · Wrong turn</span>
    <h1>Page <span className="hl">not found</span></h1>
    <p className="sub">That page does not exist — but the work does. Start with the projects, or head home.</p>
    <div className="hero-ctas">
      <a className="pill-btn" href="/work">View work <span className="arr" aria-hidden="true">→</span></a>
      <a className="pill-btn ghost" href="/">Go home <span className="arr" aria-hidden="true">→</span></a>
    </div>
  </div>
  <section className="section" style={{paddingTop: "64px"}}><div className="wrap"><div className="work-grid" id="nf-work"></div></div></section>
    </section>
  );
}
