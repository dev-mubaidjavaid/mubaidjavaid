import type React from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("Colophon \u2014 How This Portfolio Is Built | M Ubaid Javaid", "Design system, page map, motion and measured weight budget of this Next.js portfolio.", "/colophon");
export default function Page() {
  return (
    <section className="view" aria-label="Colophon">

  <div className="wrap page-head">
    <span className="kicker">Colophon · Behind the curtain</span>
    <h1>How this is <span className="hl">built</span></h1>
    <p className="sub">For the CTOs reading: the same discipline I bring to client platforms, applied to this page. Real screens, one font, no heavy machinery — and every number below measured, not claimed.</p>
  </div>

  <section className="section" style={{paddingTop: "64px"}} aria-labelledby="colo-map-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Page map</span><h2 id="colo-map-h">Every page, <span className="hl">one job</span></h2></div>
        <p>Founders, CTOs and recruiters each get a door. Nothing exists to fill space.</p>
      </div>
      <dl className="stack-rows reveal">
        <div><dt><a href="/">Home</a></dt><dd>Proof first: selected work, complete screens, capabilities, what a project needs to start, system map, process.</dd></div>
        <div><dt><a href="/work">Work</a></dt><dd>All six platforms, filterable by sector — SaaS, fintech, healthcare, commerce.</dd></div>
        <div><dt>Case studies ×6</dt><dd>Problem → research → strategy → decisions → build → challenges → outcome, with real screens and scope facts.</dd></div>
        <div><dt><a href="/services">Services</a></dt><dd>Offers with deliverables, an honest scope estimator, engagement shapes and FAQ.</dd></div>
        <div><dt><a href="/about">About</a></dt><dd>Experience at Evolvo-Technologies and Fiesta, working style, principles, complete real screens.</dd></div>
        <div><dt><a href="/notes">Notes</a></dt><dd>Engineering thinking from the real products — multi-tenancy, offline-first, lightweight builds.</dd></div>
        <div><dt><a href="/contact">Contact</a></dt><dd>Brief builder, timezone overlap, and the fastest reply route. No fake form.</dd></div>
        <div><dt><a href="/cv">CV</a></dt><dd>One clean printable page for recruiters.</dd></div>
        <div><dt>Colophon</dt><dd>This page — the build itself, as evidence.</dd></div>
      </dl>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="colo-design-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Design system</span><h2 id="colo-design-h">White, ink, <span className="hl">one lime</span></h2></div>
        <p>A restrained palette, huge tight type, and each project’s own accent borrowed from its real screens.</p>
      </div>
      <div className="swatches reveal">
        <div className="swatch"><i style={{background: "#FAFAF8"}}></i><div><b>Paper</b><span>#FAFAF8 — the quiet background</span></div></div>
        <div className="swatch"><i style={{background: "#0E0E0E"}}></i><div><b>Ink</b><span>#0E0E0E — type and dark bands</span></div></div>
        <div className="swatch"><i style={{background: "#C8F542"}}></i><div><b>Lime</b><span>#C8F542 — the one brand accent</span></div></div>
      </div>
      <div className="accent-row reveal" aria-label="Project accent colours">
        <span className="accent-chip"><i style={{background: "#2E7CF6"}}></i>HSMS blue</span>
        <span className="accent-chip"><i style={{background: "#00A651"}}></i>QuikPOS green</span>
        <span className="accent-chip"><i style={{background: "#6D28D9"}}></i>Apex violet</span>
        <span className="accent-chip"><i style={{background: "#0F766E"}}></i>SurgiCore teal</span>
        <span className="accent-chip"><i style={{background: "#0284C7"}}></i>Vitalis sky</span>
        <span className="accent-chip"><i style={{background: "#DB2777"}}></i>Naaz pink</span>
      </div>
      <p style={{color: "var(--grey)", maxWidth: "64ch", margin: "22px 0 0"}}>Open any case study and the page adopts that project’s accent — pills, rules, progress, checks. Hover a work card and it does the same. Lime stays the brand default everywhere else.</p>
      <div className="specimen reveal" style={{marginTop: "34px"}}>
        <p className="sp-1">Software businesses <span className="hl">run on.</span></p>
        <p className="sp-2">Clear over clever, structure first.</p>
        <p className="sp-3">Body text stays plain and readable at every size — the hierarchy comes from scale and weight, not decoration. One family does all of it.</p>
        <p className="sp-meta"><span>Manrope · one family</span><span>Display 700 · −5% tracking</span><span>Headings 800</span><span>Body 17px / 1.65</span></p>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="colo-motion-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Motion system</span><h2 id="colo-motion-h">Smooth, <span className="hl">never hiding</span></h2></div>
        <p>Motion explains where you are going. Content is visible with or without it — and reduced-motion turns it all off.</p>
      </div>
      <div className="engage">
        <article className="reveal"><span className="tag">Navigation</span><h3>Wipe + morph</h3><p>Page changes wipe with the destination’s name; a clicked project screen morphs into its case-study hero.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">Scroll</span><h3>Calm reveals</h3><p>Soft entrances and a reading-progress line. No pinned galleries, no scroll-jacking — the page moves at your speed.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">Pointer</span><h3>Cursor label</h3><p>No custom dot following you around — only a clear “View case →” label over real work. Desktop only; touch keeps the native cursor.</p></article>
        <article className="reveal"><span className="tag">Keyboard</span><h3>⌘K + shortcuts</h3><p>Command palette to jump anywhere, number keys for pages, <b>?</b> for the full list. Try it now.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">Theme</span><h3>Clean dark mode</h3><p>Near-black, same lime, same type. Real screens pop; nothing else changes its story.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">Voice</span><h3>17 languages</h3><p>Navigation, hero and key headings in the languages of the major countries — including اردو and العربية with full RTL. Long case-study text stays English.</p></article>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="colo-weight-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Weight budget</span><h2 id="colo-weight-h">Lightweight, <span className="hl">measured</span></h2></div>
        <p>The whole portfolio is one HTML file plus compressed real screens. No loader, no video, no WebGL, no animation library.</p>
      </div>
      <div className="panel reveal">
        <div className="weight-rows">
          <div className="weight-row"><b>This page (HTML + CSS + JS + 17 languages)</b><span className="w-bar"><i style={{width: "52%"}}></i></span><span>≈ 507 KB</span></div>
          <div className="weight-row"><b>77 real project screens (WebP)</b><span className="w-bar"><i style={{width: "95%"}}></i></span><span>1.4 MB total</span></div>
          <div className="weight-row"><b>Screens loaded lazily</b><span className="w-bar"><i style={{width: "22%"}}></i></span><span>below fold</span></div>
          <div className="weight-row"><b>Font families</b><span className="w-bar"><i style={{width: "6%"}}></i></span><span>1 · Manrope</span></div>
          <div className="weight-row"><b>JS libraries / video / WebGL</b><span className="w-bar"><i style={{width: "0%"}}></i></span><span>0</span></div>
        </div>
        <p style={{color: "var(--grey)", margin: "26px 0 0", maxWidth: "66ch"}}>Every screen is shown complete at its natural aspect ratio — nothing cropped, tilted or cut off, on any page. The same budget thinking goes into client work: every kilobyte is paid for by a user on a real connection, at the exact moment they are deciding whether to trust you.</p>
      </div>
      <div className="engage" style={{marginTop: "26px"}}>
        <article className="reveal"><span className="tag">Honesty</span><h3>Real or labelled</h3><p>Every screen is the real product. Apex figures are simulated demonstration data and say so, everywhere they appear.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">Numbers</span><h3>No invented metrics</h3><p>Counts on this site — routes, modules, translation keys — come from the live case studies. If it is not verifiable, it is not here.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">Access</span><h3>Keyboard &amp; calm</h3><p>Focus rings, skip link, aria labels, reduced-motion support, and content that never hides behind animation.</p></article>
      </div>
      <div className="center-cta reveal" style={{display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center"}}>
        <a className="pill-btn" href="/work">See the work <span className="arr" aria-hidden="true">→</span></a>
        <a className="pill-btn ghost" href="/contact">Build yours like this <span className="arr" aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>

    </section>
  );
}
