export default function Footer(){ return (<>
<footer>
  <div className="wrap">
    <span className="kicker reveal">Have a project in mind?</span>
    <h2 className="reveal">Let’s build it <span className="hl">properly.</span></h2>
    <p className="sub reveal">One message is enough to start — what you’re building, who uses it, and when it needs to ship.</p>
    <div className="hero-ctas reveal">
      <a className="pill-btn" href="/contact"><span>Start a project</span> <span className="arr" aria-hidden="true">↗</span></a>
      <a className="pill-btn ghost" href="/work">See my work <span className="arr" aria-hidden="true">→</span></a>
    </div>
    <div className="sitemap">
      <div>
        <p className="brand-line">M Ubaid Javaid — software businesses <span className="hl">run on.</span></p>
        <p style={{color: "var(--grey)", fontSize: "15px", maxWidth: "30ch", margin: "14px 0 0"}}>Full-stack engineer in Multan, Pakistan. SaaS, fintech and healthcare platforms for remote clients worldwide.</p>
      </div>
      <nav aria-label="Pages"><h3>Pages</h3><ul>
        <li><a href="/">Home</a></li><li><a href="/work">Work</a></li><li><a href="/services">Services</a></li>
        <li><a href="/about">About</a></li><li><a href="/notes">Notes</a></li><li><a href="/cv">CV</a></li><li><a href="/contact">Contact</a></li><li><a href="/colophon">Colophon — how this is built</a></li>
      </ul></nav>
      <nav aria-label="Case studies"><h3>Case studies</h3><ul>
        <li><a href="/work/hsms">HSMS — SaaS</a></li><li><a href="/work/quikpos">QuikPOS — Live POS</a></li>
        <li><a href="/work/apex">Apex Platinum — Fintech</a></li><li><a href="/work/surgicore">SurgiCore Pro — Healthcare</a></li>
        <li><a href="/work/vitalis">Vitalis Health — Site + Admin</a></li><li><a href="/work/naaz">Naaz Wears — Live store</a></li>
      </ul></nav>
      <nav aria-label="Elsewhere"><h3>Elsewhere</h3><ul>
        <li><a href="https://www.linkedin.com/in/mubaidjavaid00/" target="_blank" rel="noopener">LinkedIn ↗</a></li>
        <li><a href="https://github.com/MUbaidJavaid" target="_blank" rel="noopener">GitHub ↗</a></li>
        <li><a href="https://mubaidjavaid.vercel.app/" target="_blank" rel="noopener">Live portfolio ↗</a></li>
        <li><a href="https://www.facebook.com/mubaidjavaid0/" target="_blank" rel="noopener">Facebook ↗</a></li>
      </ul></nav>
    </div>
    <p className="monument" aria-hidden="true">M UBAID JAVAID</p>
    <p className="foot-meta">© <span id="year">2026</span> M Ubaid Javaid · Multan, Pakistan · Remote worldwide</p>
  </div>
</footer>







</>); }
