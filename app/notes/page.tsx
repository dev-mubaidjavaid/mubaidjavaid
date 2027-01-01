import type { Metadata } from "next";
import { NotesGrid, WritingArchive } from "@/components/interactive";
import { pageMeta } from "@/lib/seo";
export const metadata: Metadata = pageMeta("Engineering Notes & Writing | M Ubaid Javaid", "Engineering notes on multi-tenancy, offline-first POS and lightweight Next.js, plus a complete index of 57 published articles.", "/notes");
export default function Page() {
  return (
    <section className="view" aria-label="Notes">

  <div className="wrap page-head">
    <span className="kicker">Notes · Engineering thinking</span>
    <h1>Engineering <span className="hl">notes</span></h1>
    <p className="sub">Short, honest notes from the platforms on this page — how the hard parts were actually thought through — plus the complete index of 57 published articles on hiring, SaaS delivery, architecture and production engineering.</p>
  </div>
  <section className="section" style={{paddingTop: "64px"}}>
    <div className="wrap"><NotesGrid /></div>
  </section>
  <section className="section" style={{paddingTop: "0"}} aria-labelledby="writing-h" id="writing">
    <div className="wrap">
      <div className="sec-head reveal"><div><span className="kicker">Complete writing index</span><h2 id="writing-h">57 published <span className="hl">articles</span></h2></div>
      <p>Every article from my live portfolio, newest first — search or filter by topic, then read the full piece.</p></div>
      <div className="writing-tools">
        <WritingArchive /></div>
    </div>
  </section>

    </section>
  );
}
