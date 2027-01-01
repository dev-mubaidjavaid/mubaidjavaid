"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import projects from "@/data/projects.json";
import archive from "@/data/archive.json";
import notes from "@/data/notes.json";
import services from "@/data/services.json";
import sectors from "@/data/sectors.json";
import writing from "@/data/writing.json";

const P = projects as any[], A = archive as any[], N = notes as any[], S = services as any[], W = writing as any[];
const LOGOS: Record<string, string> = { "Next.js": "nextdotjs", React: "react", TypeScript: "typescript", Vite: "vite", "Node.js": "nodedotjs", Express: "express", MongoDB: "mongodb", Firebase: "firebase", Convex: "convex", "Tailwind CSS": "tailwindcss", Cloudinary: "cloudinary", "Three.js": "threedotjs", "shadcn/ui": "shadcnui" };
export function SkillList({ stack }: { stack: string }) {
  return (<span className="skill-list">{stack.split(" · ").map((part) => {
    const key = Object.keys(LOGOS).find((k) => part.startsWith(k));
    return key
      ? <span className="skill" key={part}><svg aria-hidden="true" focusable="false"><use href={`#logo-${LOGOS[key]}`} /></svg>{part}</span>
      : <span className="skill skill-text" key={part}>{part}</span>;
  })}</span>);
}
export function SkillStrip() {
  return (<><span className="strip-label">Core stack</span><SkillList stack="Next.js · React 19 · TypeScript · Vite · Node.js · Express · MongoDB · Firebase · Convex" /></>);
}
export function ProjectCard({ p, i }: { p: any; i: number }) {
  return (
    <Link className="card reveal" data-sector={p.sectorKey} aria-label={`Read the ${p.name} case study`}
      style={{ "--d": `${(i % 2) * 0.09}s`, "--i": i } as any} href={`/work/${p.id}`}>
      <div className="visual" style={{ background: p.tint }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="shot" src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} loading={i < 2 ? "eager" : "lazy"} decoding="async" style={p.pos ? { objectPosition: p.pos } : undefined} />
      </div>
      <div className="card-body">
        <div className="tags">{p.tags.map((t: string) => <span key={t} className={t.startsWith("Live") ? "live" : undefined}>{t}</span>)}</div>
        <h3>{p.name} <span className="arr" aria-hidden="true">↗</span></h3>
        <p className="outcome">{p.outcome}</p>
        <p className="stack"><b>{p.sector}</b><SkillList stack={p.stack} />{p.role}</p>
        <p className="role-line"><span>{p.status}</span><span className="view">Read case study <span className="arr" aria-hidden="true">↗</span></span></p>
      </div>
    </Link>
  );
}
export function HomeWork() {
  const picks = ["quikpos", "hsms", "naaz"].map((id) => P.find((p) => p.id === id));
  return <div className="work-grid stack-grid" id="home-work">{picks.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}</div>;
}
export function AllWork() {
  return <div className="work-grid" id="all-work">{P.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}</div>;
}
export function ArchiveGrid() {
  const [filter, setFilter] = useState("all"); const [q, setQ] = useState(""); const [sort, setSort] = useState("domain");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("domain"); if (f) setFilter(f);
    const btns = Array.from(document.querySelectorAll<HTMLElement>("[data-archive]"));
    const onBtn = (b: HTMLElement) => () => setFilter(b.dataset.archive!);
    const handlers = btns.map((b) => { const h = onBtn(b); b.addEventListener("click", h); return [b, h] as const; });
    const input = document.getElementById("archive-q") as HTMLInputElement | null;
    const onInput = () => setQ(input?.value.trim().toLowerCase() || "");
    input?.addEventListener("input", onInput);
    const sel = document.getElementById("archive-sort") as HTMLSelectElement | null;
    const onSort = () => setSort(sel?.value || "domain");
    sel?.addEventListener("change", onSort);
    return () => { handlers.forEach(([b, h]) => b.removeEventListener("click", h)); input?.removeEventListener("input", onInput); sel?.removeEventListener("change", onSort); };
  }, []);
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-archive]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.archive === filter)));
  }, [filter]);
  const shown = useMemo(() => {
    let list = A.map((a, i) => ({ ...a, idx: i })).filter((a) => (filter === "all" || a.cat === filter) && (!q || `${a.name} ${a.desc} ${a.domain}`.toLowerCase().includes(q)));
    if (sort === "az") list = [...list].sort((x, y) => x.name.localeCompare(y.name));
    if (sort === "za") list = [...list].sort((x, y) => y.name.localeCompare(x.name));
    return list;
  }, [filter, q, sort]);
  useEffect(() => {
    const note = document.getElementById("archive-note"); if (note) note.textContent = `${shown.length} / 53 live sites`;
    const empty = document.getElementById("archive-empty"); if (empty) (empty as HTMLElement).hidden = shown.length !== 0;
  }, [shown]);
  return (
    <div className="archive-grid" id="archive-grid">
      {shown.map((a) => (
        <a key={a.domain + a.name} className="archive-card" href={a.url} target="_blank" rel="noopener" data-cat={a.cat}>
          <span className="archive-shot">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={a.img} alt={a.alt} width={720} height={450} loading="lazy" decoding="async" /></span>
          <span className="archive-body">
            <span className="archive-top"><span className="archive-cat">{a.catLabel}</span><span className="archive-live">Live</span></span>
            <h3>{a.name}</h3><p>{a.desc}</p>
            <span className="archive-foot"><span className="archive-domain">{a.domain}</span>
              <span className="archive-open"><span>Open live site</span> <span className="arr" aria-hidden="true">↗</span></span></span>
          </span>
        </a>
      ))}
    </div>
  );
}
export function SectorPanel() {
  const [key, setKey] = useState("markets");
  useEffect(() => {
    const btns = Array.from(document.querySelectorAll<HTMLElement>("[data-sector-node]"));
    const handlers = btns.map((b) => { const h = () => { btns.forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); setKey(b.dataset.sectorNode!); }; b.addEventListener("click", h); return [b, h] as const; });
    return () => handlers.forEach(([b, h]) => b.removeEventListener("click", h));
  }, []);
  const d: any = (sectors as any)[key]; if (!d) return null;
  return (
    <div className="sector-panel" id="sector-panel" aria-live="polite">
      <div className="sector-count">{d.count}<small>{d.unit}</small></div>
      <h3>{d.title}</h3><p>{d.desc}</p>
      <ul>{d.builds.map((b: string) => <li key={b}>{b}</li>)}</ul>
      <div className="sector-cta"><Link className="pill-btn ghost" href={`/work?domain=${d.filter}`}><span>View all projects</span> <span className="arr" aria-hidden="true">→</span></Link></div>
    </div>
  );
}
export function ServiceSelector() {
  const [i, setI] = useState(0); const sv = S[i];
  return (<>
    <div className="selector-list" id="selector-list" role="tablist" aria-label="Services">
      {S.map((s, j) => <button key={s.name} type="button" role="tab" aria-selected={j === i} onClick={() => setI(j)}>{s.name}<span className="arr" aria-hidden="true">↗</span></button>)}
    </div>
    <div className="selector-panel swap" id="selector-panel" role="tabpanel" key={i}>
      <div className="svc-meta"><span>0{i + 1} / 0{S.length}</span><span className="svc-bar"><i style={{ width: `${((i + 1) / S.length) * 100}%` }} /></span></div>
      <div className="svc-shot" style={{ background: sv.tint }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={sv.img} alt={sv.alt} width={1200} height={791} loading="lazy" decoding="async" /></div>
      <div className="svc-body"><div className="tags"><span>{sv.tag}</span></div>
        <h3>{sv.name}</h3><p className="who">{sv.who}</p>
        <ul className="deliv">{sv.deliv.map((x: string) => <li key={x}>{x}</li>)}</ul>
        <p className="who" style={{ marginTop: 18 }}><b>How it runs:</b> {sv.process}</p>
        <Link className="see" href={sv.link.replace("#/case/", "/work/").replace("#/", "/")}>{sv.proof} <span className="arr" aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </>);
}
export function Estimator() {
  useEffect(() => {
    const chips = Array.from(document.querySelectorAll<HTMLElement>("#est-chips button"));
    if (!chips.length) return;
    const paint = () => {
      let low = 3, high = 5; const labels: string[] = [];
      chips.forEach((b) => { if (b.getAttribute("aria-pressed") === "true") { low += +(b.dataset.low || 0); high += +(b.dataset.high || 0); labels.push(b.dataset.label!); } });
      const weeks = document.getElementById("est-weeks"); if (weeks) weeks.innerHTML = `${low}–${high} <span>weeks</span>`;
      const sum = document.getElementById("est-summary"); if (sum) sum.textContent = `Core platform${labels.length ? " + " + labels.join(", ") : " only"}.`;
      const [name, note] = high <= 8 ? ["Project — build it end to end", "A defined product with a clear goal: architecture to launch, in visible steps."]
        : high <= 14 ? ["Project, phased by milestones", "Ship a strong first phase, then grow module by module — scope agreed per phase."]
        : ["Ongoing — your remote engineer", "A bigger platform: steady weekly progress inside your team’s rhythm, phased by roadmap."];
      const en = document.getElementById("est-engage-name"); if (en) en.textContent = name;
      const eo = document.getElementById("est-engage-note"); if (eo) eo.textContent = note;
      localStorage.setItem("estimateLine", `Scope estimate from your site: ${low}–${high} weeks (core platform${labels.length ? " + " + labels.join(", ") : ""}), suggested engagement: ${name.toLowerCase()}. Rough estimate, not a quote.`);
    };
    const handlers = chips.map((b) => { const h = () => { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); paint(); }; b.addEventListener("click", h); return [b, h] as const; });
    paint();
    const toBrief = document.getElementById("est-to-brief");
    const go = () => { window.location.href = "/contact#brief"; };
    toBrief?.addEventListener("click", go);
    return () => { handlers.forEach(([b, h]) => b.removeEventListener("click", h)); toBrief?.removeEventListener("click", go); };
  }, []);
  return null;
}
export function BriefBuilder() {
  useEffect(() => {
    const root = document.getElementById("brief"); if (!root) return;
    const out = document.getElementById("brief-out") as HTMLTextAreaElement;
    const state: Record<string, string[]> = { type: ["Multi-tenant SaaS"], stage: ["An idea"], timeline: ["Exploring"], needs: [] };
    const paint = () => {
      const done = ["type", "stage", "timeline"].filter((k) => state[k].length).length + (state.needs.length ? 1 : 0);
      const fill = document.getElementById("brief-fill"); if (fill) fill.style.width = `${(done / 4) * 100}%`;
      const note = document.getElementById("brief-step-note");
      if (note) note.textContent = done >= 4 ? "Ready — copy it into an email or LinkedIn message." : `Step ${Math.min(done + 1, 4)} of 4 — ${["start with the project type.", "where does it stand?", "what is the timeline?", "pick any needs."][Math.min(done, 3)]}`;
      const est = localStorage.getItem("estimateLine");
      out.value = `Hi Ubaid,\n\nI'm building a ${state.type[0].toLowerCase()} (${state.stage[0].toLowerCase()}). Timeline: ${state.timeline[0].toLowerCase()}.${state.needs.length ? `\nNeeds: ${state.needs.join(", ").toLowerCase()}.` : ""}${est ? `\n${est}` : ""}\n\nCould we talk about fit and next steps?`;
    };
    const handlers: [HTMLElement, () => void][] = [];
    root.querySelectorAll<HTMLElement>("[data-brief]").forEach((group) => {
      const key = group.dataset.brief!;
      group.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
        const h = () => {
          if (key === "needs") {
            const on = b.getAttribute("aria-pressed") !== "true";
            b.setAttribute("aria-pressed", String(on));
            state.needs = on ? [...state.needs, b.textContent!.trim()] : state.needs.filter((x) => x !== b.textContent!.trim());
          } else {
            group.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            state[key] = [b.textContent!.trim()];
          }
          paint();
        };
        b.addEventListener("click", h); handlers.push([b, h]);
      });
    });
    const copy = document.getElementById("brief-copy");
    const onCopy = async () => { try { await navigator.clipboard.writeText(out.value); const n = document.getElementById("copy-note"); if (n) n.textContent = "Copied — paste it into an email or LinkedIn message."; } catch { out.select(); } };
    copy?.addEventListener("click", onCopy);
    paint();
    return () => { handlers.forEach(([b, h]) => b.removeEventListener("click", h)); copy?.removeEventListener("click", onCopy); };
  }, []);
  return null;
}
export function Timezone() {
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const fmt = (tz?: string) => now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", timeZone: tz });
      const v = document.getElementById("tz-visitor-time"); if (v) v.textContent = fmt();
      const m = document.getElementById("tz-multan-time"); if (m) m.textContent = fmt("Asia/Karachi");
      const zone = document.getElementById("tz-visitor-zone"); if (zone) zone.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " ");
      const offsetH = -now.getTimezoneOffset() / 60; const diff = 5 - offsetH;
      const bar = (id: string, start: number) => {
        const el = document.getElementById(id); if (!el) return;
        const s = ((start % 24) + 24) % 24, e = s + 9;
        const seg = (a: number, b: number, cls: string) => `<i class="${cls}" style="left:${(a / 24) * 100}%;width:${((b - a) / 24) * 100}%"></i>`;
        el.innerHTML = e <= 24 ? seg(s, e, "") : seg(s, 24, "") + seg(0, e - 24, "");
      };
      bar("tz-bar-visitor", 9); bar("tz-bar-multan", 9 - diff);
      const sum = document.getElementById("tz-summary");
      if (sum) sum.textContent = diff === 0 ? "We are in the same timezone — a full working day of overlap."
        : `Multan is ${Math.abs(diff)} hour${Math.abs(diff) === 1 ? "" : "s"} ${diff > 0 ? "ahead of" : "behind"} you. We agree overlapping hours up front, so reviews and calls are never a surprise.`;
    };
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id);
  }, []);
  return null;
}
export function NotesGrid() {
  return (<div className="note-grid" id="note-grid">{N.map((n, i) => (
    <Link key={n.id} className="note-card reveal" style={{ "--d": `${i * 0.08}s` } as any} href={`/notes/${n.id}`}>
      <span className="n-meta"><b>{n.tag}</b>{n.date}<br />{n.read}</span>
      <span><h3>{n.title}</h3><p>{n.lede}</p></span>
      <span className="arr" aria-hidden="true">↗</span>
    </Link>))}</div>);
}
const GROUPS: Record<string, string> = { Hiring: "Hiring & remote", "Remote Work": "Hiring & remote", "Client Acquisition": "Hiring & remote", "SaaS Delivery": "SaaS & delivery", Delivery: "SaaS & delivery", SaaS: "SaaS & delivery", "Pakistan Product": "SaaS & delivery", "Operations Software": "SaaS & delivery", "Full-Stack Systems": "SaaS & delivery", Architecture: "Architecture & backend", "SaaS Architecture": "Architecture & backend", "API Design": "Architecture & backend", Database: "Architecture & backend", "Node.js": "Architecture & backend", Backend: "Architecture & backend", Security: "Architecture & backend", DevOps: "Architecture & backend", Observability: "Architecture & backend", Testing: "Architecture & backend", TypeScript: "Architecture & backend", Infrastructure: "Architecture & backend", React: "Frontend & Next.js", "Next.js": "Frontend & Next.js", "Next.js Performance": "Frontend & Next.js", "React Architecture": "Frontend & Next.js", Accessibility: "Frontend & Next.js", Performance: "Frontend & Next.js", "SEO & Launch": "SEO & launch", "Fintech Web": "Sector notes", Fintech: "Sector notes", Healthcare: "Sector notes", Ecommerce: "Sector notes" };
export function WritingArchive() {
  const [cat, setCat] = useState("all"); const [q, setQ] = useState("");
  const topics = ["all", "Hiring & remote", "SaaS & delivery", "Architecture & backend", "Frontend & Next.js", "SEO & launch", "Sector notes"];
  const shown = W.filter((w) => (cat === "all" || (GROUPS[w.cat] || "Sector notes") === cat) && (!q || `${w.title} ${w.cat} ${w.desc}`.toLowerCase().includes(q)));
  return (<>
    <div className="filter-bar archive-filter" role="group" aria-label="Filter articles by topic" id="writing-filters">
      {topics.map((t) => <button key={t} type="button" aria-pressed={cat === t} onClick={() => setCat(t)}>{t === "all" ? "All topics" : t}<span className="count">{t === "all" ? W.length : W.filter((w) => (GROUPS[w.cat] || "Sector notes") === t).length}</span></button>)}
    </div>
    <label className="archive-search"><span className="sr-only">Search articles</span>
      <input id="writing-q" type="search" placeholder="Search articles…" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value.toLowerCase())} /></label>
    <div className="writing-grid" id="writing-grid">
      {shown.map((w) => (
        <a key={w.url} className="writing-card" href={w.url} target="_blank" rel="noopener">
          <span className="w-meta"><span className="w-cat">{w.cat}</span><span>{w.date}</span>{w.read ? <span>{w.read} min read</span> : null}</span>
          <h3>{w.title}</h3><p>{w.desc}</p>
          <span className="w-open">Read article <span className="arr" aria-hidden="true">↗</span></span>
        </a>))}
    </div>
    {shown.length === 0 && <p className="archive-empty" id="writing-empty">No articles match that search. Clear the search or pick another topic.</p>}
    <p className="work-note" id="writing-note" aria-live="polite">{shown.length} / 57 published articles</p>
  </>);
}
export function ArchExplorer({ arch }: { arch: string[][] }) {
  const [i, setI] = useState(1);
  return (<>
    <div className="arch" aria-label="Architecture — select a layer">
      {arch.map((a, j) => (<span key={a[0]} style={{ display: "contents" }}>
        {j > 0 && <span className="arch-arrow" aria-hidden="true">→</span>}
        <button type="button" className={`arch-node${j === 1 ? " alt" : ""}${j === i ? " active" : ""}`} aria-pressed={j === i} onClick={() => setI(j)}><b>{a[0]}</b><span>{a[1]}</span></button>
      </span>))}
    </div>
    <div className="arch-detail" id="arch-detail" aria-live="polite">
      <b>{arch[i]?.[0]}</b><p>{arch[i]?.[2] || arch[i]?.[1]}</p>
      <span className="svc-bar"><i style={{ width: `${((i + 1) / arch.length) * 100}%` }} /></span>
    </div>
  </>);
}
