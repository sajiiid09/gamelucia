import { ads } from "@/lib/env";
import { getSiteSettings } from "@/lib/content";
import { AD_SLOTS, adsDebug, type AdSlotName } from "./config";
import { AdUnit } from "./AdUnit";

/**
 * Renders nothing unless ads are enabled (NEXT_PUBLIC_ADS_ENABLED=true and an
 * AdSense client id) or ADS_DEBUG is on. Never renders mock creatives.
 */
export async function AdSlot({ slot, surface = "paper", className = "" }: { slot: AdSlotName; surface?: "paper" | "night"; className?: string }) {
  const live = ads.enabled && Boolean(ads.client);
  if (!live && !adsDebug) return null;
  const settings = await getSiteSettings();
  if (settings.ads.disabledSlots.includes(slot)) return null;

  const cfg = AD_SLOTS[slot];
  const desktopOnly = cfg.desktopOnly;
  return (
    <aside
      aria-label={cfg.label}
      data-ad-slot-name={slot}
      data-debug={adsDebug ? "" : undefined}
      data-surface={surface === "night" ? "night" : undefined}
      className={`ad-slot ${desktopOnly ? "hidden lg:block" : ""} ${className}`}
      style={{ ["--ad-min" as string]: cfg.minHeight, ["--ad-min-lg" as string]: cfg.minHeightDesktop }}
    >
      <p className="mb-1 text-center text-xs text-muted">{cfg.label}</p>
      <div className="ad-box">
        {live && cfg.unit ? <AdUnit client={ads.client} unit={cfg.unit} /> : <span className="sr-only">Reserved ad space ({slot})</span>}
      </div>
    </aside>
  );
}
