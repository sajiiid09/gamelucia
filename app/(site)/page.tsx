import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { FeedFilters, LatestRail, PopularSections, SectionHead } from "@/components/home/HomeParts";
import { ShortsRail } from "@/components/home/ShortsRail";
import { VideoCarousel } from "@/components/home/VideoCarousel";
import { SocialList } from "@/components/layout/SocialLinks";
import { PlayRow } from "@/components/play/PlayRow";
import { StoryMini, StoryOverlay, StoryRow } from "@/components/listing/StoryCard";
import { BROWSER_GAMES } from "@/lib/browser-games";
import { getArticles, getGame, getGames, getSiteSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { socialPlatform } from "@/lib/social";
import { mapHref, PLAY_PATH } from "@/lib/urls";
import { formatViews, getChannelVideos, YOUTUBE_CHANNELS } from "@/lib/youtube";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return { ...buildMetadata({ title: `${s.name}: ${s.tagline}`, description: s.description, path: "/", image: s.defaultOgImage }), title: { absolute: `${s.name}: ${s.tagline}` } };
}

/** Takes the next n articles not used yet, so no story repeats between shelves. */
function take<T>(pool: T[], n: number) {
  return pool.splice(0, n);
}

export default async function HomePage() {
  const [games, articles, settings, videos] = await Promise.all([getGames(), getArticles({ limit: 30 }), getSiteSettings(), getChannelVideos()]);
  const game = games[0] ? await getGame(games[0].slug) : null;

  if (!articles.length) {
    return (
      <section className="container-site py-24">
        <p className="font-display text-[length:var(--text-display-s)] font-bold uppercase">The first guides are being tested now.</p>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">{settings.description}</p>
      </section>
    );
  }

  const pool = [...articles];
  const [lead] = take(pool, 1);
  const rail = articles.slice(1, 5); // the rail is "Latest", so it overlaps the feed on purpose
  take(pool, 4);
  const band = take(pool, 4);
  const featured = take(pool, 3);
  const feed = pool.length >= 6 ? pool.slice(0, 12) : articles.slice(0, 12);
  const trending = articles.slice(0, 5);

  const toItem = (v: (typeof videos)[number]) => ({ videoId: v.videoId, title: v.title, channel: v.channel, url: v.url, views: formatViews(v.views) });
  const shorts = videos.filter((v) => v.isShort).slice(0, 5).map(toItem);
  const longVideos = videos.filter((v) => !v.isShort).slice(0, 6).map(toItem);
  const shortsHref = `https://www.youtube.com/${YOUTUBE_CHANNELS[0].handle}/shorts`;

  return (
    <>
      <h1 className="sr-only">
        {settings.name}: {game ? `${game.title} guides, secrets and vehicle locations` : settings.tagline}
      </h1>

      {/* 1. Hero: lead story + Latest rail */}
      <section aria-label="Top stories" className="container-site pt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
          <StoryOverlay a={lead} priority sizes="(min-width: 1024px) 62vw, 100vw" />
          {rail.length ? <LatestRail items={rail} /> : null}
        </div>
      </section>

      {/* 2. Four-up band */}
      {band.length ? (
        <section aria-label="More top stories" className="mt-6 border-y border-rule bg-paper-2/60 py-6">
          <div className="container-site grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {band.map((a) => (
              <StoryOverlay key={a.slug} a={a} size="md" headingLevel="h3" ratio="16/9" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}

      {/* 3. Shorts */}
      {shorts.length ? (
        <section aria-labelledby="shorts" className="container-site pt-10">
          <SectionHead id="shorts" title="Shorts" href={shortsHref} external linkLabel="More Shorts" />
          <ShortsRail items={shorts} />
        </section>
      ) : null}

      {/* 4. Videos + popular sections */}
      {longVideos.length || game ? (
        <div className="container-site grid grid-cols-1 gap-10 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {longVideos.length ? (
            <section aria-labelledby="videos" className="min-w-0">
              <SectionHead id="videos" title="Videos" href={`https://www.youtube.com/${YOUTUBE_CHANNELS[0].handle}/videos`} external linkLabel="More videos" />
              <VideoCarousel items={longVideos} />
            </section>
          ) : null}
          {game ? (
            <section aria-labelledby="popular" className={`min-w-0 ${longVideos.length ? "" : "lg:col-span-2"}`}>
              <SectionHead id="popular" title={`Popular in ${game.shortTitle}`} />
              <PopularSections game={game} />
            </section>
          ) : null}
        </div>
      ) : null}

      {/* 5. Browser games */}
      <section aria-labelledby="browser-games" className="container-site pt-10">
        <SectionHead id="browser-games" title="Play free in your browser" href={PLAY_PATH} linkLabel={`All ${BROWSER_GAMES.length} games`} />
        <PlayRow games={BROWSER_GAMES.slice(0, 4)} xUrl={settings.social.find((s) => socialPlatform(s.url) === "x")?.url} />
      </section>

      {/* 6. Featured: one big, two tall */}
      {featured.length === 3 ? (
        <section aria-labelledby="featured" className="container-site pt-10">
          <SectionHead id="featured" title="Must-Read Guides" href={game ? `/games/${game.slug}` : undefined} linkLabel={game ? `All ${game.shortTitle} guides` : undefined} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <StoryOverlay a={featured[0]} ratio="16/9" sizes="(min-width: 768px) 50vw, 100vw" />
            {featured.slice(1).map((a) => (
              <StoryOverlay key={a.slug} a={a} size="md" headingLevel="h3" ratio="5/6" sizes="(min-width: 768px) 25vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}

      <AdSlot slot="in-feed" className="container-site mt-10" />

      {/* 7. Latest feed + sidebar */}
      <div className="container-site section-gap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section aria-labelledby="latest" className="card min-w-0 scroll-mt-28 px-4 py-5 sm:px-6">
            <SectionHead id="latest" title="Latest" />
            {game ? <FeedFilters game={game} /> : null}
            <div>
              {feed.map((a) => (
                <StoryRow key={a.slug} a={a} size="lg" showAuthor />
              ))}
            </div>
            {game ? (
              <Link href={`/games/${game.slug}`} className="sunset-bar mt-6 block rounded-[4px] py-3 text-center text-sm font-bold tracking-wider uppercase">
                More {game.shortTitle} stories
              </Link>
            ) : null}
          </section>

          <aside aria-label="Sidebar">
            <div className="space-y-8 lg:sticky lg:top-28">
              <AdSlot slot="sidebar-top" />
              <section aria-labelledby="trending-now">
                <h2 id="trending-now" className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-wide uppercase">
                  <span className="sunset-bar size-4 rounded-[3px]" aria-hidden="true" />
                  Trending now
                </h2>
                <div className="mt-2 divide-y divide-rule">
                  {trending.map((a) => (
                    <StoryMini key={a.slug} a={a} />
                  ))}
                </div>
              </section>
              {settings.social.length ? (
                <section aria-labelledby="follow-us" className="card px-5 py-4">
                  <h2 id="follow-us" className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-wide uppercase">
                    <span className="sunset-bar size-4 rounded-[3px]" aria-hidden="true" />
                    Follow us
                  </h2>
                  <SocialList links={settings.social} className="mt-4" />
                </section>
              ) : null}
              <AdSlot slot="sidebar-sticky" />
            </div>
          </aside>
        </div>
      </div>

      {game?.hasMap ? (
        <section data-surface="night" aria-labelledby="map-teaser" className="border-t border-rule">
          <div className="container-site flex flex-wrap items-end justify-between gap-6 py-14">
            <div>
              <h2 id="map-teaser" className="font-display text-[length:var(--text-display-s)] font-bold uppercase">
                {game.shortTitle} map
              </h2>
              <p className="mt-3 max-w-xl text-lg text-ink-2">Every location our guides send you to, listed by type and region.</p>
            </div>
            <Link href={mapHref(game)} className="sunset-bar rounded-full px-6 py-3 font-bold">
              Open the map
            </Link>
          </div>
        </section>
      ) : null}

      <AdSlot slot="footer" className="container-site" />
    </>
  );
}
