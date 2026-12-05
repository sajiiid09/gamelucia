import type { Metadata, Viewport } from "next";
import { Antonio, Hanken_Grotesk, Newsreader } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AdsScript, ConsentDefaults } from "@/components/ads/AdsScript";
import { ads, analytics, isIndexable, siteUrl } from "@/lib/env";
import "./globals.css";

const antonio = Antonio({ subsets: ["latin"], variable: "--font-antonio", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "GameLucia: game guides, tested and dated", template: "%s | GameLucia" },
  description: "Walkthroughs, mission help and maps for the games people are playing now, starting with Grand Theft Auto VI.",
  applicationName: "GameLucia",
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  verification: {
    ...(analytics.googleVerification ? { google: analytics.googleVerification } : {}),
    ...(analytics.bingVerification ? { other: { "msvalidate.01": analytics.bingVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1424",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const tracking = Boolean(analytics.gaId) || (ads.enabled && Boolean(ads.client));
  return (
    <html lang="en" className={`${antonio.variable} ${newsreader.variable} ${hanken.variable}`}>
      <body className="flex min-h-svh flex-col">
        {tracking ? <ConsentDefaults /> : null}
        {children}
        <AdsScript />
        {analytics.gaId ? <GoogleAnalytics gaId={analytics.gaId} /> : null}
      </body>
    </html>
  );
}
