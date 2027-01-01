import type { MetadataRoute } from "next";
import projects from "@/data/projects.json";
import notes from "@/data/notes.json";
import { SITE } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/work", "/services", "/about", "/notes", "/cv", "/colophon", "/contact"];
  return [
    ...pages.map((p) => ({ url: SITE + (p || "/"), lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...(projects as any[]).map((p) => ({ url: `${SITE}/work/${p.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...(notes as any[]).map((n) => ({ url: `${SITE}/notes/${n.id}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
