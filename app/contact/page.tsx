import type React from "react";
import type { Metadata } from "next";
import { BriefBuilder, Timezone } from "@/components/interactive";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("Contact M Ubaid Javaid \u2014 Start a Project", "Start a project with M Ubaid Javaid: build your brief in 20 seconds, check timezone overlap with Multan (PKT, UTC+5), and message on LinkedIn.", "/contact");
export default function Page() {
  return (
    <section className="view" aria-label="Contact">

  <div className="wrap page-head">
    <span className="kicker">Contact</span>
    <h1>Let’s <span className="hl">talk</span></h1>
    <p className="sub">Tell me what you are building — the users, the roles and the deadline — and I’ll tell you honestly whether I’m the right engineer for it.</p>
  </div>
  <section className="section" style={{paddingTop: "64px"}}>
    <div className="wrap">
      <div className="about-band reveal" style={{textAlign: "center", marginBottom: "26px"}}>
        <span className="kicker">Fastest reply</span>
        <h2 style={{margin: "0 auto"}}>Have a project <span className="hl">in mind?</span></h2>
        <p style={{color: "rgba(255,255,255,.68)", maxWidth: "52ch", margin: "24px auto 0", fontSize: "17.5px", lineHeight: "1.65"}}>One email or LinkedIn message is enough to start — what you’re building, who uses it, and when it needs to ship. I’ll reply honestly about fit and next steps.</p>
        <a className="pill-btn" href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">Message me on LinkedIn <span className="arr" aria-hidden="true">↗</span></a>
      </div>
      <div className="brief reveal" id="brief">
        <span className="kicker">Project brief builder</span>
        <h3>Build your first message in 20 seconds</h3>
        <p className="brief-sub">Four quick choices — I’ll compose a ready-to-send message. Copy it into an email or LinkedIn message; nothing is submitted anywhere.</p>
        <div className="brief-progress" aria-hidden="true"><span id="brief-fill"></span></div>
        <p className="brief-step-note" id="brief-step-note" aria-live="polite">Step 1 of 4 — start with the project type.</p>
        <div className="brief-group"><span>1 · Project type</span><div className="opt-row" data-brief="type">
          <button type="button" aria-pressed="true">Multi-tenant SaaS</button><button type="button" aria-pressed="false">Fintech platform</button><button type="button" aria-pressed="false">Healthcare system</button><button type="button" aria-pressed="false">POS / retail</button><button type="button" aria-pressed="false">E-commerce store</button><button type="button" aria-pressed="false">Dashboard / API</button></div></div>
        <div className="brief-group"><span>2 · Where it stands</span><div className="opt-row" data-brief="stage">
          <button type="button" aria-pressed="true">An idea</button><button type="button" aria-pressed="false">An MVP to scale</button><button type="button" aria-pressed="false">A live product to grow</button><button type="button" aria-pressed="false">Existing codebase</button></div></div>
        <div className="brief-group"><span>3 · Timeline</span><div className="opt-row" data-brief="timeline">
          <button type="button" aria-pressed="true">Exploring</button><button type="button" aria-pressed="false">Starting soon</button><button type="button" aria-pressed="false">Fixed deadline</button></div></div>
        <div className="brief-group"><span>4 · Needs (pick any)</span><div className="opt-row" data-brief="needs">
          <button type="button" aria-pressed="false">Roles &amp; permissions</button><button type="button" aria-pressed="false">Multi-tenant</button><button type="button" aria-pressed="false">Offline-first</button><button type="button" aria-pressed="false">Real-time data</button><button type="button" aria-pressed="false">Urdu / RTL</button><button type="button" aria-pressed="false">Admin dashboard</button></div></div>
        <label className="sr-only" htmlFor="brief-out">Your composed message</label>
        <textarea className="brief-out" id="brief-out" readOnly></textarea>
        <div className="brief-actions">
          <button className="pill-btn" id="brief-copy" type="button">Copy message <span className="arr" aria-hidden="true">⧉</span></button>
          <a className="pill-btn ghost" href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">Open LinkedIn <span className="arr" aria-hidden="true">↗</span></a>
          <span className="copy-note" id="copy-note" aria-live="polite"></span>
        </div>
      </div>
      <div className="tz reveal" id="tz">
        <span className="kicker">Working across timezones</span>
        <h3>Your hours, my hours — <span style={{background: "var(--lime)", borderRadius: ".3em", padding: "0 .12em", color: "#0E0E0E"}}>the overlap</span></h3>
        <p className="tz-sub">I’m in Multan, Pakistan (PKT, UTC+5 — no daylight saving, so this never shifts). Here is how a typical 9-to-6 working day lines up with yours, live.</p>
        <div className="tz-clocks">
          <div className="tz-clock">
            <span className="tz-place">You</span>
            <span className="tz-time" id="tz-visitor-time">—:—</span>
            <span className="tz-zone" id="tz-visitor-zone">Your local time</span>
          </div>
          <div className="tz-clock dark">
            <span className="tz-place">Multan, Pakistan</span>
            <span className="tz-time" id="tz-multan-time">—:—</span>
            <span className="tz-zone">PKT · UTC+5 · year-round</span>
          </div>
        </div>
        <div className="tz-row"><span className="tz-who">Your day</span><div className="tz-bar" id="tz-bar-visitor" aria-hidden="true"></div></div>
        <div className="tz-row"><span className="tz-who">My day</span><div className="tz-bar" id="tz-bar-multan" aria-hidden="true"></div></div>
        <div className="tz-ticks" aria-hidden="true"><span></span><div>
          <span style={{left: "0%"}}>12a</span><span style={{left: "25%"}}>6a</span><span style={{left: "50%"}}>12p</span><span style={{left: "75%"}}>6p</span><span style={{left: "100%"}}>12a</span>
        </div></div>
        <p className="tz-summary" id="tz-summary">Multan is PKT (UTC+5) all year. We agree overlapping hours up front, so reviews and calls are never a surprise.</p>
        <p className="tz-legend"><span><i></i>Typical working hours (9–6)</span><span><i className="over"></i>Overlap — best for calls &amp; reviews</span></p>
      </div>
      <div className="channels">
        <a className="channel primary reveal" href="mailto:mubaidjavaid97@gmail.com">
          <span className="ch-name">Email — direct</span>
          <span className="ch-value">mubaidjavaid97@gmail.com</span>
          <span className="ch-note">Best for a written brief with scope and timeline. Clear next steps within 24 hours.</span>
        </a>
        <a className="channel reveal" href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">
          <span className="ch-name">LinkedIn — fastest reply ↗</span>
          <span className="ch-value">linkedin.com/in/mubaidjavaid00</span>
          <span className="ch-note">Best for project enquiries and roles.</span>
        </a>
        <a className="channel reveal" style={{"--d": ".08s"} as React.CSSProperties} href="https://github.com/MUbaidJavaid" target="_blank" rel="noopener">
          <span className="ch-name">GitHub ↗</span>
          <span className="ch-value">github.com/MUbaidJavaid</span>
          <span className="ch-note">Code, experiments and open work.</span>
        </a>
        <a className="channel reveal" href="https://mubaidjavaid.vercel.app/" target="_blank" rel="noopener">
          <span className="ch-name">Portfolio site ↗</span>
          <span className="ch-value">mubaidjavaid.vercel.app</span>
          <span className="ch-note">My live portfolio on the web.</span>
        </a>
        <a className="channel reveal" style={{"--d": ".08s"} as React.CSSProperties} href="https://www.facebook.com/mubaidjavaid0/" target="_blank" rel="noopener">
          <span className="ch-name">Facebook ↗</span>
          <span className="ch-value">facebook.com/mubaidjavaid0</span>
          <span className="ch-note">Also reachable here.</span>
        </a>
      </div>
    </div>
  </section>
  <section className="section" style={{paddingTop: "0"}} aria-labelledby="include-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">First message</span><h2 id="include-h">What to <span className="hl">include</span></h2></div>
        <p>Four short lines are enough to get a useful reply.</p>
      </div>
      <ol className="include reveal">
        <li><strong>What you are building</strong> — one or two sentences is perfect.</li>
        <li><strong>Who uses it</strong> — the roles matter: customers, staff, admins, tenants.</li>
        <li><strong>Where it stands</strong> — idea, MVP, or a live product that needs to grow.</li>
        <li><strong>Your timeline</strong> — when it needs to be in users’ hands.</li>
      </ol>
      <div className="center-cta reveal">
        <a className="pill-btn" href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">Message me on LinkedIn <span className="arr" aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
<section className="section" style={{paddingTop: "0"}} aria-labelledby="contact-faq-h">
    <div className="wrap">
      <div className="sec-head reveal">
        <div><span className="kicker">Good to know</span><h2 id="contact-faq-h">Before you <span className="hl">write</span></h2></div>
        <p>Based in Multan, Pakistan (PKT, UTC+5), working remote worldwide — overlapping hours agreed up front.</p>
      </div>
      <div className="faq reveal">
        <details><summary>How fast will I hear back?<span className="plus" aria-hidden="true">+</span></summary><p>LinkedIn is the fastest route. Send the four lines above and I’ll reply honestly about fit, approach and next steps — including if I’m not the right engineer for it.</p></details>
        <details><summary>Do you work with existing codebases?<span className="plus" aria-hidden="true">+</span></summary><p>Yes. I can join an existing MERN or Next.js product, review its architecture and permissions, and build new modules inside your team’s conventions.</p></details>
        <details><summary>What if my idea is still rough?<span className="plus" aria-hidden="true">+</span></summary><p>That is a fine place to start. Tell me the users and the problem; the discovery step exists exactly to turn a rough idea into a buildable plan.</p></details>
      </div>
    </div>
  </section>

      <BriefBuilder /><Timezone />
    </section>
  );
}
