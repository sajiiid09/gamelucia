/**
 * Branded short links on l.gamelucia.com. Pure helpers shared by the redirect
 * route, Sanity Studio and the scripts, so they must not import server-only code.
 *
 * Contract: https://l.gamelucia.com/{id}[/{platform}] → 302 to the article's
 * canonical URL, with UTM tags for the platform. The id never changes once the
 * article is published.
 */
import { siteUrl } from "./env";

export const SHORT_HOST = "l.gamelucia.com";
export const SHORT_ORIGIN = `https://${SHORT_HOST}`;

/** No 0/o, 1/l/i: easy to read aloud and retype. */
export const SHORT_ID_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
export const SHORT_ID_LENGTH = 7;
export const SHORT_ID_RE = /^[2-9a-hjkmnp-z]{7}$/;

export const PLATFORMS = {
  x: { label: "X", source: "x" },
  fb: { label: "Facebook", source: "facebook" },
  yt: { label: "YouTube", source: "youtube" },
  ig: { label: "Instagram", source: "instagram" },
  tt: { label: "TikTok", source: "tiktok" },
} as const;
export type Platform = keyof typeof PLATFORMS;

export const isPlatform = (v: string): v is Platform => Object.hasOwn(PLATFORMS, v);
export const isShortId = (v: string) => SHORT_ID_RE.test(v);

/** Hosts that serve short links: production and `l.localhost:<port>` for local testing. */
export const isShortHost = (host: string | null | undefined) =>
  !!host && /^l\.(?:gamelucia\.com|localhost)(?::\d+)?$/i.test(host);

export function generateShortId(): string {
  const n = SHORT_ID_ALPHABET.length;
  // Rejection sampling keeps every character equally likely.
  const limit = 256 - (256 % n);
  let id = "";
  while (id.length < SHORT_ID_LENGTH) {
    const bytes = crypto.getRandomValues(new Uint8Array(SHORT_ID_LENGTH * 2));
    for (const b of bytes) {
      if (b < limit && id.length < SHORT_ID_LENGTH) id += SHORT_ID_ALPHABET[b % n];
    }
  }
  return id;
}

/** Article paths only: /games/{game}/{category}/{slug}. Segments can't start with "." (no ".." traversal). */
const SEGMENT = "[A-Za-z0-9_~-][A-Za-z0-9._~-]*";
const ARTICLE_PATH_RE = new RegExp(`^/games/${SEGMENT}/${SEGMENT}/${SEGMENT}$`);

/**
 * Builds the redirect target, or null when it would be unsafe (open redirect,
 * loop, malformed path). Incoming query params win over the platform defaults,
 * so fbclid, gclid and pre-set utm_* tags survive.
 */
export function buildDestination(
  path: string,
  slug: string,
  platform: Platform | null,
  incoming: URLSearchParams = new URLSearchParams(),
  base: string = siteUrl,
): URL | null {
  if (!ARTICLE_PATH_RE.test(path)) return null;
  let origin: URL;
  try {
    origin = new URL(base);
  } catch {
    return null;
  }
  const url = new URL(path, origin);
  if (url.origin !== origin.origin || url.pathname !== path || isShortHost(url.host)) return null;

  if (platform) {
    url.searchParams.set("utm_source", PLATFORMS[platform].source);
    url.searchParams.set("utm_medium", "social");
    url.searchParams.set("utm_campaign", slug);
  }
  for (const [k, v] of incoming) url.searchParams.set(k, v);
  return url;
}

/** Every shareable link for one id: the plain link first, then one per platform. */
export function shortUrls(id: string, origin = SHORT_ORIGIN) {
  return [
    { key: "link", label: "Plain link", url: `${origin}/${id}` },
    ...(Object.keys(PLATFORMS) as Platform[]).map((p) => ({ key: p, label: PLATFORMS[p].label, url: `${origin}/${id}/${p}` })),
  ];
}
