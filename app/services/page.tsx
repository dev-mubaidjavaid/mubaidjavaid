import type React from "react";
import type { Metadata } from "next";
import { ServiceSelector, Estimator } from "@/components/interactive";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("Services \u2014 SaaS, Fintech & Healthcare Platforms | M Ubaid Javaid", "Multi-tenant SaaS, fintech, healthcare, POS and e-commerce platform development with Next.js and TypeScript, plus a scope estimator.", "/services");
export default function Page() {
  return (
    <section className="view" aria-label="Services">

  <div className="wrap page-head">
    <span className="kicker">Services</span>
    <h1>What I <span className="hl">build</span></h1>
    <p className="sub">Clear offers for founders, CTOs and teams who need a platform built properly the first time.</p>
  </div>
  <section className="section" style={{paddingTop: "64px"}}>
    <div className="wrap">
      <div className="sec-head reveal"><div><span className="kicker">Pick your problem</span><h2>What are you <span className="hl">building?</span></h2></div>
      <p>Choose an offering — the detail panel shows who it is for, what you get and the real product behind it.</p></div>
      <div className="selector reveal">
        <ServiceSelector />
      </div>
      <div className="svc-grid">
<article className="svc-card reveal" >
          <div className="svc-shot" style={{background: "#E4EEFF"}}><img src="/images/4d4bfc3c8bda.webp" alt="HSMS multi-tenant dashboard" width="1200" height="791" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>SaaS · MVP to scale</span></div>
          <h3>Multi-tenant SaaS</h3><p className="who"><b>For founders</b> launching a platform many customers will share — societies, clinics, agencies, marketplaces.</p>
          <ul className="deliv"><li>Tenant isolation designed into every query</li><li>RBAC/ABAC permissions in one place</li><li>Admin + customer dashboards</li><li>Billing-ready data model</li></ul>
          <a className="see" href="/work/hsms">See HSMS case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
<article className="svc-card reveal" style={{"--d": ".09s"} as React.CSSProperties}>
          <div className="svc-shot" style={{background: "#EFE9FD"}}><img src="/images/b65e6e29a3ba.webp" alt="Apex Platinum fintech platform (simulated demo data)" width="1199" height="527" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>Fintech</span></div>
          <h3>Fintech platforms</h3><p className="who"><b>For teams</b> where correctness is the feature and “we’ll be careful” is not a strategy.</p>
          <ul className="deliv"><li>Strictly typed money &amp; account models</li><li>Dashboards rendered from the domain model</li><li>Invalid states impossible to ship</li><li>Next.js 16 · React 19 · TypeScript</li></ul>
          <a className="see" href="/work/apex">See Apex Platinum case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
<article className="svc-card reveal" >
          <div className="svc-shot" style={{background: "#DFF5F1"}}><img src="/images/62a4d0806deb.webp" alt="SurgiCore Pro surgical dashboard" width="1200" height="791" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>Healthcare</span></div>
          <h3>Healthcare systems</h3><p className="who"><b>For clinics and hospitals</b> scheduling scarce time — rooms, surgeons, patients — without collisions.</p>
          <ul className="deliv"><li>Operating-room scheduling with conflict visibility</li><li>Clinical &amp; billing dashboards</li><li>Public site + admin as one system</li><li>Calm, clear patient experience</li></ul>
          <a className="see" href="/work/surgicore">See SurgiCore Pro case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
<article className="svc-card reveal" style={{"--d": ".09s"} as React.CSSProperties}>
          <div className="svc-shot" style={{background: "#E1F6EA"}}><img src="/images/818db17d03d8.webp" alt="QuikPOS checkout screen" width="1200" height="791" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>Retail · Live proof</span></div>
          <h3>POS &amp; retail systems</h3><p className="who"><b>For shops</b> where the queue cannot wait for the internet — counters, branches, franchises.</p>
          <ul className="deliv"><li>Offline-first selling with sync on reconnect</li><li>Urdu/English with true RTL</li><li>FBR-compliant invoicing in the sale flow</li><li>Customers, Udhaar &amp; reports</li></ul>
          <a className="see" href="/work/quikpos">See QuikPOS case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
<article className="svc-card reveal" >
          <div className="svc-shot" style={{background: "#FCE7F1"}}><img src="/images/95715514a17d.webp" alt="Naaz Wears live store checkout" width="1200" height="791" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>E-commerce · Live proof</span></div>
          <h3>E-commerce stores</h3><p className="who"><b>For brands</b> whose catalogue changes daily and cannot afford stale stock or slow pages.</p>
          <ul className="deliv"><li>Real-time catalogue &amp; availability (Convex)</li><li>Fast Next.js storefront, calm checkout</li><li>Admin for products, categories, homepage</li><li>Orders &amp; customer accounts</li></ul>
          <a className="see" href="/work/naaz">See Naaz Wears case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
<article className="svc-card reveal" style={{"--d": ".09s"} as React.CSSProperties}>
          <div className="svc-shot" style={{background: "#E2F2FC"}}><img src="/images/501650b8bb95.webp" alt="Vitalis Health admin dashboard" width="960" height="633" loading="lazy" decoding="async" /></div>
          <div className="svc-body"><div className="tags"><span>Dashboards · APIs</span></div>
          <h3>Dashboards, APIs &amp; access</h3><p className="who"><b>For products</b> that outgrew their first version and need control without a rewrite.</p>
          <ul className="deliv"><li>Clean REST APIs your team can extend</li><li>Auth &amp; permission rules, audited once</li><li>Admin tools staff can actually operate</li><li>Architecture review before you scale</li></ul>
          <a className="see" href="/work/vitalis">See Vitalis Health case study <span className="arr" aria-hidden="true">↗</span></a></div>
        </article>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="estimator-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Scope estimator</span><h2 id="estimator-h">How long <span className="hl">might it take?</span></h2></div>
        <p>Toggle what your platform needs. You get an honest rough range and the engagement shape that fits — before we ever talk.</p>
      </div>
      <div className="estimator reveal">
        <div className="est-panel">
          <h3>Build your scope</h3>
          <p className="est-sub">Every platform starts with the core: discovery, architecture, interface, build and launch. Add the capabilities yours needs.</p>
          <p className="est-base">Core platform — design, build, launch <span>3–5 weeks</span></p>
          <div className="est-chips" id="est-chips" role="group" aria-label="Platform capabilities">
            <button type="button" data-low="1" data-high="2" data-label="auth &amp; roles" aria-pressed="true">Auth &amp; roles<small>+1–2 weeks</small></button>
            <button type="button" data-low="2" data-high="3" data-label="multi-tenant" aria-pressed="false">Multi-tenant<small>+2–3 weeks</small></button>
            <button type="button" data-low="1" data-high="2" data-label="payments" aria-pressed="false">Payments<small>+1–2 weeks</small></button>
            <button type="button" data-low="2" data-high="3" data-label="offline-first" aria-pressed="false">Offline-first<small>+2–3 weeks</small></button>
            <button type="button" data-low="1" data-high="2" data-label="admin dashboard" aria-pressed="true">Admin dashboard<small>+1–2 weeks</small></button>
            <button type="button" data-low="1" data-high="2" data-label="bilingual / RTL" aria-pressed="false">Bilingual / RTL<small>+1–2 weeks</small></button>
            <button type="button" data-low="1" data-high="3" data-label="third-party integrations" aria-pressed="false">Integrations<small>+1–3 weeks</small></button>
          </div>
          <p style={{margin: "24px 0 0", color: "var(--grey)", fontSize: "15px"}}>Ranges assume one engineer, clear decisions, and the stack on this page. Your real timeline is agreed together, in writing, before code.</p>
        </div>
        <div className="est-result" aria-live="polite">
          <span className="est-tag">Rough estimate — not a quote</span>
          <p className="est-weeks" id="est-weeks">5–9 <span>weeks</span></p>
          <p className="est-weeks-sub" id="est-summary">Core platform + auth &amp; roles, admin dashboard.</p>
          <div className="est-engage">
            <b id="est-engage-name">Project — build it end to end</b>
            <p id="est-engage-note">A defined product with a clear goal: architecture to launch, in visible steps.</p>
          </div>
          <button className="pill-btn" id="est-to-brief" type="button" style={{marginTop: "34px"}}>Add this scope to my brief <span className="arr" aria-hidden="true">→</span></button>
          <p className="est-disclaimer">This is a planning estimate from scope shape alone — no price, no promise. The real number comes after we talk through users, roles and constraints.</p>
        </div>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="engage-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Working together</span><h2 id="engage-h">Ways to <span className="hl">engage</span></h2></div>
        <p>Pick the shape that fits your stage. We agree scope and milestones before any code.</p>
      </div>
      <div className="engage">
        <article className="reveal"><span className="tag">Project</span><h3>Build it end to end</h3>
          <p>A defined product, built from architecture to launch. Best for MVPs and new platforms with a clear goal.</p></article>
        <article className="reveal" style={{"--d": ".08s"} as React.CSSProperties}><span className="tag">Ongoing</span><h3>Your remote engineer</h3>
          <p>Steady weekly progress inside your team’s rhythm. Best for products that keep growing month after month.</p></article>
        <article className="reveal" style={{"--d": ".16s"} as React.CSSProperties}><span className="tag">Review</span><h3>Architecture check</h3>
          <p>A focused review of tenants, data and permissions before you scale. You get clear findings and a practical plan.</p></article>
      </div>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="svc-proc-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Process</span><h2 id="svc-proc-h">From idea to <span className="hl">live product</span></h2></div>
        <p>Small, visible steps — you always know what is happening and what comes next.</p>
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

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="stack-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Toolbox</span><h2 id="stack-h">My <span className="hl">stack</span></h2></div>
        <p>One language across the stack keeps the whole system clear as it grows.</p>
      </div>
      <dl className="stack-rows reveal">
        <div><dt>Frontend</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React 19</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-vite" /></svg>Vite</span></span></dd></div>
        <div><dt>Backend</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nodedotjs" /></svg>Node.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-express" /></svg>Express</span></span><span className="skill-note">REST APIs · Auth &amp; permissions (RBAC / ABAC)</span></dd></div>
        <div><dt>Data</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-mongodb" /></svg>MongoDB</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-firebase" /></svg>Firebase</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-convex" /></svg>Convex</span></span></dd></div>
        <div><dt>Specialities</dt><dd>Multi-tenant SaaS · Offline-first apps · Urdu/English RTL · Real-time data</dd></div>
      </dl>
    </div>
  </section>

  <section className="section" style={{paddingTop: "0"}} aria-labelledby="faq-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">FAQ</span><h2 id="faq-h">Good <span className="hl">questions</span></h2></div>
      </div>
      <div className="faq reveal">
        <details><summary>Where are you based, and which hours do you work?<span className="plus" aria-hidden="true">+</span></summary>
          <p>I’m in Multan, Pakistan (PKT, UTC+5) and work remotely with clients worldwide. We agree overlapping hours up front so reviews and calls are never a surprise.</p></details>
        <details><summary>Can you take a product from MVP to scale?<span className="plus" aria-hidden="true">+</span></summary>
          <p>Yes — that is the core of my work. Tenants, data and access are modelled from the start, so the MVP codebase is the same one that grows, not a throwaway prototype.</p></details>
        <details><summary>Do you work with existing codebases?<span className="plus" aria-hidden="true">+</span></summary>
          <p>Yes. I can join an existing MERN or Next.js product, review its architecture and permissions, and then build new modules inside your team’s conventions.</p></details>
        <details><summary>How do we start?<span className="plus" aria-hidden="true">+</span></summary>
          <p>Message me on LinkedIn with what you are building, who uses it, and your timeline. I’ll reply honestly about fit, approach and next steps.</p></details>
      </div>
      <div className="center-cta reveal"><a className="pill-btn" href="/contact">Start a conversation <span className="arr" aria-hidden="true">↗</span></a></div>
    </div>
  </section>

      <Estimator />
    </section>
  );
}
