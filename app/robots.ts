import type { MetadataRoute } from "next";
import { isIndexable } from "@/lib/env";
import { absoluteUrl } from "@/lib/urls";

const PRIVATE = ["/studio", "/api/", "/search"];

/** Search and AI-search crawlers are welcome on production; previews are closed. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/", disallow: PRIVATE },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
