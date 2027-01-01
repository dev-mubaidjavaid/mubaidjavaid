import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("CV \u2014 M Ubaid Javaid, Full-Stack Software Engineer", "Printable CV of M Ubaid Javaid: MERN / Next.js developer at Evolvo-Technologies, previously Fiesta Content Solutions.", "/cv");
export default function Page() {
  return (
    <section className="view" aria-label="Cv">

  <div className="wrap page-head no-print">
    <span className="kicker">CV · For recruiters</span>
    <h1>My <span className="hl">CV</span></h1>
    <p className="sub">Everything on one clean page. Print this page from your browser to save it as a PDF.</p>
  </div>
  <div className="wrap">
    <div className="cv-sheet">
      <div className="cv-head">
        <div>
          <h2>M Ubaid Javaid</h2>
          <p className="cv-role"><span>Full-Stack Software Engineer</span></p>
          <p style={{margin: "16px 0 0", color: "var(--grey)", fontWeight: "600"}}>MERN · Next.js · TypeScript — Multan, Pakistan · Remote worldwide</p>
        </div>
        <div className="cv-links">
          <a href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">linkedin.com/in/mubaidjavaid00</a><br />
          <a href="https://github.com/MUbaidJavaid" target="_blank" rel="noopener">github.com/MUbaidJavaid</a><br />
          <a href="https://mubaidjavaid.vercel.app/" target="_blank" rel="noopener">mubaidjavaid.vercel.app</a><br />
          <a href="https://www.facebook.com/mubaidjavaid0/" target="_blank" rel="noopener">facebook.com/mubaidjavaid0</a>
        </div>
      </div>

      <div className="cv-sec">
        <h2>Summary</h2>
        <p>Full-stack engineer building multi-tenant SaaS, fintech and healthcare platforms with Next.js, React, TypeScript, Node and MongoDB. Specialises in tenant isolation, RBAC/ABAC access control, dashboards and APIs that hold up in production — from MVP to scale.</p>
      </div>

      <div className="cv-sec">
        <h2>Experience</h2>
        <div className="cv-item">
          <span className="when">Feb 2026 — Present</span>
          <div><h3>MERN-Stack &amp; Next.js Developer <span>— Evolvo-Technologies</span></h3>
          <p>Building and evolving production web platforms with the MERN stack and Next.js.</p></div>
        </div>
        <div className="cv-item">
          <span className="when">Jul 2024 — Jan 2026</span>
          <div><h3>MERN-Stack Developer <span>— Fiesta Content Solutions</span></h3>
          <p>Developed full-stack web products across frontend, APIs and data layers.</p></div>
        </div>
      </div>

      <div className="cv-sec">
        <h2>Selected projects</h2>
        <div className="cv-item"><span className="when">SaaS</span>
          <div><h3>HSMS <span>— Housing-society platform</span></h3>
          <p>Multi-tenant platform with RBAC/ABAC access control. Next.js · Express · MongoDB.</p></div></div>
        <div className="cv-item"><span className="when">Retail · Live</span>
          <div><h3>QuikPOS <span>— Point of sale</span></h3>
          <p>Offline-first, Urdu/English RTL POS with FBR invoicing. React 19 · Vite · Firebase.</p></div></div>
        <div className="cv-item"><span className="when">Fintech</span>
          <div><h3>Apex Platinum <span>— Fintech platform</span></h3>
          <p>Strictly typed dashboard platform (simulated demo data). Next.js 16 · React 19 · TypeScript.</p></div></div>
        <div className="cv-item"><span className="when">Healthcare</span>
          <div><h3>SurgiCore Pro <span>— Surgical operations</span></h3>
          <p>Operating-room scheduling and clinical dashboards. React · TypeScript.</p></div></div>
        <div className="cv-item"><span className="when">Healthcare</span>
          <div><h3>Vitalis Health <span>— Site + admin</span></h3>
          <p>Public healthcare website with admin dashboard. React · TypeScript.</p></div></div>
        <div className="cv-item"><span className="when">E-commerce · Live</span>
          <div><h3>Naaz Wears <span>— Fashion store</span></h3>
          <p>Live storefront with real-time catalogue data. Next.js 15 · React 19 · Convex.</p></div></div>
      </div>

      <div className="cv-sec">
        <h2>Skills</h2>
        <dl className="cv-stack">
          <dt>Frontend</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nextdotjs" /></svg>Next.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-react" /></svg>React 19</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-typescript" /></svg>TypeScript</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-vite" /></svg>Vite</span></span></dd>
          <dt>Backend</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-nodedotjs" /></svg>Node.js</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-express" /></svg>Express</span></span><span className="skill-note">REST APIs · RBAC / ABAC · Auth</span></dd>
          <dt>Data</dt><dd><span className="skill-list"><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-mongodb" /></svg>MongoDB</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-firebase" /></svg>Firebase</span><span className="skill"><svg aria-hidden="true" focusable="false"><use href="#logo-convex" /></svg>Convex</span></span></dd>
          <dt>Specialities</dt><dd>Multi-tenant SaaS · Offline-first · RTL (Urdu/English) · Real-time data · Dashboards</dd><dt>Delivery</dt><dd>53 live client sites at Evolvo-Technologies (markets, fintech, healthcare, real estate, brand); 6 case studies, two overlapping — full archive on the Work page</dd>
        </dl>
      </div>
    </div>
  </div>

    </section>
  );
}
