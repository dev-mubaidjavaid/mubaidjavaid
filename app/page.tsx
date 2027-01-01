import type React from "react";
import type { Metadata } from "next";
import { SkillStrip, HomeWork, SectorPanel } from "@/components/interactive";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("M Ubaid Javaid \u2014 Full-Stack Software Engineer", "Full-stack software engineer in Multan, Pakistan building SaaS, fintech and healthcare platforms with Next.js, TypeScript and Node for remote clients worldwide.", "/");
export default function Page() {
  return (
    <section className="view" aria-label="Home">

  <div className="wrap hero" id="hero">
    <div className="hero-glow" aria-hidden="true"></div>
    <div className="hero-in">
      <span className="badge"><i aria-hidden="true"></i><span>Available for remote projects</span> <span className="clock">· Multan <b id="pkt-clock">PKT (UTC+5)</b></span></span>
      <h1 id="hero-h1"><span className="h-line"><span className="h-line-in">I build software</span></span><span className="h-line"><span className="h-line-in" style={{"--d": ".13s"} as React.CSSProperties}>that businesses <span className="hl">run on.</span></span></span></h1>
      <p className="sub" id="hero-sub">I’m <strong>M Ubaid Javaid</strong>, a full-stack engineer in <strong>Multan, Pakistan — working remote worldwide</strong>. I build <span className="sr-only">SaaS, fintech and healthcare platforms</span><span className="rotator" id="rotator" aria-hidden="true">SaaS platforms</span> with Next.js, TypeScript and Node, from first MVP to production scale.</p>
      <div className="hero-ctas">
        <a className="pill-btn magnetic" href="/work"><span>View work</span> <span className="arr" aria-hidden="true">↓</span></a>
        <a className="pill-btn ghost magnetic" href="/contact"><span>Start a project</span> <span className="arr" aria-hidden="true">↗</span></a>
      </div>
      <div className="proof" aria-label="At a glance">
        <div><b><span data-count="53">53</span><small>live sites</small></b><span>Client delivery at Evolvo-Technologies — every site linked, labelled as employment work</span></div>
        <div><b><span data-count="6">6</span><small>case studies</small></b><span>Deep write-ups — problem, decisions, architecture and outcome</span></div>
        <div><b><span data-count="5">5</span><small>sectors</small></b><span>Markets · Fintech · Healthcare · Real estate · Brand</span></div>
        <div><b>UTC+5<small>Multan</small></b><span>Pakistan based, working remote with clients worldwide</span></div>
      </div>
    </div>

    <button className="scroll-cue" id="scroll-cue" type="button" aria-label="Scroll to selected work"><span>Selected work</span><span className="cue-arrow" aria-hidden="true">↓</span></button>
  </div>

  <div className="marquee" aria-hidden="true">
    <div className="marquee-track" id="marquee"><SkillStrip /></div>
  </div>

  <section className="section" aria-labelledby="home-work-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div>
          <span className="kicker">01 · Selected work</span>
          <h2 id="home-work-h">Recent <span className="hl">projects</span></h2>
        </div>
        <p>Real platforms, clearly explained — the problem, my role, the stack and what shipped.</p>
      </div>
      <HomeWork />
      <div className="center-cta reveal">
        <a className="pill-btn ghost" href="/work"><span>View all projects</span> <span className="arr" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-delivery-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div>
          <span className="kicker">02 · Delivery record</span>
          <h2 id="home-delivery-h">53 live sites, <span className="hl">every one linked</span></h2>
        </div>
        <p>Client delivery at Evolvo-Technologies, labelled as employment work. The full archive — screens, sectors and live URLs — lives on the Work page.</p>
      </div>
      <div className="delivery-grid">
        <a className="delivery-card reveal" href="/work" data-archive-filter="markets"><b>08</b><h3>Markets &amp; prop trading</h3><p>Prop-firm and trading platforms — challenges, evaluations, funded accounts.</p><span className="go">See in archive <span className="arr" aria-hidden="true">→</span></span></a>
        <a className="delivery-card reveal" style={{"--d": ".06s"} as React.CSSProperties} href="/work" data-archive-filter="fintech"><b>16</b><h3>Fintech &amp; payments</h3><p>Payment, lending and capital platforms shipped for real clients.</p><span className="go">See in archive <span className="arr" aria-hidden="true">→</span></span></a>
        <a className="delivery-card reveal" style={{"--d": ".12s"} as React.CSSProperties} href="/work" data-archive-filter="health"><b>16</b><h3>Healthcare &amp; MedTech</h3><p>Clinics, monitoring, reminders and care platforms in production.</p><span className="go">See in archive <span className="arr" aria-hidden="true">→</span></span></a>
        <a className="delivery-card reveal" style={{"--d": ".18s"} as React.CSSProperties} href="/work" data-archive-filter="realestate"><b>06</b><h3>Real estate &amp; industry</h3><p>Construction, property and industry sites with live URLs.</p><span className="go">See in archive <span className="arr" aria-hidden="true">→</span></span></a>
        <a className="delivery-card reveal" style={{"--d": ".24s"} as React.CSSProperties} href="/work" data-archive-filter="brand"><b>07</b><h3>Brand &amp; product sites</h3><p>Brand, consulting and product sites that convert visitors.</p><span className="go">See in archive <span className="arr" aria-hidden="true">→</span></span></a>
        <a className="delivery-card delivery-cta reveal" style={{"--d": ".3s"} as React.CSSProperties} href="/work"><b>53</b><h3>Complete archive</h3><p>Every project in one place — 53 live sites and 6 case studies, two of them overlapping.</p><span className="go">View all projects <span className="arr" aria-hidden="true">→</span></span></a>
      </div>
    </div>
  </section>

  <section className="section dark-interlude" aria-labelledby="home-svc-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div>
          <span className="kicker">03 · Capabilities</span>
          <h2 id="home-svc-h">Four sectors, <span className="hl">one standard</span></h2>
        </div>
        <p>Each capability is backed by a shipped product — the proof is named on every card, the depth is in the case studies.</p>
      </div>
      <div className="cap-grid">
        <a className="cap-card reveal" href="/work/hsms">
          <div className="cap-body"><div className="tags"><span>SaaS</span><span>Multi-tenant</span></div>
          <h3>Multi-tenant SaaS <span className="arr" aria-hidden="true">↗</span></h3>
          <p>Many customers, one platform, zero leakage between them. Tenant isolation and RBAC/ABAC access designed before the first screen.</p>
          <p className="proof-line">Proof: <b>HSMS</b> — housing-society platform · Next.js · Express · MongoDB</p><p className="cap-stack skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-express" /></svg>Express</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-mongodb" /></svg>MongoDB</span></p></div>
        </a>
        <a className="cap-card reveal" style={{"--d": ".09s"} as React.CSSProperties} href="/work/apex">
          <div className="cap-body"><div className="tags"><span>Fintech</span><span>TypeScript</span></div>
          <h3>Fintech platforms <span className="arr" aria-hidden="true">↗</span></h3>
          <p>Money rules the compiler enforces. Strictly typed domain models so invalid financial states cannot be represented, let alone shipped.</p>
          <p className="proof-line">Proof: <b>Apex Platinum</b> — Next.js 16 · React 19 · simulated demo data, labelled</p><p className="cap-stack skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React 19</span></p></div>
        </a>
        <a className="cap-card reveal" href="/work/surgicore">
          <div className="cap-body"><div className="tags"><span>Healthcare</span><span>Scheduling</span></div>
          <h3>Healthcare systems <span className="arr" aria-hidden="true">↗</span></h3>
          <p>Operating-room time you cannot double-book, and patient-facing sites the team can run. Clarity where mistakes are expensive.</p>
          <p className="proof-line">Proof: <b>SurgiCore Pro</b> &amp; <b>Vitalis Health</b> — React · TypeScript</p><p className="cap-stack skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-vite" /></svg>Vite</span></p></div>
        </a>
        <a className="cap-card reveal" style={{"--d": ".09s"} as React.CSSProperties} href="/work/quikpos">
          <div className="cap-body"><div className="tags"><span className="live">Live products</span><span>Retail · E-commerce</span></div>
          <h3>POS &amp; e-commerce <span className="arr" aria-hidden="true">↗</span></h3>
          <p>A till that keeps selling offline in Urdu and English, and a store whose catalogue is never stale. Built for real counters and real customers.</p>
          <p className="proof-line">Proof: <b>QuikPOS</b> &amp; <b>Naaz Wears</b> — both live · React 19 · Next.js 15</p><p className="cap-stack skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React 19</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-firebase" /></svg>Firebase</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js 15</span></p></div>
        </a>
      </div>
      <div className="center-cta reveal"><a className="pill-btn ghost" href="/services">See all services <span className="arr" aria-hidden="true">→</span></a></div>
    </div>
  </section>


  <section className="section need-section" aria-labelledby="home-need-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">04 · Starting a project</span>
        <h2 id="home-need-h">What I need from you, <span className="hl">what you get back</span></h2></div>
        <p>No long brief, no technical document. Four honest inputs from you — and in return, a clear plan before any code is written.</p>
      </div>
      <div className="need-grid">
        <div className="need-panel reveal">
          <p className="need-eyebrow">From you</p>
          <h3>What I need to start</h3>
          <ol className="need-list">
            <li><b>The idea &amp; its users</b><span>What you are building, who uses it, and the roles involved — customers, staff, admins, tenants.</span></li>
            <li><b>The must-have workflows</b><span>The few journeys that must work on day one. Everything else can be phased honestly.</span></li>
            <li><b>Your timeline</b><span>When it needs to be in users’ hands, and whether that date is fixed or flexible.</span></li>
            <li><b>What already exists</b><span>Brand, content, data, accounts or access you already have — if any. Rough is fine.</span></li>
          </ol>
        </div>
        <div className="need-panel need-panel-dark reveal" style={{"--d": ".1s"} as React.CSSProperties}>
          <p className="need-eyebrow">From me, in return</p>
          <h3>What you get back</h3>
          <ol className="need-list">
            <li><b>An honest fit answer</b><span>Whether I am the right engineer for it — including when I am not.</span></li>
            <li><b>Scope, in writing</b><span>What is included, what is phased, and what is out — agreed before code.</span></li>
            <li><b>Architecture &amp; timeline</b><span>Tenants, data and access modelled first, with a realistic delivery range.</span></li>
            <li><b>A first working slice</b><span>Real software you can open and click early — progress you verify, not status you chase.</span></li>
          </ol>
        </div>
      </div>
      <div className="need-cta reveal">
        <p><b>Idea still rough?</b> That is a fine place to start — the discovery step exists to turn it into a buildable plan.</p>
        <a className="pill-btn" href="/contact">Build your first message <span className="arr" aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-map-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">05 · Sectors &amp; services</span>
        <h2 id="home-map-h">One stack, <span className="hl">five sectors</span></h2></div>
        <p>Select a sector to see what I build there and how much of it is live. One engineer, one stack, one standard underneath.</p>
      </div>
      <div className="sysmap reveal">
        <div className="sys-panel">
          <h3>Where the work connects</h3>
          <p>Five sectors, one foundation: Next.js, TypeScript and Node — with tenants, roles and data modelled first.</p>
          <div className="sys-nodes" role="group" aria-label="Explore sectors">
            <button type="button" className="sys-node" data-sector-node="markets" aria-pressed="true"><b>Markets &amp; prop trading</b><span>8 live sites</span></button>
            <button type="button" className="sys-node" data-sector-node="fintech" aria-pressed="false"><b>Fintech &amp; payments</b><span>16 live sites</span></button>
            <button type="button" className="sys-node" data-sector-node="health" aria-pressed="false"><b>Healthcare &amp; MedTech</b><span>16 live sites</span></button>
            <button type="button" className="sys-node" data-sector-node="realestate" aria-pressed="false"><b>Real estate &amp; industry</b><span>6 live sites</span></button>
            <button type="button" className="sys-node" data-sector-node="brand" aria-pressed="false"><b>Brand &amp; product sites</b><span>7 live sites</span></button>
            <button type="button" className="sys-node" data-sector-node="saas" aria-pressed="false"><b>SaaS &amp; platforms</b><span>6 case studies</span></button>
          </div>
          <p className="sys-hub">One engineer <span id="sys-hub-note">53 live sites · 6 case studies</span></p>
        </div>
        <SectorPanel />
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-proc-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div>
          <span className="kicker">06 · Process</span>
          <h2 id="home-proc-h">Simple, <span className="hl">step by step</span></h2>
        </div>
        <p>You always know what is happening and what comes next.</p>
      </div>
      <div className="steps steps6">
        <div className="step reveal"><span className="no">1</span><h3>Discover</h3><p>Your users, roles and constraints — what must be true before anything is designed.</p><p className="step-deliv"><b>Deliverable</b>A shared picture of users, roles and constraints.</p></div>
        <div className="step reveal" style={{"--d": ".06s"} as React.CSSProperties}><span className="no">2</span><h3>Architect</h3><p>Tenants, data and access modelled first, so the platform can grow without a rewrite.</p><p className="step-deliv"><b>Deliverable</b>Data, tenant and access model — agreed before screens.</p></div>
        <div className="step reveal" style={{"--d": ".12s"} as React.CSSProperties}><span className="no">3</span><h3>Design</h3><p>Clear screens in your users’ language — checked against real roles, not lorem ipsum.</p><p className="step-deliv"><b>Deliverable</b>Screens checked against real roles and real content.</p></div>
        <div className="step reveal" style={{"--d": ".18s"} as React.CSSProperties}><span className="no">4</span><h3>Build</h3><p>Working software in small, visible steps. You watch the product take shape.</p><p className="step-deliv"><b>Deliverable</b>Working software in small, visible steps.</p></div>
        <div className="step reveal" style={{"--d": ".24s"} as React.CSSProperties}><span className="no">5</span><h3>Launch</h3><p>Permissions, edge cases and production behaviour checked before real users arrive.</p><p className="step-deliv"><b>Deliverable</b>Permissions and edge cases verified for production.</p></div>
        <div className="step reveal" style={{"--d": ".3s"} as React.CSSProperties}><span className="no">6</span><h3>Support</h3><p>Handover and documentation, with a codebase that stays clear after me.</p><p className="step-deliv"><b>Deliverable</b>Handover, documentation and a clear codebase.</p></div>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-exp-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">07 · Experience &amp; stack</span>
        <h2 id="home-exp-h">Where I work, <span className="hl">what I use</span></h2></div>
        <p>Two product teams, one language across the stack — so the whole system stays clear as it grows.</p>
      </div>
      <div className="split">
        <div className="panel reveal">
          <h3>Experience</h3><p className="panel-sub">Building production platforms, not demos.</p>
          <div className="exp-row"><div><b>Evolvo-Technologies</b><span>MERN-Stack &amp; Next.js Developer</span></div><span className="when">Feb 2026 — Present</span></div>
          <div className="exp-row"><div><b>Fiesta Content Solutions</b><span>MERN-Stack Developer</span></div><span className="when">Jul 2024 — Jan 2026</span></div>
          <div className="exp-row"><div><b>Remote clients worldwide</b><span>SaaS · Fintech · Healthcare · Commerce</span></div><span className="when">Multan · UTC+5</span></div>
          <p style={{margin: "24px 0 0"}}><a className="pill-btn ghost" href="/about">Full story <span className="arr" aria-hidden="true">→</span></a></p>
        </div>
        <div className="panel reveal" style={{"--d": ".1s"} as React.CSSProperties}>
          <h3>The stack</h3><p className="panel-sub">Chosen for clarity at scale, kept deliberately small.</p>
          <div className="chips">
            <span className="chip-label">Frontend</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React 19</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-vite" /></svg>Vite</span>
            <span className="chip-label">Backend</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nodedotjs" /></svg>Node.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-express" /></svg>Express</span><span className="skill skill-text">REST APIs</span><span className="skill skill-text">RBAC / ABAC</span>
            <span className="chip-label">Data</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-mongodb" /></svg>MongoDB</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-firebase" /></svg>Firebase</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-convex" /></svg>Convex</span>
            <span className="chip-label">Specialities</span><span className="skill skill-text">Multi-tenant</span><span className="skill skill-text">Offline-first</span><span className="skill skill-text">Urdu RTL</span><span className="skill skill-text">Real-time</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-prin-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">08 · Principles</span>
        <h2 id="home-prin-h">How I <span className="hl">work</span></h2></div>
        <p>The habits behind every platform on this page.</p>
      </div>
      <div className="engage">
        <article className="reveal"><span className="tag">01</span><h3>Structure first</h3><p>Tenants, data and access are decided before screens. Slower on day one, far faster every day after.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">02</span><h3>Clear over clever</h3><p>Code your next engineer can read, interfaces your users understand, updates you never have to chase.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">03</span><h3>Honest scope</h3><p>No invented numbers, no silent shortcuts. If something is risky or out of scope, you hear it from me first.</p></article>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-faq-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">09 · Questions</span>
        <h2 id="home-faq-h">Before you <span className="hl">ask</span></h2></div>
        <p>The three things founders and CTOs ask first. Full answers on the Services page.</p>
      </div>
      <div className="faq reveal">
        <details><summary>Can you take a product from MVP to scale?<span className="plus" aria-hidden="true">+</span></summary><p>Yes — that is the core of my work. Tenants, data and access are modelled from the start, so the MVP codebase is the same one that grows, not a throwaway prototype.</p></details>
        <details><summary>Where are you based, and which hours do you work?<span className="plus" aria-hidden="true">+</span></summary><p>I’m in Multan, Pakistan (PKT, UTC+5) and work remotely with clients worldwide. We agree overlapping hours up front so reviews and calls are never a surprise.</p></details>
        <details><summary>How do we start?<span className="plus" aria-hidden="true">+</span></summary><p>Message me on LinkedIn with what you are building, who uses it, and your timeline. I’ll reply honestly about fit, approach and next steps.</p></details>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="home-about-h">
    <div className="wrap">
      <div className="about-band reveal">
        <span className="kicker">10 · About me</span>
        <h2 id="home-about-h">An engineer in Multan, building for clients <span className="hl">worldwide.</span></h2>
        <div className="about-facts">
          <div><b>Full-Stack Engineer</b><span>MERN · Next.js · TypeScript</span></div>
          <div><b>Evolvo-Technologies</b><span>MERN &amp; Next.js Developer · Feb 2026 — Present</span></div>
          <div><b>Fiesta Content Solutions</b><span>MERN-Stack Developer · Jul 2024 — Jan 2026</span></div>
          <div><b>Multan → Remote</b><span>Pakistan · PKT (UTC+5) · Worldwide clients</span></div>
        </div>
        <a className="pill-btn" href="/about">More about me <span className="arr" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

    </section>
  );
}
