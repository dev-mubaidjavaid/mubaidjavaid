import type { Metadata } from "next";
import { AllWork, ArchiveGrid } from "@/components/interactive";
import { pageMeta, SITE } from "@/lib/seo";
import archive from "@/data/archive.json";
import projects from "@/data/projects.json";
const itemListLd={ "@context":"https://schema.org","@type":"ItemList",name:"Projects by M Ubaid Javaid",numberOfItems:57,itemListElement:[...(projects as any[]).map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:`${SITE}/work/${p.id}`})),...(archive as any[]).map((a,i)=>({"@type":"ListItem",position:i+7,name:a.name,url:a.url}))] };
export const metadata: Metadata = pageMeta("Work \u2014 6 Case Studies & 53 Live Sites | M Ubaid Javaid", "Selected case studies and a complete archive of 53 live production sites shipped by M Ubaid Javaid across SaaS, fintech, healthcare and commerce.", "/work");
export default function Page() {
  return (
    <section className="view" aria-label="Work">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

  <div className="wrap page-head">
    <span className="kicker">Work · 2024 — Present</span>
    <h1>All <span className="hl">projects</span></h1>
    <p className="sub">Everything in one place: 53 live client sites delivered at Evolvo-Technologies — labelled as employment work, each with its real screen and live URL — and 6 deep case studies, two of which are also in the archive.</p>
    <div className="verify-strip reveal" aria-label="Project counts">
      <div><b>53<i>/53</i></b><span>Live client sites — every one linked, none missing</span></div>
      <div><b>6</b><span>Deep case studies with architecture and decisions</span></div>
      <div><b>57</b><span>Unique projects in total across this page</span></div>
      <div><b>5</b><span>Domains — markets, fintech, healthcare, real estate, brand</span></div>
    </div>
    <div className="filter-bar" role="group" aria-label="Filter projects by sector">
      <button type="button" data-filter="all" aria-pressed="true">All work<span className="count">6</span></button>
      <button type="button" data-filter="saas" aria-pressed="false">SaaS<span className="count">1</span></button>
      <button type="button" data-filter="fintech" aria-pressed="false">Fintech<span className="count">1</span></button>
      <button type="button" data-filter="health" aria-pressed="false">Healthcare<span className="count">2</span></button>
      <button type="button" data-filter="commerce" aria-pressed="false">Commerce<span className="count">2</span></button>
    </div>
  </div>
  <section className="section" style={{paddingTop: "64px"}} aria-labelledby="featured-h">
    <div className="wrap">
      <div className="sec-head reveal"><div><span className="kicker">Case studies</span><h2 id="featured-h">Featured <span className="hl">case studies</span></h2></div>
      <p>Problem, research, decisions and outcome — the platforms where architecture mattered most.</p></div>
      <AllWork /><p className="work-note" id="work-note" aria-live="polite">Showing all 6 projects — every screen above is the real product.</p>
    </div>
  </section>
  <section className="section" style={{paddingTop: "0"}} aria-labelledby="archive-h" id="archive">
    <div className="wrap">
      <div className="sec-head reveal"><div><span className="kicker">Complete archive</span><h2 id="archive-h">Live client <span className="hl">sites</span></h2></div>
      <p>Client delivery at Evolvo-Technologies — employment work, labelled as such. SurgiCore Pro and Vitalis Health also have full case studies above.</p></div>
      <div className="archive-tools">
        <div className="filter-bar archive-filter" role="group" aria-label="Filter archive by sector">
          <button type="button" data-archive="all" aria-pressed="true">All sectors<span className="count">53</span></button>
          <button type="button" data-archive="markets" aria-pressed="false">Markets &amp; prop trading<span className="count">8</span></button>
          <button type="button" data-archive="fintech" aria-pressed="false">Fintech &amp; payments<span className="count">16</span></button>
          <button type="button" data-archive="health" aria-pressed="false">Healthcare &amp; MedTech<span className="count">16</span></button>
          <button type="button" data-archive="realestate" aria-pressed="false">Real estate &amp; industry<span className="count">6</span></button>
          <button type="button" data-archive="brand" aria-pressed="false">Brand &amp; product sites<span className="count">7</span></button>
        </div>
        <div className="archive-controls">
          <label className="archive-search"><span className="sr-only">Search the archive</span><input id="archive-q" type="search" placeholder="Search the archive…" autoComplete="off" /></label>
          <label className="archive-sort"><span>Sort</span><select id="archive-sort" aria-label="Sort archive">
            <option value="domain">Domain order</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select></label>
        </div>
      </div>
      <ArchiveGrid />
      <p className="archive-empty" id="archive-empty" hidden={true}>No live sites match that search. Clear the search or pick another sector.</p>
      <p className="work-note" id="archive-note" aria-live="polite"></p>
    </div>
  </section>

    </section>
  );
}
