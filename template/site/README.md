# Site

Astro, static output, hosted on Cloudflare. Needs Node 22.23 or newer.

```sh
npm install
npm run dev        # http://localhost:4321 (builds tokens first)
npm run build      # static site in dist/, then runs the page checks
npm run check      # type-check
npm run preview    # serve dist/ locally
npm run shots      # screenshots at 1280 + 375 into ../review/screenshots/<date>/ (preview must be running)
npm run deploy     # build + deploy to Cloudflare with wrangler
```

## How it fits together
- **Business details** live once in `src/data/site.ts` (name, address, phone, hours, CTA, footer notices, schema type). Everything else reads them.
- **Colors, fonts, spacing** come from `../design/tokens.json` → `src/styles/tokens.css` (generated, gitignored). Only semantic tokens become CSS variables, e.g. `var(--color-action-primary)`.
- **Images** are registered in `src/data/photos.ts` and rendered with `<Photo>` (AVIF/WebP, four widths, lazy by default; `eager` for the first-view image only).
- **Pages** in `src/pages/` are built from `Hero`, `Section` (tone `base | subtle | tint`), `Faq` (adds its own FAQPage schema), and `CtaBand`, inside `layouts/Base.astro` (head tags, share preview, LocalBusiness schema, header, footer).
- **Nav** is `src/data/nav.ts`.
- **Redirects** go in `public/_redirects`; headers in `public/_headers`. Cloudflare reads both.

## Build checks (`scripts/check-pages.mjs`)
The build **fails** if a page has:
- not exactly one `<h1>`, no `<title>`, or no meta description
- an `<img>` without `alt`
- `[NEEDS PROOF`, `[NEEDS CLIENT`, `[TODO` or "Lorem ipsum" in its text
- an FAQ outside 3–10 questions, or FAQPage schema that doesn't match the visible questions
- any raw color value (`#hex`, `rgb()`, `hsl()`) in `src/` CSS or component styles

It **warns** on long titles and descriptions, placeholder images, and leftover starter details
(`Example Business`, `example.com`). Clear all warnings before launch.

## Deploying to Cloudflare
One-time setup:
1. Push the client repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Import a repository.
3. Root directory `site`, build command `npm run build`, deploy command `npx wrangler deploy`.
4. Rename the project in `wrangler.jsonc` (`name`) to the client's slug.
5. After the first deploy: Settings → Domains & Routes → add the client's domain.

Every push to `main` deploys; other branches get preview URLs to send the client.

Before launch, also:
- set `site` in `astro.config.mjs`, `url` in `src/data/site.ts`, and the sitemap line in `public/robots.txt` to the real domain
- replace `public/favicon.svg`
- connect the contact form (`src/pages/contact.astro`, `formAction`)
- check Cloudflare's bot settings aren't blocking the search and AI crawlers you want (robots.txt can't override an edge block)
