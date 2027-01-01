import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "M Ubaid Javaid — Portfolio", short_name: "Ubaid Javaid", description: "Full-stack software engineer building SaaS, fintech and healthcare platforms.",
    start_url: "/", display: "standalone", background_color: "#FAFAF8", theme_color: "#0E0E0E",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
