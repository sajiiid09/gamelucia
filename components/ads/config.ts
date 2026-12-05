export type AdSlotName = "header" | "in-article-1" | "in-article-2" | "in-article-3" | "in-feed" | "sidebar-top" | "sidebar-sticky" | "footer";

/**
 * Space reserved per slot (CSS lengths). Reserving the box before an ad loads is
 * what keeps CLS near zero. Sizes follow the IAB units the reference portals use:
 * leaderboard 728x90 / mobile 320x100, medium rectangle 300x250, half page 300x600.
 * `unit` is the AdSense ad-slot id; fill in from the AdSense dashboard.
 */
const IN_ARTICLE = process.env.NEXT_PUBLIC_AD_UNIT_IN_ARTICLE ?? "";
const SIDEBAR = process.env.NEXT_PUBLIC_AD_UNIT_SIDEBAR ?? "";

export const AD_SLOTS: Record<AdSlotName, { minHeight: string; minHeightDesktop: string; unit: string; label: string; desktopOnly?: boolean }> = {
  header: { minHeight: "100px", minHeightDesktop: "90px", unit: process.env.NEXT_PUBLIC_AD_UNIT_HEADER ?? "", label: "Advertisement" },
  "in-article-1": { minHeight: "280px", minHeightDesktop: "280px", unit: IN_ARTICLE, label: "Advertisement" },
  "in-article-2": { minHeight: "280px", minHeightDesktop: "280px", unit: IN_ARTICLE, label: "Advertisement" },
  "in-article-3": { minHeight: "280px", minHeightDesktop: "280px", unit: IN_ARTICLE, label: "Advertisement" },
  "in-feed": { minHeight: "280px", minHeightDesktop: "250px", unit: IN_ARTICLE, label: "Advertisement" },
  "sidebar-top": { minHeight: "0px", minHeightDesktop: "250px", unit: SIDEBAR, label: "Advertisement", desktopOnly: true },
  "sidebar-sticky": { minHeight: "0px", minHeightDesktop: "600px", unit: SIDEBAR, label: "Advertisement", desktopOnly: true },
  footer: { minHeight: "250px", minHeightDesktop: "90px", unit: process.env.NEXT_PUBLIC_AD_UNIT_FOOTER ?? "", label: "Advertisement" },
};

export const adsDebug = process.env.NEXT_PUBLIC_ADS_DEBUG === "true";
