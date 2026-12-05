import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { CategoryIndex } from "@/components/listing/CategoryIndex";
import { NumberedList } from "@/components/listing/NumberedList";
import { StoryCard } from "@/components/listing/StoryCard";
import { getArticles, getGame, getGames, getSiteSettings } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo/metadata";
import { gameHref, mapHref } from "@/lib/urls";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return { ...buildMetadata({ title: `${s.name}: ${s.tagline}`, description: s.description, path: "/", image: s.defaultOgImage }), title: { absolute: `${s.name}: ${s.tagline}` } };
}

export default async function HomePage() {
  const [games, articles, settings] = await Promise.all([getGames(), getArticles({ limit: 15 }), getSiteSettings()]);
  const game = games[0] ? await getGame(games[0].slug) : null;
  const [lead, ...rest] = articles;
  const latest = rest.slice(0, 5);
  const river = rest.slice(5, 14);

  return (
    <>
      <section data-surface="night" aria-labelledby="home-title" className="pb-14">
        <div className="container-site">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-5">
            <h1 id="home-title" className="text-[length:var(--text-title)] font-medium text-ink-2">
              {game ? (
                <>
                  <Link href={gameHref(game)} className="text-ink hover:text-accent-ink">
                    {game.title}
                  </Link>{" "}
                  guides, tested and dated
                </>
              ) : (
                settings.tagline
              )}
            </h1>
            {lead ? <p className="text-sm text-muted">Latest guide {formatDate(lead.updatedAt ?? lead.publishedAt)}</p> : null}
          </div>

          {lead ? (
            <div className="grid-12 mt-8 gap-y-12">
              <div className="col-span-12 lg:col-span-8">
                <StoryCard a={lead} size="lead" priority headingLevel="h2" sizes="(min-width: 1024px) 66vw, 100vw" />
              </div>
              <div className="col-span-12 lg:col-span-4">
                <NumberedList title="Latest" items={latest} headingId="latest" />
              </div>
            </div>
          ) : (
            <div className="max-w-2xl py-16">
              <p className="font-display text-[length:var(--text-display-s)] leading-tight">The first guides are being tested now.</p>
              <p className="mt-4 text-lg text-ink-2">{settings.description}</p>
            </div>
          )}
        </div>
      </section>

      {game ? (
        <div className="container-site section-gap">
          <CategoryIndex game={game} headingId="sections" />
        </div>
      ) : null}

      {river.length ? (
        <section aria-labelledby="more" className="container-site pb-[var(--section-gap)]">
          <h2 id="more" className="border-b-2 border-rule-strong pb-2 text-[length:var(--text-section)]">
            More guides
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {river.map((a) => (
              <StoryCard key={a.slug} a={a} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}

      <div className="container-site">
        <AdSlot slot="footer" />
      </div>

      {game?.hasMap ? (
        <section data-surface="night" aria-labelledby="map-teaser" className="border-t border-rule">
          <div className="container-site grid-12 items-end gap-y-6 py-14">
            <div className="col-span-12 md:col-span-8">
              <h2 id="map-teaser" className="text-[length:var(--text-display-s)]">
                {game.shortTitle} map
              </h2>
              <p className="mt-3 max-w-xl text-lg text-ink-2">Every location our guides send you to, listed by type and region. Only places we have checked in the game go on the map.</p>
            </div>
            <div className="col-span-12 md:col-span-4 md:text-right">
              <Link href={mapHref(game)} className="inline-block bg-accent px-5 py-3 font-semibold text-on-accent hover:bg-ink hover:text-paper">
                Open the map
              </Link>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
