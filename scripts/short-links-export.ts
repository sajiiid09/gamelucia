/**
 * Exports every short-link mapping to short-links.json and short-links.csv for
 * backup or an ownership transfer. Read-only.
 *
 *   npx sanity exec scripts/short-links-export.ts --with-user-token
 *   npx sanity exec scripts/short-links-export.ts --with-user-token -- --out=/path/to/dir --site=https://gamelucia.com
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { buildDestination, PLATFORMS, type Platform, shortUrls } from "../lib/short-links";

const OUT = process.argv.find((a) => a.startsWith("--out="))?.slice(6) ?? process.cwd();
const SITE = (process.argv.find((a) => a.startsWith("--site="))?.slice(7) ?? "https://gamelucia.com").replace(/\/$/, "");
const client = getCliClient({ apiVersion: "2025-02-19" });

type Row = { articleId: string; shortId: string; slug: string; path: string; published: boolean };

async function main() {
  const rows = await client.fetch<Row[]>(
    `*[_type == "article" && defined(shortId) && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(publishedAt desc){
      "articleId": _id, shortId, "slug": slug.current,
      "path": "/games/" + game->slug.current + "/" + category->slug.current + "/" + slug.current,
      "published": publishedAt <= now()
    }`,
  );
  const records = rows.map((r) => ({
    ...r,
    destination: buildDestination(r.path, r.slug, null, undefined, SITE)?.toString() ?? "",
    links: Object.fromEntries(shortUrls(r.shortId).map((l) => [l.key, l.url])),
  }));

  const json = { exportedAt: new Date().toISOString(), site: SITE, contract: "/{shortId}[/{x|fb|yt|ig|tt}] → 302 to destination with utm_source/utm_medium=social/utm_campaign=slug", platforms: PLATFORMS, links: records };
  writeFileSync(path.join(OUT, "short-links.json"), JSON.stringify(json, null, 2));

  const cols = ["shortId", "articleId", "slug", "published", "destination", "link", ...(Object.keys(PLATFORMS) as Platform[])];
  const esc = (v: unknown) => `"${String(v).replaceAll('"', '""')}"`;
  const csv = [cols.join(","), ...records.map((r) => cols.map((c) => esc(c in r ? r[c as keyof typeof r] : r.links[c])).join(","))].join("\n");
  writeFileSync(path.join(OUT, "short-links.csv"), csv + "\n");

  console.log(`Exported ${records.length} short links to ${OUT}/short-links.{json,csv}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
