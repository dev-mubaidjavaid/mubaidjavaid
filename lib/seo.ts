import type { Metadata } from "next";
export const SITE = "https://mubaidjavaid.vercel.app";
export const OG_IMAGE = "/images/818db17d03d8.webp";
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = SITE + path;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "M Ubaid Javaid — Portfolio", title, description, url, locale: "en_US", images: [{ url: OG_IMAGE, alt: "M Ubaid Javaid — full-stack software engineer portfolio" }] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
    robots: { index: true, follow: true },
  };
}
export const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": SITE + "/#person", name: "M Ubaid Javaid", jobTitle: "Full-Stack Software Engineer",
      description: "Full-stack software engineer building SaaS, fintech and healthcare platforms with Next.js, TypeScript and Node.",
      url: SITE + "/", email: "mailto:mubaidjavaid97@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
      worksFor: { "@type": "Organization", name: "Evolvo-Technologies" },
      sameAs: ["https://www.linkedin.com/in/mubaidjavaid00/", "https://github.com/MUbaidJavaid", "https://www.facebook.com/mubaidjavaid0/"],
      knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Multi-tenant SaaS", "Fintech platforms", "Healthcare systems"] },
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "M Ubaid Javaid — Portfolio", publisher: { "@id": SITE + "/#person" }, inLanguage: "en" },
  ],
};
