import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";
import Enhancer from "@/components/Enhancer";
import { pageMeta, personLd, SITE } from "@/lib/seo";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });
export const metadata: Metadata = {
  ...pageMeta("M Ubaid Javaid — Full-Stack Software Engineer",
    "M Ubaid Javaid — full-stack software engineer in Multan, Pakistan. I build SaaS, fintech and healthcare platforms with Next.js, TypeScript and Node for remote clients worldwide.", "/"),
  metadataBase: new URL(SITE),
  authors: [{ name: "M Ubaid Javaid", url: SITE }],
  creator: "M Ubaid Javaid",
  keywords: ["M Ubaid Javaid", "full-stack developer Pakistan", "Next.js developer", "MERN developer", "SaaS developer", "fintech platform developer", "healthcare software developer", "remote software engineer Multan"],
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FAFAF8" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.variable} style={{ fontFamily: "var(--font-manrope), Manrope, -apple-system, 'Helvetica Neue', Arial, sans-serif" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Overlays />
        <Enhancer />
      </body>
    </html>
  );
}
