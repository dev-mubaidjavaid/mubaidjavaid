"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import i18n from "@/data/i18n.json";

export default function Enhancer() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // reveal on scroll (fail-safe: everything visible without JS / reduced motion)
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    let io: IntersectionObserver | undefined;
    if (reduced || !("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("in"));
    else {
      io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io?.unobserve(en.target); } }), { threshold: 0.08 });
      els.forEach((e) => io!.observe(e));
    }
    // live Multan clock in hero badge
    const clock = document.getElementById("pkt-clock");
    const tickClock = () => { if (clock) clock.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" }) + " PKT"; };
    tickClock(); const clockId = setInterval(tickClock, 30000);
    // rotating sector word
    const rot = document.getElementById("rotator");
    let rotId: ReturnType<typeof setInterval> | undefined;
    if (rot && !reduced) {
      const words = ["SaaS", "Fintech", "Healthcare", "Commerce"]; let i = 0;
      rotId = setInterval(() => { i = (i + 1) % words.length; rot.classList.add("flip"); setTimeout(() => { rot.textContent = words[i]; rot.classList.remove("flip"); }, 240); }, 2600);
    }
    // chapter nav scroll
    const chapterBtns = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter],[data-note-sec]"));
    const handlers = chapterBtns.map((b) => {
      const h = () => document.getElementById(b.dataset.chapter || b.dataset.noteSec || "")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      b.addEventListener("click", h); return [b, h] as const;
    });
    // copy-summary buttons
    const copyBtns = Array.from(document.querySelectorAll<HTMLElement>("[data-copy]"));
    const copyHandlers = copyBtns.map((b) => {
      const h = async () => { try { await navigator.clipboard.writeText(b.dataset.copy!); b.textContent = "Copied ✓"; setTimeout(() => location.reload(), 1200); } catch { /* clipboard unavailable */ } };
      b.addEventListener("click", h); return [b, h] as const;
    });
    return () => { io?.disconnect(); clearInterval(clockId); if (rotId) clearInterval(rotId); handlers.forEach(([b, h]) => b.removeEventListener("click", h)); copyHandlers.forEach(([b, h]) => b.removeEventListener("click", h)); };
  }, [pathname]);

  // i18n: 17 major-country languages, UI text-node translation, RTL for Urdu/Arabic
  useEffect(() => {
    const keys = (i18n as any).keys as string[];
    const data = (i18n as any).data as Record<string, string[]>;
    const langs = (i18n as any).langs as string[][];
    const apply = () => {
      const lang = localStorage.getItem("lang") || "en";
      const meta = langs.find((l) => l[0] === lang) || langs[0];
      document.documentElement.lang = lang;
      document.documentElement.dir = meta[4] || "ltr";
      const code = document.getElementById("lang-code"); if (code) code.textContent = meta[3];
      document.querySelectorAll<HTMLElement>("#lang-menu button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lang === lang)));
      const dict = lang === "en" ? null : data[lang];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);
      nodes.forEach((node) => {
        const parent = node.parentElement;
        if (!parent || parent.closest("[data-no-i18n],script,style,textarea")) return;
        const original = (node as any).__orig ?? node.nodeValue;
        (node as any).__orig = original;
        const trimmed = original.trim();
        const idx = keys.indexOf(trimmed);
        if (idx === -1) return;
        node.nodeValue = original.replace(trimmed, dict ? (dict[idx] || trimmed) : trimmed);
      });
    };
    apply();
    window.addEventListener("langchange", apply);
    return () => window.removeEventListener("langchange", apply);
  }, [pathname]);
  return null;
}
