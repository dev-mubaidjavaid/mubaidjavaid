"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import projects from "@/data/projects.json";
import notes from "@/data/notes.json";
const PAGES=[["Home","/"],["Work","/work"],["Services","/services"],["About","/about"],["Notes","/notes"],["CV","/cv"],["Colophon","/colophon"],["Contact","/contact"]];
export default function Overlays(){
  const router=useRouter(); const [q,setQ]=useState(""); const inputRef=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const overlay=document.getElementById("palette-overlay")!, keys=document.getElementById("keys-overlay")!;
    const open=()=>{overlay.hidden=false; setTimeout(()=>inputRef.current?.focus(),30);};
    const onKey=(e:KeyboardEvent)=>{
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open();}
      if(e.key==="Escape"){overlay.hidden=true;keys.hidden=true;const lb=document.getElementById("lightbox-overlay");if(lb)lb.hidden=true;}
      if(e.key==="?"&&!(e.target instanceof HTMLInputElement)&&!(e.target instanceof HTMLTextAreaElement))keys.hidden=!keys.hidden;
    };
    window.addEventListener("openpalette",open); window.addEventListener("keydown",onKey);
    overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.hidden=true;});
    document.getElementById("keys-close")?.addEventListener("click",()=>keys.hidden=true);
    const toTop=document.getElementById("to-top")!;
    const onScroll=()=>{toTop.classList.toggle("show",window.scrollY>600);
      const p=document.getElementById("progress"); const h=document.documentElement;
      if(p)p.style.transform=`scaleX(${h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)})`;};
    window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
    toTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
    // lightbox: click any case/gallery screen
    const lb=document.getElementById("lightbox-overlay")!;
    let imgs:HTMLImageElement[]=[],idx=0;
    const show=()=>{const img=lb.querySelector("img") as HTMLImageElement;const cap=document.getElementById("lb-cap")!;
      if(img&&imgs[idx]){img.src=imgs[idx].src;img.alt=imgs[idx].alt;cap.textContent=`${imgs[idx].alt} · ${idx+1} / ${imgs.length}`;}};
    const onClick=(e:MouseEvent)=>{const t=e.target as HTMLElement;const img=t.closest("img.shot, .gallery img, .case-visual img, .archive-shot img") as HTMLImageElement|null;
      if(!img)return; const scope=img.closest("section")||document; imgs=Array.from(scope.querySelectorAll("img.shot, .gallery img, .case-visual img")) as HTMLImageElement[];
      if(!imgs.includes(img))imgs=[img]; idx=imgs.indexOf(img); lb.hidden=false; show();};
    document.addEventListener("click",onClick);
    document.getElementById("lb-close")?.addEventListener("click",()=>lb.hidden=true);
    document.getElementById("lb-prev")?.addEventListener("click",()=>{idx=(idx-1+imgs.length)%imgs.length;show();});
    document.getElementById("lb-next")?.addEventListener("click",()=>{idx=(idx+1)%imgs.length;show();});
    lb.addEventListener("click",e=>{if(e.target===lb)lb.hidden=true;});
    return ()=>{window.removeEventListener("openpalette",open);window.removeEventListener("keydown",onKey);window.removeEventListener("scroll",onScroll);document.removeEventListener("click",onClick);};
  },[]);
  const items=[...PAGES.map(p=>({label:p[0],href:p[1],kind:"Page"})),
    ...(projects as any[]).map(p=>({label:p.name+" — case study",href:"/work/"+p.id,kind:"Case study"})),
    ...(notes as any[]).map(n=>({label:n.title,href:"/notes/"+n.id,kind:"Note"}))]
    .filter(i=>i.label.toLowerCase().includes(q.toLowerCase()));
  return (<>


<div className="overlay" id="palette-overlay" hidden={true}>
  <div className="palette" role="dialog" aria-modal="true" aria-label="Search pages and projects">
    <input id="palette-input" ref={inputRef} value={q} onChange={e=>setQ(e.target.value)} type="text" placeholder="Jump to a page, project or note…" autoComplete="off" aria-label="Search" />
    <div className="palette-list" id="palette-list" role="listbox">{items.map(i=>(<button key={i.href+i.label} type="button" role="option" aria-selected={false} onClick={()=>{document.getElementById("palette-overlay")!.hidden=true;router.push(i.href);}}><span>{i.label}</span><small>{i.kind}</small></button>))}</div>
    <div className="palette-foot">↑ ↓ to move · Enter to open={true} · Esc to close</div>
  </div>
</div>
<div className="overlay" id="lightbox-overlay" hidden={true}>
  <figure className="lightbox" role="dialog" aria-modal="true" aria-label="Project screen enlarged" style={{margin: "0"}}>
    <img id="lb-img" src="/images/818db17d03d8.webp" alt="" />
    <figcaption id="lb-cap"></figcaption>
    <div className="lb-bar">
      <button type="button" id="lb-prev">← Prev</button>
      <button type="button" id="lb-close">Close ✕</button>
      <button type="button" id="lb-next">Next →</button>
    </div>
  </figure>
</div>
<div className="overlay" id="keys-overlay" hidden={true}>
  <div className="keys-card" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
    <h2>Keyboard shortcuts</h2>
    <p>Move around the portfolio without touching the mouse.</p>
    <div className="keys-list">
      <div><span>Search pages, projects &amp; notes</span><kbd>⌘K / Ctrl+K</kbd></div>
      <div><span>Home · Work · Services · About · Notes · CV · Colophon · Contact</span><kbd>1 – 8</kbd></div>
      <div><span>Dark / light mode</span><kbd>D</kbd></div>
      <div><span>Language menu</span><kbd>L</kbd></div>
      <div><span>Previous / next screen (lightbox)</span><kbd>← →</kbd></div>
      <div><span>Close dialog</span><kbd>Esc</kbd></div>
      <div><span>This help</span><kbd>?</kbd></div>
    </div>
    <button className="pill-btn" id="keys-close" type="button">Done <span className="arr" aria-hidden="true">✓</span></button>
  </div>
</div>
<div id="cursor-label" aria-hidden="true"><span id="cursor-text">View case →</span></div>
<button id="to-top" type="button" aria-label="Back to top"><svg className="top-ring" viewBox="0 0 56 56" aria-hidden="true"><circle className="ring-track" cx="28" cy="28" r="24" /><circle className="ring-fill" id="ring-fill" cx="28" cy="28" r="24" /></svg><span aria-hidden="true">↑</span></button>


  </>);
}
