import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { CategoryIndex } from "@/components/listing/CategoryIndex";
import { NumberedList } from "@/components/listing/NumberedList";
import { StoryCard, StoryMini, StoryOverlay } from "@/components/listing/StoryCard";
import { getArticles, getGame, getGames, getSiteSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { categoryHref, mapHref } from "@/lib/urls";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return { ...buildMetadata({ title: `${s.name}: ${s.tagline}`, description: s.description, path: "/", image: s.defaultOgImage }), title: { absolute: `${s.name}: ${s.tagline}` } };
}

const TOP_COLS: Record<number, string> = { 1: "sm:grid-cols-1", 2: "", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export default async function HomePage() {
  const [games, articles, settings] = await Promise.all([getGames(), getArticles({ limit: 15 }), getSiteSettings()]);
  const game = games[0] ? await getGame(games[0].slug) : null;
  const [lead, ...rest] = articles;
  const rail = rest.slice(0, 4);
  const top = rest.slice(4, 8);

  const shelves = game
    ? (
        await Promise.all(
          game.categories
            .filter((c) => c.count > 0)
            .map(async (c) => ({ c, items: await getArticles({ game: game.slug, category: c.slug, limit: 4 }) })),
        )
      ).filter((s) => s.items.length)
    : [];

  if (!lead) {
    return (
      <section className="container-site py-24">
        <p className="font-display text-[length:var(--text-display-s)] font-bold uppercase">The first guides are being tested now.</p>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">{settings.description}</p>
      </section>
    );
  }

  return (
    <>
      <h1 className="sr-only">
        {settings.name}: {game ? `${game.title} guides, secrets and vehicle locations` : settings.tagline}
      </h1>

      {/* Lead + latest rail */}
      <section aria-label="Top stories" className="container-site pt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <StoryOverlay a={lead} priority sizes="(min-width: 1024px) 66vw, 100vw" />
          {rail.length ? (
            <div className="card px-5 py-4">
              <h2 className="section-title text-2xl">Latest</h2>
              <div className="divide-y divide-rule">
                {rail.map((a) => (
                  <StoryMini key={a.slug} a={a} />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {top.length ? (
          <div className={`mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 ${TOP_COLS[top.length]}`}>
            {top.map((a) => (
              <StoryOverlay key={a.slug} a={a} size="md" headingLevel="h3" ratio={top.length > 2 ? "4/3" : "21/9"} sizes={`(min-width: 1024px) ${Math.round(100 / top.length)}vw, (min-width: 640px) 50vw, 100vw`} />
            ))}
          </div>
        ) : null}
      </section>

      {/* Shelves by section + sidebar */}
      <div className="container-site section-gap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-14">
            {shelves.map(({ c, items }, i) => (
              <div key={c.slug}>
                <section aria-labelledby={`shelf-${c.slug}`}>
                  <div className="flex items-end justify-between gap-4">
                    <h2 id={`shelf-${c.slug}`} className="section-title flex-1">
                      {game?.shortTitle} {c.title}
                    </h2>
                    <Link href={categoryHref(c)} className="shrink-0 text-sm font-bold text-accent-ink hover:underline">
                      See all {c.count}
                    </Link>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {items.map((a) => (
                      <StoryCard key={a.slug} a={a} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                    ))}
                  </div>
                </section>
                {i === 0 && shelves.length > 1 ? <AdSlot slot="in-feed" className="mt-10" /> : null}
              </div>
            ))}
          </div>

          <aside aria-label="Sidebar" className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <AdSlot slot="sidebar-top" />
              <div className="card px-5 py-4">
                <NumberedList title="New guides" items={articles.slice(0, 6)} headingId="new-guides" />
              </div>
              <AdSlot slot="sidebar-sticky" />
            </div>
          </aside>
        </div>
      </div>

      {game ? (
        <div className="container-site pb-[var(--section-gap)]">
          <CategoryIndex game={game} headingId="sections" title={`Browse ${game.shortTitle}`} />
        </div>
      ) : null}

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
