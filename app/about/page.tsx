import type React from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("About M Ubaid Javaid \u2014 Full-Stack Engineer, Multan", "M Ubaid Javaid is a full-stack MERN / Next.js engineer in Multan, Pakistan, building production platforms for remote clients worldwide.", "/about");
export default function Page() {
  return (
    <section className="view" aria-label="About">

  <div className="wrap page-head">
    <span className="kicker">About</span>
    <h1>Hi, I’m <span className="hl">Ubaid</span></h1>
    <p className="sub">M Ubaid Javaid — full-stack software engineer in Multan, Pakistan, building platforms for remote clients worldwide.</p>
  </div>
  <section className="section" style={{paddingTop: "64px"}}>
    <div className="wrap">
      <p className="big-statement reveal">I work where products get complicated: <span className="hl">many tenants, many roles,</span> money and medical time on the line.</p>
      <div className="work-grid" style={{marginTop: "56px"}}>
        <div className="reveal">
          <p style={{color: "var(--grey)", fontSize: "17.5px", lineHeight: "1.8", margin: "0 0 20px"}}>My stack is MERN, Next.js and TypeScript — chosen because one language across frontend and backend keeps the system clear as it grows. I care about the unglamorous parts that decide whether software survives: tenant isolation, permission rules, data models and honest edge cases.</p>
          <p style={{color: "var(--grey)", fontSize: "17.5px", lineHeight: "1.8", margin: "0"}}>Currently I’m a MERN-stack and Next.js developer at Evolvo-Technologies. Before that, I built products at Fiesta Content Solutions. Along the way I’ve shipped housing-society SaaS, a live point of sale, fintech and healthcare platforms, and a live e-commerce store.</p>
        </div>
        <div className="reveal" style={{"--d": ".1s"} as React.CSSProperties}>
          <dl className="stack-rows" style={{borderTop: "0"}}>
            <div style={{paddingTop: "0"}}><dt>Based in</dt><dd>Multan, Pakistan · PKT (UTC+5)</dd></div>
            <div><dt>Working with</dt><dd>Remote clients worldwide</dd></div>
            <div><dt>Focus</dt><dd>SaaS · Fintech · Healthcare platforms</dd></div>
            <div><dt>Stack</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nodedotjs" /></svg>Node.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-mongodb" /></svg>MongoDB</span></span></dd></div>
          </dl>
          <p style={{margin: "28px 0 0", display: "flex", flexWrap: "wrap", gap: "12px"}}>
            <a className="pill-btn" href="/work">See my work <span className="arr" aria-hidden="true">→</span></a>
            <a className="pill-btn ghost" href="/cv">Read my CV <span className="arr" aria-hidden="true">→</span></a>
          </p>
        </div>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="exp-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Experience</span><h2 id="exp-h">Where I’ve <span className="hl">worked</span></h2></div>
      </div>
      <div className="timeline reveal">
        <div className="role-row">
          <span className="when">Feb 2026 — Present</span>
          <span className="what">Evolvo-Technologies<span>MERN-Stack &amp; Next.js Developer</span></span>
          <span className="now">Current</span>
        </div>
        <div className="role-row">
          <span className="when">Jul 2024 — Jan 2026</span>
          <span className="what">Fiesta Content Solutions<span>MERN-Stack Developer</span></span>
          <span></span>
        </div>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="about-work-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Delivery record</span><h2 id="about-work-h">53 live sites, <span className="hl">6 case studies</span></h2></div>
        <p>Employment delivery at Evolvo-Technologies, labelled as such — plus deep case studies of the platforms I architected end to end.</p>
      </div>
      <div className="delivery-grid">
        <div className="delivery-card reveal"><b>53</b><h3>Live client sites</h3><p>Markets, fintech, healthcare, real estate and brand — each with a live URL in the archive.</p></div>
        <div className="delivery-card reveal" style={{"--d": ".06s"} as React.CSSProperties}><b>06</b><h3>Case studies</h3><p>HSMS, QuikPOS, Apex Platinum, SurgiCore Pro, Vitalis Health and Naaz Wears in depth.</p></div>
        <div className="delivery-card reveal" style={{"--d": ".12s"} as React.CSSProperties}><b>02</b><h3>Product teams</h3><p>Evolvo-Technologies today; Fiesta Content Solutions before — production platforms, not demos.</p></div>
        <a className="delivery-card delivery-cta reveal" style={{"--d": ".18s"} as React.CSSProperties} href="/work"><b>→</b><h3>Complete archive</h3><p>Every project in one place, with real screens and live links.</p><span className="go">View all projects <span className="arr" aria-hidden="true">→</span></span></a>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="style-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Working style</span><h2 id="style-h">Remote, <span className="hl">without friction</span></h2></div>
        <p>Multan, Pakistan (PKT, UTC+5) — set up so distance never becomes delay.</p>
      </div>
      <div className="engage">
        <article className="reveal"><span className="tag">Overlap</span><h3>Agreed hours</h3><p>We fix overlapping hours up front for calls and reviews, so your timezone is never an afterthought.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">Visibility</span><h3>Small, visible steps</h3><p>Working software you can open and click at every step — progress you verify, not status you chase.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">Handover</span><h3>Clear after me</h3><p>Documentation and a codebase your next engineer can read. The platform should never depend on my memory.</p></article>
      </div>
      <div className="center-cta reveal" style={{display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center"}}>
        <a className="pill-btn" href="/cv">Read my CV <span className="arr" aria-hidden="true">→</span></a>
        <a className="pill-btn ghost" href="/notes">Read my engineering notes <span className="arr" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="principles-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Principles</span><h2 id="principles-h">How I <span className="hl">work</span></h2></div>
      </div>
      <div className="engage">
        <article className="reveal"><span className="tag">01</span><h3>Structure first</h3>
          <p>Tenants, data and access are decided before screens. It is slower on day one and far faster every day after.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">02</span><h3>Clear over clever</h3>
          <p>Code your next engineer can read, interfaces your users understand, and updates you never have to chase.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">03</span><h3>Honest scope</h3>
          <p>No invented numbers, no silent shortcuts. If something is risky or out of scope, you hear it from me first.</p></article>
      </div>
    </div>
  </section>

    </section>
  );
}
