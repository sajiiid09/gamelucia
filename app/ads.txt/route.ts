import { ads } from "@/lib/env";

/** ads.txt from ADSENSE_PUBLISHER_ID. 404 until a publisher id is configured. */
export function GET() {
  if (!ads.publisherId) return new Response("Not found", { status: 404 });
  const id = ads.publisherId.startsWith("pub-") ? ads.publisherId : `pub-${ads.publisherId}`;
  return new Response(`google.com, ${id}, DIRECT, f08c47fec0942fa0\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
