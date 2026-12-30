import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CategoryIndex } from "@/components/listing/CategoryIndex";
import { NumberedList } from "@/components/listing/NumberedList";
import { StoryCard, StoryOverlay } from "@/components/listing/StoryCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Picture, Credit } from "@/components/ui/Picture";
import { getArticles, getFeatured, getGame, getGames } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { collectionLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleHref, gameHref, mapHref } from "@/lib/urls";

export const ensureStatic = "navigation";
// Fully static page per URL; params are read before render so unknown slugs return a real 404.
export const instant = false;

export async function generateStaticParams() {
  const games = await getGames();
  return orPlaceholder(games.map((g) => ({ game: g.slug })), { game: PLACEHOLDER });
}

export async function generateMetadata({ params }: PageProps<"/games/[game]">): Promise<Metadata> {
  const { game: slug } = await params;
  const game = slug === PLACEHOLDER ? null : await getGame(slug);
  if (!game) return {};
  return buildMetadata({ title: game.kind === "game" ? `${game.title} guides, walkthroughs and map` : `${game.title}: endings, theories and news`, description: game.description, path: gameHref(game), seo: game.seo, image: game.heroImage });
}

export default async function GameHubPage({ params }: PageProps<"/games/[game]">) {
  const { game: slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const game = await getGame(slug);
  if (!game) notFound();

  const [featured, latest] = await Promise.all([getFeatured(slug), getArticles({ game: slug, limit: 12 })]);
  const lead = featured[0] ?? latest[0];
  const startHere = (featured.length > 1 ? featured.slice(1) : []).slice(0, 4);
  const latestList = latest.filter((a) => a.slug !== lead?.slug).slice(0, 6);

  const facts = [
    [game.kind === "game" ? "Developer" : "Studio", game.developer],
    [game.kind === "game" ? "Platforms" : "Where to watch", game.platforms.join(", ")],
    ["Released", game.releaseDate ? formatDate(game.releaseDate) : undefined],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <>
      <section data-surface="night" aria-labelledby="hub-title" className="pb-14">
        <div className="container-site pt-6">
          <Breadcrumbs items={[{ name: "Games", path: "/games" }, { name: game.shortTitle, path: gameHref(game) }]} />
          <div className="grid-12 mt-6 items-end gap-y-8">
            <div className="col-span-12 lg:col-span-7">
              <h1 id="hub-title" className="text-[length:var(--text-display)] uppercase">
                {game.title}
              </h1>
              <p className="mt-4 max-w-[54ch] text-xl text-ink-2">{game.description}</p>
              {facts.length ? (
                <dl className="mt-8 grid grid-cols-1 gap-y-3 border-t border-rule pt-4 sm:grid-cols-3">
                  {facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-muted">{k}</dt>
                      <dd className="mt-0.5 text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
            {game.heroImage ? (
              <figure className="col-span-12 lg:col-span-5">
                <Picture img={game.heroImage} ratio="4/3" priority className="rounded-[var(--radius)]" sizes="(min-width: 1024px) 40vw, 100vw" />
                <Credit img={game.heroImage} />
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      <div className="container-site section-gap">
        <CategoryIndex game={game} headingId="hub-sections" />
      </div>

      {lead ? (
        <section aria-label="Guides" className="container-site pb-[var(--section-gap)]">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-8">
              <StoryOverlay a={lead} sizes="(min-width: 1024px) 66vw, 100vw" />
              {startHere.length ? (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {startHere.map((a) => (
                    <StoryCard key={a.slug} a={a} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  ))}
                </div>
              ) : null}
            </div>
            <div className="col-span-12 lg:col-span-4">
              <div className="card px-5 py-4 lg:sticky lg:top-28">
                <NumberedList title={`Latest ${game.shortTitle}`} items={latestList} headingId="hub-latest" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <p className="container-site pb-[var(--section-gap)] text-lg text-ink-2">Guides for {game.title} will appear here once they are published.</p>
      )}

      {game.hasMap ? (
        <section data-surface="night" aria-labelledby="hub-map" className="border-t border-rule">
          <div className="container-site flex flex-wrap items-end justify-between gap-6 py-12">
            <div>
              <h2 id="hub-map" className="text-[length:var(--text-display-s)] uppercase">
                {game.shortTitle} map
              </h2>
              <p className="mt-2 max-w-xl text-ink-2">Verified locations from our guides, grouped by type and region.</p>
            </div>
            <Link href={mapHref(game)} className="sunset-bar rounded-full px-6 py-3 font-bold">
              Open the map
            </Link>
          </div>
        </section>
      ) : null}

      <JsonLd data={collectionLd(game.kind === "game" ? `${game.title} guides` : `${game.title} articles`, gameHref(game), latest.map((a) => ({ name: a.title, path: articleHref(a) })))} />
    </>
  );
}
