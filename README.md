# Citation Compass — MVP (SPEC v1.0)

Minimal, Vercel‑friendly Next.js App Router + TypeScript project for **APA × YouTube Citation**.

## Tech
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Static‑first (no DB/SSR required for MVP)

## Run locally
```bash
npm i
npm run dev
# open http://localhost:3000
```

## Build
```bash
npm run build
```

## Deploy (Vercel)
1. Create a new GitHub repo and push this folder.
2. Import the repo in Vercel → one‑click deploy.
3. Bind domain: **www.citationcompass.com** (root `citationcompass.com` 301 → www).
4. Ensure `public/ads.txt`, `public/sitemap.xml`, `public/robots.txt` return 200.

## Structure
```
/app
  /(home)/page.tsx
  /apa/youtube/page.tsx
  /apa/youtube-no-author/page.tsx
  /apa/youtube-no-date/page.tsx
  /apa/youtube-channel/page.tsx
  /(legal)/about/page.tsx
  /(legal)/privacy/page.tsx
  /(legal)/terms/page.tsx
  /(legal)/contact/page.tsx
/components
  AnswerCard.tsx  FAQSection.tsx  JsonLd.tsx  AdSlot.tsx  Breadcrumbs.tsx
/lib
  jsonld.ts
/public
  robots.txt  sitemap.xml  ads.txt  favicon.ico
```

## SEO / GEO
- Metadata with title template and canonical.
- JSON‑LD: `Organization`, `WebSite`, `SoftwareApplication`, `HowTo`, `FAQPage`.
- Pillar/Cluster linking, breadcrumbs, “Related” badges.

## AdSense & Compliance
- `public/ads.txt` placeholder (replace your pub ID after approval).
- Legal pages present in footer.
- Cookie notice to be added only when you enable ads/analytics.

## Acceptance checks
- `npm run build` passes on Node 18+.
- Pages load: `/`, `/apa/youtube`, 3 cluster pages, `/about`, `/privacy`, `/terms`, `/contact`.
- `robots.txt`, `sitemap.xml`, `ads.txt` return 200.
- Rich results (HowTo/FAQPage/SoftwareApplication) validate with Google’s test tools.
- Lighthouse (Desktop) ≥ 90 for Performance/SEO/Accessibility.
- Root domain -> 301 to `https://www.citationcompass.com` (handled via `redirects()` or at DNS/CDN level).

## Notes
- No heavy content pipelines (e.g., Contentlayer) in MVP.
- Replace placeholder content and texts as needed.
- The APA formatting here is a pragmatic starting point; adjust to your style guide.
