import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import projects from "@/data/projects.json";
import { SkillList, ArchExplorer } from "@/components/interactive";
import { pageMeta, SITE } from "@/lib/seo";

const P = projects as any[];
export function generateStaticParams() { return P.map((p) => ({ slug: p.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = P.find((x) => x.id === slug);
  if (!p) return {};
  return pageMeta(`${p.name} — ${p.sector} Case Study | M Ubaid Javaid`, `${p.headline} ${p.outcome}`, `/work/${p.id}`);
}
export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = P.findIndex((x) => x.id === slug);
  if (idx === -1) notFound();
  const p = P[idx]; const next = P[(idx + 1) % P.length];
  const maxFact = Math.max(...p.facts.map((f: any[]) => f[0]));
  const ld = {
    "@context": "https://schema.org", "@type": "CreativeWork", name: `${p.name} — ${p.sector}`,
    description: p.summary, url: `${SITE}/work/${p.id}`, author: { "@id": SITE + "/#person" },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Work", item: SITE + "/work" },
      { "@type": "ListItem", position: 3, name: p.name, item: `${SITE}/work/${p.id}` } ] },
  };
  const chapters = ["Problem", "Research", "Strategy", "Decisions", "Build", "Challenges", "Outcome"];
  return (
    <section className="view" aria-label="Case study">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap page-head" id="case-head">
        <Link className="back" href="/work">← All work</Link>
        <div style={{ marginTop: 34 }}><span className="kicker">Case study · {p.sector}</span></div>
        <h1>{p.name}</h1>
        <p className="sub"><strong style={{ color: "var(--ink)" }}>{p.headline}</strong> {p.summary}</p>
        <div className="tags" style={{ justifyContent: "center", marginTop: 28 }}>
          {p.tags.map((t: string) => <span key={t} className={t.startsWith("Live") ? "live" : undefined}>{t}</span>)}
        </div>
      </div>
      <div className="wrap" id="case-body">
        <div className="case-visual reveal in" data-lb="0" role="button" tabIndex={0} aria-label={`Enlarge main screen of ${p.name}`} style={{ background: p.tint }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="shot" src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} fetchPriority="high" decoding="async" style={p.pos ? { objectPosition: p.pos } : undefined} />
        </div>
        <div className="tldr reveal"><span className="tldr-tag">TL;DR</span><p>{p.outcome} <span>{p.role} · {p.stack}.</span></p></div>
        <dl className="meta-grid">
          <div><dt>My role</dt><dd>{p.role}</dd></div>
          <div><dt>Stack</dt><dd><SkillList stack={p.stack} /></dd></div>
          <div><dt>Sector</dt><dd>{p.sector}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Focus</dt><dd>{p.focus}</dd></div>
          <div><dt>Engineer</dt><dd>M Ubaid Javaid — Multan → Remote</dd></div>
        </dl>
        <section className="facts" aria-label="Scope at a glance">
          <div className="facts-head"><h2>Scope at a glance</h2><span>{p.id === "hsms" ? "From this case study" : "Figures from the live case study · mubaidjavaid.vercel.app"}</span></div>
          <div className="facts-grid">{p.facts.map((f: any[]) => (
            <div className="fact" key={f[1]}><b>{Number(f[0]).toLocaleString("en-US")}{f[2]}</b>
              <span className="fact-label">{f[1]}</span><span className="fact-note">{f[3]}</span>
              <div className="fact-bar"><i style={{ "--w": `${Math.max(14, Math.sqrt(f[0] / maxFact) * 100).toFixed(0)}%` } as any} /></div></div>
          ))}</div>
        </section>
        <nav className="chapter-nav" aria-label="Case study chapters">
          {chapters.map((c, i) => <button key={c} type="button" data-chapter={`ch-${i + 1}`}>{c}</button>)}
        </nav>
        <div className="shot-grid reveal">
          {p.shots.map((sh: any, i: number) => (
            <figure key={sh.src}><button type="button" data-lb={i + 1} aria-label={`Enlarge screen: ${sh.caption}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sh.src} alt={sh.caption} width={sh.w} height={sh.h} loading="lazy" decoding="async" /></button>
              <figcaption>{sh.caption} · Click to enlarge</figcaption></figure>
          ))}
        </div>
        <div className="chapter reveal" id="ch-1"><div><span className="ch-no">01</span><span className="ch-name">The problem</span></div>
          <div><h2>What needed solving</h2><p>{p.problem}</p></div></div>
        <div className="chapter reveal" id="ch-2"><div><span className="ch-no">02</span><span className="ch-name">Research</span></div>
          <div><h2>Understanding first</h2><p>{p.research}</p></div></div>
        <div className="chapter reveal" id="ch-3"><div><span className="ch-no">03</span><span className="ch-name">Strategy</span></div>
          <div><h2>The approach</h2><p>{p.strategy}</p></div></div>
        <div className="chapter reveal" id="ch-4"><div><span className="ch-no">04</span><span className="ch-name">Key decisions</span></div>
          <div><h2>Decisions that mattered</h2>{p.decisions.map((d: string[]) => <div className="decision" key={d[0]}><h3>{d[0]}</h3><p>{d[1]}</p></div>)}</div></div>
        <div className="chapter reveal" id="ch-5"><div><span className="ch-no">05</span><span className="ch-name">The build</span></div>
          <div><h2>How it was built</h2>
            <p><strong>{p.role}.</strong> Built with <strong>{p.stack}</strong>, centred on <strong>{p.focus}</strong> — the parts of {p.name} where getting it wrong would hurt most. The screens above are the real product, not mockups.</p>
            <ArchExplorer arch={p.arch} />
            <ul className="built-list">{p.built.map((b: string) => <li key={b}>{b}</li>)}</ul></div></div>
        <div className="chapter reveal" id="ch-6"><div><span className="ch-no">06</span><span className="ch-name">Challenges</span></div>
          <div><h2>Hard parts, honestly</h2>{p.challenges.map((c: string[]) => <div className="decision" key={c[0]}><h3>{c[0]}</h3><p>{c[1]}</p></div>)}</div></div>
        <div className="chapter reveal" id="ch-7" style={{ borderBottom: 0 }}><div><span className="ch-no">07</span><span className="ch-name">Outcome</span></div>
          <div><h2>What shipped</h2><ul className="tick-list">{p.outcomes.map((o: string) => <li key={o}>{o}</li>)}</ul>
            <p style={{ marginTop: 28 }}><Link className="pill-btn ghost" href="/services">Build something like this <span className="arr" aria-hidden="true">→</span></Link>{" "}
            <Link className="pill-btn ghost" href="/contact">Start a project <span className="arr" aria-hidden="true">→</span></Link></p></div></div>
        <Link className="next-project" href={`/work/${next.id}`}>
          <span>Next project · {next.sector}</span>
          <span className="title">{next.name} <em>↗</em></span>
          <span className="next-shot" style={{ background: next.tint }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={next.img} alt={next.imgAlt} width={next.imgW} height={next.imgH} loading="lazy" decoding="async" style={next.pos ? { objectPosition: next.pos } : undefined} /></span>
          <span className="next-outcome">{next.outcome}</span>
        </Link>
      </div>
    </section>
  );
}
