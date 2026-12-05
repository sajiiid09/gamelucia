import type { Metadata, Viewport } from "next";
import { Antonio, Hanken_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AdsScript, ConsentDefaults } from "@/components/ads/AdsScript";
import { ads, analytics, isIndexable, siteUrl } from "@/lib/env";
import "./globals.css";

const antonio = Antonio({ subsets: ["latin"], variable: "--font-antonio", weight: ["600", "700"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

/** Applies the saved theme before first paint so there is no flash. No saved choice = follow the OS. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "GameLucia: GTA 6 guides, secrets and car locations", template: "%s | GameLucia" },
  description: "Rare car locations, secret quests, hidden mechanics and comparisons for Grand Theft Auto VI, with the source behind every step.",
  applicationName: "GameLucia",
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  verification: {
    ...(analytics.googleVerification ? { google: analytics.googleVerification } : {}),
    ...(analytics.bingVerification ? { other: { "msvalidate.01": analytics.bingVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#120f22",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const tracking = Boolean(analytics.gaId) || (ads.enabled && Boolean(ads.client));
  return (
    <html lang="en" className={`${antonio.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-svh flex-col">
        {tracking ? <ConsentDefaults /> : null}
        {children}
        <AdsScript />
        {analytics.gaId ? <GoogleAnalytics gaId={analytics.gaId} /> : null}
      </body>
    </html>
  );
}
