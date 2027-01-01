# SEO + Backlinking — mubaidjavaid.vercel.app

Domain: **https://mubaidjavaid.vercel.app** (keep this exact domain; all
canonicals, sitemap and structured data already point to it).

## On-page SEO — already done in this project
- [x] Per-route `<title>` + meta description (unique per page, case study, note)
- [x] Canonical URL on every route (`alternates.canonical`)
- [x] Open Graph + Twitter cards with image, site name, locale
- [x] JSON-LD: Person + WebSite (site-wide, with `sameAs` profiles + email),
      CreativeWork + BreadcrumbList (case studies), Article + BreadcrumbList
      (notes), ItemList of all 57 projects (Work page)
- [x] `app/sitemap.ts` — all pages + 6 case studies + 3 notes
- [x] `app/robots.ts` — allow all, sitemap + host declared
- [x] Web app manifest + icon, theme color, viewport
- [x] Semantic HTML: one `<h1>` per page, heading hierarchy, landmarks,
      descriptive anchor text ("Read the QuikPOS case study", not "click here")
- [x] Alt text on every real screen; width/height set (no layout shift);
      lazy loading below the fold; WebP images in `public/images/`
- [x] Internal linking: Home → Work/case studies/Services/Contact;
      case studies → next project + Services + Contact; notes → related case
      study + next note; footer sitemap links every page
- [x] Manrope via `next/font` (self-hosted, swap), static/SSG routes,
      compression on, `poweredByHeader` off — fast Core Web Vitals base
- [x] Keywords/authors metadata; `lang`/`dir` update with language selector

## After deploying — do these once
1. Google Search Console: add property `mubaidjavaid.vercel.app`, submit
   `https://mubaidjavaid.vercel.app/sitemap.xml`, request indexing for `/`,
   `/work`, and each case study.
2. Bing Webmaster Tools: same sitemap submission.
3. Check rich results: search.google.com/test/rich-results for `/` and one
   case study (Person / Breadcrumb should validate).
4. PageSpeed Insights on `/` and `/work`; keep images lazy as shipped.

## Internal linking map (keep when editing)
- Home → 3 featured case studies, Work archive, Services, About, Contact
- Work → 6 case studies + 53 live sites (external, `rel="noopener"`)
- Case study → next case study, Services, Contact
- Services → proof case studies, Contact brief builder
- Notes → related case study, next note, 57-article index (external blog)
- Footer → every page (sitemap) — never remove

## Backlink plan (honest, no spam)
Use the exact URL `https://mubaidjavaid.vercel.app/` everywhere, with
consistent name/title: "M Ubaid Javaid — Full-Stack Software Engineer".

### 1. Profiles you already own (highest value, do first)
- LinkedIn (linkedin.com/in/mubaidjavaid00): website field + Featured section
  linking `/`, `/work`, and the QuikPOS + HSMS case studies. Confirm the slug
  (old site linked `m-ubaid-javaid-260735407`).
- GitHub (github.com/MUbaidJavaid): profile website field + pinned repos'
  README linking the matching case study.
- Facebook (facebook.com/mubaidjavaid0): About → website link.
- Email signature + CV PDF: link the domain (already on the CV page).

### 2. Developer directories & communities (one profile each, complete it)
- Wellfound, Contra, Toptal/Arc.dev style talent profiles, Product Hunt
  (maker profile), Indie Hackers, Dev.to, Hashnode, Medium.
- On each: same photo-less brand, same headline, link `/` + one case study.
- Answer questions on Stack Overflow / relevant subreddits / Discord servers
  only where a case-study link genuinely answers the question.

### 3. Content syndication (you already have 57 articles)
- Republish notes/articles on Dev.to, Hashnode and Medium with
  `canonical_url` pointing back to mubaidjavaid.vercel.app — this earns
  referral traffic without duplicate-content risk.
- Each syndicated post: 1–2 contextual links (related case study + Contact).
- Pitch 2–3 guest posts per quarter to SaaS/healthcare/fintech engineering
  blogs, linking one relevant case study with descriptive anchor text.

### 4. Project & client sites
- Ask Evolvo-Technologies and live client sites you shipped to credit
  "Built by M Ubaid Javaid" linking `/work` where appropriate and permitted.
- Your own live products (QuikPOS, Naaz Wears) footer/about: link the
  matching case study.

### 5. Anchor text guidance
- Vary anchors naturally: "M Ubaid Javaid", "full-stack Next.js developer",
  "QuikPOS case study", "multi-tenant SaaS portfolio". Never buy links,
  never use link farms/PBNs, never spam comments — one penalty costs more
  than a year of slow, real links.

### 6. Monthly routine (30 minutes)
- Search Console: check queries, fix pages with impressions but low CTR
  (title/description), submit new notes/articles.
- Publish 1 note/article, syndicate it, share on LinkedIn with the case
  study it relates to.
- Check for broken external links on `/work` (53 live sites change over time).
