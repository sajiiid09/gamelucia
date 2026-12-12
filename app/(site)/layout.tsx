import { AdblockNotice } from "@/components/ads/AdblockNotice";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { Footer } from "@/components/layout/Footer";
import { FixtureBanner } from "@/components/layout/FixtureBanner";
import { Masthead } from "@/components/layout/Masthead";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { ads, analytics } from "@/lib/env";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  const tracking = Boolean(analytics.gaId) || (ads.enabled && Boolean(ads.client));
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[1000] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>
      <FixtureBanner />
      <Masthead />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer cookieSettings={tracking} />
      {tracking ? <ConsentBanner /> : null}
      {/* Ad-block notice only makes sense once ads run (NEXT_PUBLIC_ADS_ENABLED=true). */}
      {ads.enabled && ads.client ? <AdblockNotice /> : null}
      <JsonLd data={[organizationLd(settings), websiteLd(settings)]} />
    </>
  );
}
