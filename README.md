# GameLucia

SEO-first game guide publication. Starts with Grand Theft Auto VI; built to add more games, films and shows.

- Next.js 16 (App Router, Cache Components, TypeScript strict), Tailwind CSS v4
- Sanity CMS with the Studio embedded at `/studio`
- Static pages with tag-based revalidation from a Sanity webhook
- Vercel-ready

Design system: [DESIGN.md](DESIGN.md). Research that shaped the content plan: [docs/research](docs/research).

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

With no Sanity project configured, `npm run dev` serves the **launch articles from the repo** (`lib/content/seed`), with a pink banner and `noindex`. To preview them while `.env.local` points at Sanity, run `NEXT_PUBLIC_SANITY_PROJECT_ID= npm run dev`.

Light and dark mode: follows the OS until the reader uses the header toggle (stored in `localStorage.theme`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (fixtures when no CMS) |
| `npm run build` / `npm start` | Production build / server |
| `npm run typecheck` | Route types + `tsc` |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |
| `npm run sanity:typegen` | Optional: generate Sanity types from the schema |
| `npx sanity exec scripts/seed-sanity.ts --with-user-token` | Publish the launch content (game, categories, author, 7 articles, images) to Sanity. Add `-- --dry-run` to preview. Needs `npx sanity login` once. |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Canonical origin, e.g. `https://gamelucia.com`. Used for canonicals, sitemap, JSON-LD. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes (prod) | Sanity project id. |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | Usually `production`. |
| `NEXT_PUBLIC_SANITY_API_VERSION` | no | Defaults to `2026-12-01`. |
| `SANITY_API_READ_TOKEN` | no | Only if the dataset is private. Server-only. |
| `SANITY_REVALIDATE_SECRET` | yes (prod) | Shared secret for the webhook. |
| `GAMELUCIA_FIXTURES` | no | `1` shows sample content on a preview deploy with no CMS. Forces noindex and `Disallow: /`. |
| `NEXT_PUBLIC_GA_ID` | no | GA4 measurement id. Loads only when set. |
| `GOOGLE_SITE_VERIFICATION` | no | Search Console meta tag value. |
| `BING_SITE_VERIFICATION` | no | Bing Webmaster `msvalidate.01` value. |
| `NEXT_PUBLIC_ADS_ENABLED` | no | `true` turns ads on. Default off. |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | with ads | `ca-pub-…` |
| `NEXT_PUBLIC_AD_UNIT_HEADER`, `_IN_ARTICLE`, `_SIDEBAR`, `_FOOTER` | with ads | AdSense ad-slot ids. `_IN_ARTICLE` also serves `in-feed`; `_SIDEBAR` serves `sidebar-top` and `sidebar-sticky`. |
| `ADSENSE_PUBLISHER_ID` | with ads | `pub-…`, serves `/ads.txt`. |
| `NEXT_PUBLIC_ADS_DEBUG` | no | `true` shows the reserved ad boxes (outlined, empty) for layout checks. |

Indexing: pages are indexable only on production (`VERCEL_ENV=production`, or `NODE_ENV=production` off Vercel) with fixtures off.

## Sanity setup

1. Create a project: `npx sanity@latest init --env .env.local` (choose "no" to creating new files if asked; schemas already live in `sanity/`), or create one at sanity.io/manage and paste the id into `.env.local`.
2. In sanity.io/manage → API → CORS origins, add `http://localhost:3000` and your production URL **with credentials**.
3. Open `/studio`. Create in this order:
   1. **Site settings** (name, description, contact emails, default social image).
   2. **Author** (real name, role, short bio, profiles).
   3. **Game / topic** (`GTA VI`, slug `gta-6`), then its **Categories** (`missions`, `walkthroughs`, `vehicles`, `guides`, `secrets`…). Back on the game, set the category order.
   4. **Articles**. Fill the evidence tab: platform, game version, test date, sources, and a changelog entry for every meaningful update.
   5. Optional **Map**, **Marker categories**, **Markers**. Only markers with *verified* ticked are published.
4. **Pages**: About, Contact, Privacy and Terms ship with built-in copy (`lib/content/default-pages.ts`). Create a `page` document with the same slug to replace one. Have the privacy policy and terms reviewed before launch.

Content model notes: URLs are `/games/<game>/<category>/<article>`. The category slug `map` is reserved. `updatedAt` should change only when guidance changes; it drives "Updated" labels, `dateModified` and the sitemap.

### Revalidation webhook

sanity.io/manage → API → Webhooks → Create:
- URL `https://<your-domain>/api/revalidate`, dataset `production`
- Trigger on create, update, delete. Filter: leave empty (all documents)
- Projection: `{_type, slug}`
- HTTP method POST, API version `v2025-02-19` or newer
- Secret: the value of `SANITY_REVALIDATE_SECRET`

Every content query is cached with the tag `sanity` (plus its document type). A publish marks them stale; the next visit serves the cached page and regenerates it in the background. Without the webhook, pages still refresh within about an hour.

## Deploying to Vercel

1. Import the repo. Framework preset: Next.js. Node 20+.
2. Add the environment variables above for Production (and Preview if wanted; previews are always noindex).
3. Deploy, then add the domain and set `NEXT_PUBLIC_SITE_URL` to it. Redeploy.
4. Add the production URL to Sanity CORS origins and create the webhook.

### Search engines and analytics
- **Google Search Console**: verify with `GOOGLE_SITE_VERIFICATION` (or DNS), submit `https://<domain>/sitemap.xml`.
- **Bing Webmaster Tools**: verify with `BING_SITE_VERIFICATION` or import from Search Console; submit the sitemap. Bing also feeds ChatGPT search.
- **GA4**: set `NEXT_PUBLIC_GA_ID`. Consent Mode v2 defaults to *denied*; analytics only record after a consent update.
- `robots.txt` allows search and AI-search crawlers (OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Google-Extended…) and blocks `/studio`, `/api/`, `/search`.

### Ads (AdSense)
1. Apply for AdSense with real content live. Until approval, leave `NEXT_PUBLIC_ADS_ENABLED=false`.
2. After approval set `NEXT_PUBLIC_ADSENSE_CLIENT`, the unit ids and `ADSENSE_PUBLISHER_ID` (serves `/ads.txt`), then `NEXT_PUBLIC_ADS_ENABLED=true`.
3. **Consent**: EEA/UK/Swiss traffic needs a Google-certified CMP. `components/ads/AdsScript.tsx` sets Consent Mode defaults; the CMP must call `gtag('consent','update',…)`.
4. Placements (see DESIGN.md): header leaderboard, sidebar 300x250 + sticky 300x600 (desktop), up to three in-article units placed only at section breaks, an in-feed unit on the homepage, and a footer unit. Each reserves its height to avoid layout shift. Turn individual slots off in Site settings.

## Architecture

```
app/(site)/            public routes (home, games, hubs, categories, articles, map, authors, search, static pages)
app/studio/            embedded Sanity Studio (request-time, noindex)
app/api/revalidate     webhook → revalidateTag
app/sitemap.ts robots.ts feed.xml ads.txt
components/            layout, listing, article, ads, seo, ui
lib/content/           repository: the only data access for pages (Sanity → fixtures → empty)
lib/sanity/            client + GROQ queries
lib/seo/               metadata + JSON-LD builders
sanity/                schemas + studio structure
```

- Rendering: Cache Components. Content routes set `ensureStatic = "navigation"` so every guide is a complete static HTML page, and `instant = false` so unknown slugs return a real 404. When the CMS is empty, each dynamic route prerenders one placeholder param that renders the 404 (Next requires at least one).
- Structured data: Organization, WebSite + SearchAction, BreadcrumbList on every page, Article/NewsArticle, VideoObject (only with an upload date), ProfilePage, CollectionPage.
- JavaScript on the client: the YouTube click-to-load facade and the ad unit. Navigation, menus, TOC and spoilers work without JS.

### Extending
- **Interactive map**: `gameMap`, `markerCategory`, `mapMarker` (normalised 0–1 coordinates) already exist. The `/games/[game]/map` page renders markers as crawlable lists with `data-x`/`data-y`. Add a client viewer that enhances that list; no content migration needed.
- **Mission tracker / vehicle database**: add `mission` or `vehicle` document types referencing `game`, link them from articles and markers, and add routes beside `map`. Keep the checklist state in localStorage until accounts are needed.
- **New topic types**: `game.kind` supports `film` and `show`; add a `/movies` or `/tv` route group that reuses the same components.

## Launch content
`lib/content/seed/` holds the first seven articles (three vehicle guides, a secret quest, a hidden-mechanics guide, a GTA 6 vs GTA 5 comparison and a PC news explainer). Each cites its sources; claims come from those sources, and the rare-cars list keeps only cars that two or more guides place in the same spot. Images are stills from Rockstar's official trailers plus press key art (© Rockstar Games), used at the owner's discretion with credit and source links.

## Known limitations
- The launch articles are sourced from gameplay videos and published guides, not yet re-tested on our own save, so the verification ledger is empty on purpose. Fill it in the Studio after testing.
- The Studio → publish → webhook → page round-trip has not been run end to end yet; run the seed script, then confirm a page refreshes after an edit.
- The logo is a temporary wordmark/icon. The social fallback image is generic.
- Category pages list up to 60 guides; add pagination when a category grows past that.
- Search uses Sanity's text matching (`match` + `score`); it is server-rendered and noindexed. Swap in a dedicated search service if needed later.
- No contact form by design (email links from Site settings).
- No consent management platform is installed; one is required before serving personalised ads in the EEA/UK.
