import type { Metadata } from "next";
import { AdSlot } from "@/components/ads/AdSlot";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PlayLibrary } from "@/components/play/PlayLibrary";
import { JsonLd } from "@/components/seo/JsonLd";
import { BROWSER_GAMES } from "@/lib/browser-games";
import { getSiteSettings } from "@/lib/content";
import { collectionLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { socialPlatform } from "@/lib/social";
import { PLAY_PATH } from "@/lib/urls";

export const metadata: Metadata = buildMetadata({
  title: "Free Browser Games to Play Online, No Download",
  description: `${BROWSER_GAMES.length} free games that run in your browser, including Krunker, Minecraft Classic and Vampire Survivors. Every link opens the game on its maker's own site.`,
  path: PLAY_PATH,
});

export default async function PlayPage() {
  const settings = await getSiteSettings();
  const xUrl = settings.social.find((s) => socialPlatform(s.url) === "x")?.url;

  return (
    <>
      <div className="container-site pt-5 pb-[var(--section-gap)]">
        <Breadcrumbs items={[{ name: "Browser games", path: PLAY_PATH }]} />
        <h1 className="mt-6 font-display text-[length:var(--text-display)] leading-[1.02] font-bold">Free browser games</h1>
        <p className="mt-3 max-w-[60ch] text-xl leading-snug text-ink-2">No download and no install. Pick a game and it opens on its maker&rsquo;s own site. Most play best on a computer with a keyboard.</p>
        <PlayLibrary games={BROWSER_GAMES} xUrl={xUrl} />
        <p className="mt-10 text-sm text-muted">GameLucia does not host these games. Names and artwork belong to their makers, who may show their own ads or ask you to sign in.</p>
      </div>
      <AdSlot slot="footer" className="container-site" />
      <JsonLd data={collectionLd("Free browser games", PLAY_PATH, BROWSER_GAMES.map((g) => ({ name: g.title, path: `${PLAY_PATH}#${g.slug}` })))} />
    </>
  );
}
