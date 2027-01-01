import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import notes from "@/data/notes.json";
import snippets from "@/data/snippets.json";
import { pageMeta, SITE } from "@/lib/seo";

const N = notes as any[];
export function generateStaticParams() { return N.map((n) => ({ slug: n.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const n = N.find((x) => x.id === slug);
  if (!n) return {};
  return pageMeta(`${n.title} | M Ubaid Javaid`, n.lede, `/notes/${n.id}`);
}
export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = N.findIndex((x) => x.id === slug);
  if (idx === -1) notFound();
  const n = N[idx]; const next = N[(idx + 1) % N.length];
  const snippet = (snippets as any)[n.id];
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: n.title, description: n.lede,
    url: `${SITE}/notes/${n.id}`, author: { "@id": SITE + "/#person" },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Notes", item: SITE + "/notes" },
      { "@type": "ListItem", position: 3, name: n.title, item: `${SITE}/notes/${n.id}` } ] } };
  return (
    <section className="view" aria-label="Note">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap page-head" id="note-head">
        <Link className="back" href="/notes">← All notes</Link>
        <div style={{ marginTop: 34 }}><span className="kicker">{n.tag} · {n.date} · {n.read}</span></div>
        <h1 style={{ fontSize: "clamp(44px,7.4vw,92px)" }}>{n.title}</h1>
        <p className="sub">{n.lede}</p>
      </div>
      <div className="wrap" id="note-body">
        <div className="note-diagram" role="navigation" aria-label="In this note — jump to a section">
          {n.body.map((sec: string[], i: number) => (
            <span key={sec[0]} style={{ display: "contents" }}>
              {i > 0 && <span className="nd-arrow" aria-hidden="true">→</span>}
              <button type="button" className={`nd-node${i === 1 ? " alt" : ""}`} data-note-sec={`ns-${i}`}><span>0{i + 1}</span><b>{sec[0]}</b></button>
            </span>
          ))}
        </div>
        <article className="note-body">
          {n.body.map((sec: string[], i: number) => (
            <div key={sec[0]}>
              <h2 id={`ns-${i}`}>{sec[0]}</h2>
              <p dangerouslySetInnerHTML={{ __html: sec[1] }} />
              {i === 0 && <div className="callout">{n.callout}</div>}
            </div>
          ))}
          {snippet && (
            <div className="snippet">
              <div className="snippet-head"><span>{snippet.label || "From the codebase"}</span>
                <button type="button" data-copy={snippet.code}>Copy code</button></div>
              <pre><code>{snippet.code}</code></pre>
              {snippet.note && <p>{snippet.note}</p>}
            </div>
          )}
          <p style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link className="pill-btn" href={n.link[0].replace("#/case/", "/work/").replace("#/", "/")}>{n.link[1]} <span className="arr" aria-hidden="true">→</span></Link>
            <Link className="pill-btn ghost" href={`/notes/${next.id}`}>Next note: {next.title} <span className="arr" aria-hidden="true">→</span></Link>
          </p>
        </article>
      </div>
    </section>
  );
}
