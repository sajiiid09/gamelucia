# Short links (l.gamelucia.com)

Branded links for social posts. `l.gamelucia.com` is a redirect-only host. It serves no pages, ads, analytics or consent scripts.

## Contract

| Request | Response |
| --- | --- |
| `/{id}` | `302` to the article's canonical URL |
| `/{id}/x` · `/fb` · `/yt` · `/ig` | `302` with `utm_source=x`/`facebook`/`youtube`/`instagram`, `utm_medium=social`, `utm_campaign={article slug}` |
| `/` | `302` to `https://gamelucia.com/` |
| `/robots.txt` | `Allow: /` (Twitterbot obeys robots.txt; blocking it breaks X cards) |
| Anything else, unknown id, draft, future-dated or deleted article | `404`, plain text |

- **Ids** are 7 characters from `23456789abcdefghjkmnpqrstuvwxyz`. There is no 0/o or 1/l/i, so ids are easy to read aloud and retype.
- **Query strings** pass through. A parameter already on the short link (`fbclid`, `gclid`, a custom `utm_campaign`) wins over the defaults.
- **302, not 301.** Browsers don't pin the redirect, so a link follows its article if the slug or category changes later.
- **Headers.** Every response carries `X-Robots-Tag: noindex`. Redirects are cached at the CDN for 5 minutes (`s-maxage=300`, `stale-while-revalidate`).
- **Social previews.** Crawlers (Facebook, X, LinkedIn, Discord) follow the 302 and read Open Graph tags from the article. The article's canonical and `og:url` stay on gamelucia.com.

## How it works

- **`proxy.ts`** runs only when the `Host` header is `l.gamelucia.com` (or `l.localhost:<port>` locally), so gamelucia.com never invokes it. It rewrites every path to `/api/s/...`.
- **`app/api/s/[[...parts]]/route.ts`** validates the id and platform before any lookup, then resolves the id.
  - The lookup is `getShortLinkTarget` in `lib/content`, a `use cache` query refreshed by the existing Sanity webhook.
  - The handler builds the destination with `buildDestination` and returns a bare `Response`.
  - Route handlers render no layout, so GA4, AdSense and Consent Mode never load here.
  - Direct requests to `gamelucia.com/api/s/...` return 404.
- **`lib/short-links.ts`** holds the shared rules: id format, platforms and the open-redirect guard.
  - The destination must be `/games/{game}/{category}/{slug}` on `NEXT_PUBLIC_SITE_URL`.
  - It can't be the short host, which prevents loops.
  - It can't contain `..` segments.
- **Storage.** Each article has a `shortId` field in Sanity (SEO tab). The redirect resolves the id to the article's *current* URL. Nothing is added to the sitemap, robots, feed or article HTML.

## Studio

- **New articles** get an id automatically. Open **SEO → Short link** to see the plain link plus X, Facebook, YouTube and Instagram links, each with a **Copy** button.
- **Before the first publish**, **Regenerate** is available.
- **After publishing**, the id is locked. Changing it would break links already shared.
- **Validation** blocks publishing without an id, with a malformed id, or with an id another article uses.

## Scripts

Run these with a logged-in Sanity CLI (`npx sanity login`).

```bash
# Give ids to published articles that have none. Never changes an existing id.
npx sanity exec scripts/short-links-backfill.ts --with-user-token -- --dry-run
npx sanity exec scripts/short-links-backfill.ts --with-user-token

# Export every mapping to short-links.json and short-links.csv (git-ignored)
npx sanity exec scripts/short-links-export.ts --with-user-token -- --out=. --site=https://gamelucia.com
```

The local seed script keeps existing ids when it re-writes articles.

## DNS and Vercel

`l.gamelucia.com` must point at the same Vercel project as gamelucia.com, on the **Production** environment. It is already connected.

1. **Vercel → Project → Settings → Domains:** add `l.gamelucia.com`. Don't set it to redirect to another domain, because the app handles that itself.
2. **DNS:** add a `CNAME` record from `l` to `cname.vercel-dns.com`. If the zone uses Vercel nameservers, this record is created for you. Vercel issues the TLS certificate automatically.
3. **Environment:** keep `NEXT_PUBLIC_SITE_URL=https://gamelucia.com` in Production. Redirect targets are built from it.
4. **Webhook:** the existing Sanity webhook (`/api/revalidate`) also refreshes short-link lookups. A new or edited article resolves within seconds of publishing.

## Testing

```bash
npm test                       # id format, open-redirect and loop guards, UTM merging, proxy matcher
npm run build && npx next start -p 3123
curl -sI -H "Host: l.localhost:3123" http://127.0.0.1:3123/<id>/x    # 302 with UTMs
curl -sI -H "Host: l.localhost:3123" http://127.0.0.1:3123/zzzzzzz   # 404
```

In production:
- Check previews with the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and the X composer.
- Open a link from the X, Facebook and Instagram in-app browsers on a phone.
- Confirm in GA4 **Realtime → Traffic source** that the visit shows the right source and medium.

## Ownership transfer

Hand over all of the following:

1. **Domain:** the registrar account for `gamelucia.com`, or at least control of the `l` DNS record.
2. **Hosting:** the Vercel project, or remove `l.gamelucia.com` from it once the new host serves the same contract.
3. **Data:** the Sanity project, or a `sanity dataset export` plus a fresh `short-links.csv` from the export script. The CSV alone is enough to rebuild the redirects anywhere: each row has the id, the article, its destination and every platform URL.
4. **Rules the new owner must keep:**
   - Never reuse or change an id once it is published.
   - Keep the contract above, including the paths, the 302 and the UTM values, or links already posted on social media will break or lose attribution.
