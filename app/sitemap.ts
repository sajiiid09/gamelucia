import type { MetadataRoute } from "next";
import { getSitemapEntries } from "@/lib/content";
import { STATIC_PAGE_SLUGS } from "@/lib/content/default-pages";
import { isIndexable } from "@/lib/env";
import { absoluteUrl, PLAY_PATH } from "@/lib/urls";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isIndexable) return [];
  const entries = await getSitemapEntries();
  const seen = new Set<string>();
  const all = [{ path: "/" }, { path: "/games" }, { path: PLAY_PATH }, ...STATIC_PAGE_SLUGS.map((s) => ({ path: `/${s}` })), ...entries];
  return all
    .filter((e) => !seen.has(e.path) && seen.add(e.path))
    .map((e) => ({
      url: absoluteUrl(e.path),
      ...("lastModified" in e && e.lastModified ? { lastModified: e.lastModified } : {}),
      // Image sitemap: lets Google Images index every article image and send clicks to its article.
      ...("images" in e && e.images?.length ? { images: e.images } : {}),
    }));
}
