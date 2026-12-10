import { type NextRequest, NextResponse } from "next/server";

/**
 * Runs only for the short-link host (see matcher), so gamelucia.com pays no
 * proxy cost. Every path on l.gamelucia.com goes to one route handler, which
 * renders no layout: no GA4, AdSense or consent scripts on the subdomain.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/api/s${request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    {
      source: "/:path*",
      has: [{ type: "header", key: "host", value: "l\\.(?:gamelucia\\.com|localhost)(?::\\d+)?" }],
    },
  ],
};
