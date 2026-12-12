import Script from "next/script";
import { CONSENT_DEFAULTS_SCRIPT } from "@/lib/consent";
import { ads } from "@/lib/env";

/**
 * Google Consent Mode v2 defaults: granted everywhere except the EEA, UK and Switzerland,
 * where storage stays denied until the reader answers the banner (components/consent).
 */
export function ConsentDefaults() {
  // Rendered only from the root layout (app/layout.tsx), where beforeInteractive is supported in the App Router.
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script id="consent-defaults" strategy="beforeInteractive">
      {CONSENT_DEFAULTS_SCRIPT}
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
