import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getGameMap, getGames } from "@/lib/content";
import type { MapMarker } from "@/lib/content/types";
import { formatDate } from "@/lib/format";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { collectionLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleHref, gameHref, mapHref } from "@/lib/urls";

export const ensureStatic = "navigation";
// Fully static page per URL; params are read before render so unknown slugs return a real 404.
export const instant = false;

export async function generateStaticParams() {
  return orPlaceholder((await getGames()).map((g) => ({ game: g.slug })), { game: PLACEHOLDER });
}

export async function generateMetadata({ params }: PageProps<"/games/[game]/map">): Promise<Metadata> {
  const { game } = await params;
  const m = game === PLACEHOLDER ? null : await getGameMap(game);
  if (!m) return {};
  return buildMetadata({
    title: `${m.game.title} map: verified locations`,
    description: m.description ?? `Verified ${m.game.shortTitle} locations from GameLucia guides, listed by type and region.`,
    path: mapHref(m.game),
    image: m.image,
  });
}

/**
 * Map, phase one: every verified marker as crawlable HTML, grouped by category.
 * Markers carry normalised coordinates (data-x / data-y) so the interactive
 * viewer can progressively enhance this list later without new content work.
 */
export default async function MapPage({ params }: PageProps<"/games/[game]/map">) {
  const { game: slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const map = await getGameMap(slug);
  if (!map) notFound();

  const groups = map.categories
    .map((c) => ({ ...c, markers: map.markers.filter((m) => m.category.slug === c.slug) }))
    .filter((g) => g.markers.length);

  return (
    <>
      <section data-surface="night" aria-labelledby="map-title" className="pb-12">
        <div className="container-site pt-6">
          <Breadcrumbs items={[{ name: map.game.shortTitle, path: gameHref(map.game) }, { name: "Map", path: mapHref(map.game) }]} />
          <h1 id="map-title" className="mt-6 text-[length:var(--text-display)]">
            {map.title}
          </h1>
          {map.description ? <p className="mt-4 max-w-[60ch] font-body text-xl text-ink-2">{map.description}</p> : null}
          <p className="mt-6 text-sm text-muted">
            {map.markers.length === 1 ? "1 verified location" : `${map.markers.length} verified locations`}
            {groups.length ? ` in ${groups.length === 1 ? "1 category" : `${groups.length} categories`}` : ""}.
          </p>
          {groups.length > 1 ? (
            <nav aria-label="Marker categories" className="mt-6 border-t border-rule pt-4">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {groups.map((g) => (
                  <li key={g.slug}>
                    <a href={`#${g.slug}`} className="text-ink-2 underline decoration-rule underline-offset-4 hover:text-ink">
                      {g.title} ({g.markers.length})
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </section>

      <div className="container-site section-gap">
        {groups.length ? (
          <div className="space-y-16">
            {groups.map((g) => (
              <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-h`}>
                <h2 id={`${g.slug}-h`} className="border-b-2 border-rule-strong pb-2 text-[length:var(--text-section)]">
                  {g.title}
                </h2>
                <ul data-map-layer={g.slug}>
                  {g.markers.map((m) => (
                    <MarkerRow key={m.slug} m={m} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <p className="max-w-xl text-lg text-ink-2">No locations have been verified yet. Markers appear here as soon as an editor has checked them in the game.</p>
        )}
      </div>

      <JsonLd data={collectionLd(map.title, mapHref(map.game), map.markers.flatMap((m) => m.related.slice(0, 1).map((r) => ({ name: m.title, path: articleHref(r) }))))} />
    </>
  );
}

function MarkerRow({ m }: { m: MapMarker }) {
  return (
    <li id={`marker-${m.slug}`} data-x={m.x} data-y={m.y} className="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,2fr)]">
      <div className="min-w-0">
        <h3 className="text-[length:var(--text-title)]">{m.title}</h3>
        {m.description ? <p className="mt-1 text-ink-2">{m.description}</p> : null}
      </div>
      <dl className="text-sm">
        {m.region ? (
          <div>
            <dt className="sr-only">Region</dt>
            <dd className="text-ink-2">{m.region}</dd>
          </div>
        ) : null}
        {m.verifiedAt ? (
          <div>
            <dt className="sr-only">Verified</dt>
            <dd className="text-muted">Checked {formatDate(m.verifiedAt)}</dd>
          </div>
        ) : null}
      </dl>
      {m.related.length ? (
        <ul className="text-sm">
          {m.related.map((r) => (
            <li key={r.slug}>
              <Link href={articleHref(r)} className="link-accent">
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <span />
      )}
    </li>
  );
}
