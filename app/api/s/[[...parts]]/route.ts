import type { NextRequest } from "next/server";
import { getShortLinkTarget } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { buildDestination, isPlatform, isShortHost, isShortId } from "@/lib/short-links";

/**
 * Short-link redirects for l.gamelucia.com. proxy.ts rewrites every path on that
 * host here. Responses are bare HTTP: a 302 or a plain-text 404, never HTML.
 */

const BASE_HEADERS = { "X-Robots-Tag": "noindex", "Referrer-Policy": "strict-origin-when-cross-origin" };

const notFound = () =>
  new Response("Not found\n", {
    status: 404,
    headers: { ...BASE_HEADERS, "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=60" },
  });

// Twitterbot obeys robots.txt; blocking it would break X card previews.
const robots = () =>
  new Response("User-agent: *\nAllow: /\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });

export async function GET(request: NextRequest, ctx: RouteContext<"/api/s/[[...parts]]">) {
  // Direct hits on gamelucia.com/api/s/... are not short links.
  if (!isShortHost(request.headers.get("host"))) return notFound();

  const parts = (await ctx.params).parts ?? [];
  if (parts.length === 0) return redirect(home());
  if (parts.length === 1 && parts[0] === "robots.txt") return robots();
  if (parts.length > 2) return notFound();

  const [id, platform = null] = parts;
  if (!isShortId(id) || (platform !== null && !isPlatform(platform))) return notFound();

  const target = await getShortLinkTarget(id);
  if (!target) return notFound();

  const destination = buildDestination(target.path, target.slug, platform, request.nextUrl.searchParams);
  if (!destination) return notFound();

  return redirect(destination.toString());
}

/** The subdomain root goes to the homepage, never to anything on the short host. */
function home(): string {
  const url = new URL("/", siteUrl);
  return isShortHost(url.host) ? "https://gamelucia.com/" : url.toString();
}

function redirect(location: string) {
  return new Response(null, {
    status: 302,
    headers: {
      ...BASE_HEADERS,
      Location: location,
      "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}

export const HEAD = GET;
