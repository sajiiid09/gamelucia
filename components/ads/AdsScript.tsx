import Script from "next/script";
import { ads } from "@/lib/env";

/**
 * Google Consent Mode v2 defaults to "denied" for ad and analytics storage.
 * A CMP (Google-certified, required for EEA/UK traffic) should call
 * gtag('consent', 'update', …) after the reader chooses. Wire it in here.
 */
export function ConsentDefaults() {
  // Rendered only from the root layout (app/layout.tsx), where beforeInteractive is supported in the App Router.
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script id="consent-defaults" strategy="beforeInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});`}
    </Script>
  );
}

export function AdsScript() {
  if (!ads.enabled || !ads.client) return null;
  return (
    <Script
      id="adsense"
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.client)}`}
    />
  );
}
