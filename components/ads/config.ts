export type AdSlotName = "header" | "in-article-1" | "in-article-2" | "sidebar-sticky" | "footer";

/**
 * Space reserved per slot (CSS lengths). Reserving the box before an ad loads is
 * what keeps CLS near zero. Tune once real AdSense units are created.
 * `unit` is the AdSense ad-slot id; fill in from the AdSense dashboard.
 */
export const AD_SLOTS: Record<AdSlotName, { minHeight: string; minHeightDesktop: string; unit: string; label: string }> = {
  header: { minHeight: "100px", minHeightDesktop: "90px", unit: process.env.NEXT_PUBLIC_AD_UNIT_HEADER ?? "", label: "Advertisement" },
  "in-article-1": { minHeight: "280px", minHeightDesktop: "280px", unit: process.env.NEXT_PUBLIC_AD_UNIT_IN_ARTICLE ?? "", label: "Advertisement" },
  "in-article-2": { minHeight: "280px", minHeightDesktop: "280px", unit: process.env.NEXT_PUBLIC_AD_UNIT_IN_ARTICLE ?? "", label: "Advertisement" },
  "sidebar-sticky": { minHeight: "0px", minHeightDesktop: "600px", unit: process.env.NEXT_PUBLIC_AD_UNIT_SIDEBAR ?? "", label: "Advertisement" },
  footer: { minHeight: "250px", minHeightDesktop: "90px", unit: process.env.NEXT_PUBLIC_AD_UNIT_FOOTER ?? "", label: "Advertisement" },
};

export const adsDebug = process.env.NEXT_PUBLIC_ADS_DEBUG === "true";
