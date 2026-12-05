/**
 * Central environment access. Every flag the site reads lives here so the
 * fallback behaviour (no Sanity project yet, fixtures, indexing) is decided in one place.
 */
export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const sanityApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-12-01";

export const isSanityConfigured = /^[a-z0-9-]+$/.test(sanityProjectId);

/**
 * Sample content only renders when no Sanity project is configured, and only in
 * development or when a preview deployment opts in with GAMELUCIA_FIXTURES=1.
 */
export const useFixtures =
  !isSanityConfigured &&
  (process.env.NODE_ENV !== "production" || process.env.GAMELUCIA_FIXTURES === "1");

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Search engines only index production deployments with real content. */
export const isIndexable =
  !useFixtures &&
  (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production");

export const analytics = {
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION ?? "",
  bingVerification: process.env.BING_SITE_VERIFICATION ?? "",
};

export const ads = {
  enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",
  /** ads.txt publisher id, e.g. pub-0000000000000000 */
  publisherId: process.env.ADSENSE_PUBLISHER_ID ?? "",
};

export const revalidateSecret = process.env.SANITY_REVALIDATE_SECRET ?? "";
