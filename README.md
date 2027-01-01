# M Ubaid Javaid — Portfolio (Next.js)

Proper Next.js (App Router + TypeScript) version of the portfolio for
**https://mubaidjavaid.vercel.app** — mature clean white/Manrope/lime design,
sharper corners, real project screens (complete, uncropped), official skill
logos, dark mode, Cmd/Ctrl+K palette, lightbox, 17 major-country languages
(English, اردو, العربية, Español, Français, Deutsch, Português, Italiano,
Nederlands, Türkçe, Русский, हिन्दी, বাংলা, Bahasa Indonesia, 中文, 日本語, 한국어)
with RTL for Urdu/Arabic. No Roman Urdu.

## Content
- 6 featured case studies: HSMS, QuikPOS, Apex Platinum (simulated data
  labelled), SurgiCore Pro, Vitalis Health, Naaz Wears
- Complete archive of 53 live Evolvo-Technologies sites with search, domain
  filter and sort (domains: markets 8 · fintech 16 · healthcare 16 ·
  real estate 6 · brand 7) — 57 unique projects in total
- 3 engineering notes + complete index of 57 published blog articles
- Services with offering selector + scope estimator; Contact with project
  brief builder + timezone overlap; printable CV; Colophon

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes static/SSG)
npm start
```

## Deploy to Vercel (same domain)
1. Push this folder to a GitHub repo (or import the ZIP contents).
2. In Vercel: **Add New → Project → Import** the repo. Framework preset:
   Next.js (auto-detected). No environment variables needed.
3. Deploy, then **Settings → Domains**: attach `mubaidjavaid.vercel.app`
   (remove it from the old project first if it is still attached there).
4. After deploy: submit `https://mubaidjavaid.vercel.app/sitemap.xml` in
   Google Search Console and Bing Webmaster Tools (see SEO-AND-BACKLINKS.md).

## Project structure
- `app/` — routes: `/`, `/work`, `/work/[slug]`, `/services`, `/about`,
  `/notes`, `/notes/[slug]`, `/cv`, `/colophon`, `/contact`, `sitemap.ts`,
  `robots.ts`, `manifest.ts`
- `components/` — Header (nav, language, dark mode), Footer, Overlays
  (palette, lightbox, shortcuts), Enhancer (i18n, reveals, clock), interactive
  (cards, archive, selector, estimator, brief builder, timezone, writing)
- `data/` — projects, archive (53), notes, writing (57), services, sectors,
  i18n dictionaries (17 languages), snippets — edit content here
- `public/images/` — 77 real screens as WebP files (no base64)
- `lib/seo.ts` — site URL, per-page metadata helper, Person/WebSite JSON-LD

## Notes
- Contact email: mubaidjavaid97@gmail.com (from the live site).
- LinkedIn slug used: `mubaidjavaid00` (the slug Ubaid provided). The old live
  site linked a different slug (`m-ubaid-javaid-260735407`) — confirm which is
  real and update `lib/seo.ts`, Header/Footer/Contact links if needed.
- No portrait photo is used anywhere, by design.
