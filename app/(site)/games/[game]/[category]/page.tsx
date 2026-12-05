import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { StoryOverlay, StoryRow } from "@/components/listing/StoryCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticles, getCategory, getCategoryParams, getGame } from "@/lib/content";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { collectionLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleHref, categoryHref, gameHref } from "@/lib/urls";

export const ensureStatic = "navigation";
// Fully static page per URL; params are read before render so unknown slugs return a real 404.
export const instant = false;

const PAGE_SIZE = 60;

export async function generateStaticParams() {
  return orPlaceholder(await getCategoryParams(), { game: PLACEHOLDER, category: PLACEHOLDER });
}

export async function generateMetadata({ params }: PageProps<"/games/[game]/[category]">): Promise<Metadata> {
  const { game, category } = await params;
  const c = game === PLACEHOLDER ? null : await getCategory(game, category);
  if (!c) return {};
  return buildMetadata({
    title: `${c.game.title} ${c.title.toLowerCase()}`,
    description: c.description ?? `${c.title} for ${c.game.title} from GameLucia, tested and dated.`,
    path: categoryHref(c),
    seo: c.seo,
  });
}

export default async function CategoryPage({ params }: PageProps<"/games/[game]/[category]">) {
  const { game: gameSlug, category: categorySlug } = await params;
  if (gameSlug === PLACEHOLDER) notFound();
  const [c, game] = await Promise.all([getCategory(gameSlug, categorySlug), getGame(gameSlug)]);
  if (!c || !game) notFound();

  const articles = await getArticles({ game: gameSlug, category: categorySlug, limit: PAGE_SIZE });
  const [top, ...rest] = articles;
  const siblings = game.categories.filter((x) => x.slug !== c.slug);

  return (
    <div className="container-site pt-6 pb-[var(--section-gap)]">
      <Breadcrumbs items={[{ name: "Games", path: "/games" }, { name: game.shortTitle, path: gameHref(game) }, { name: c.title, path: categoryHref(c) }]} />

      <header className="grid-12 mt-6 gap-y-4 border-b border-rule pb-8">
        <h1 className="col-span-12 text-[length:var(--text-display)] uppercase lg:col-span-7">
          {game.shortTitle} {c.title.toLowerCase()}
        </h1>
        <div className="col-span-12 self-end lg:col-span-5">
          {c.description ? <p className="text-xl text-ink-2">{c.description}</p> : null}
          <p className="mt-2 text-sm text-muted">{articles.length === 1 ? "1 guide" : `${articles.length} guides`}</p>
        </div>
      </header>

      {siblings.length ? (
        <nav aria-label={`Other ${game.shortTitle} sections`} className="mt-4">
          <ul className="flex flex-wrap gap-2 text-sm">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link href={categoryHref(s)} className="inline-block rounded-full border border-rule bg-paper-2 px-4 py-1.5 font-semibold text-ink-2 hover:border-accent hover:text-accent-ink">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {top ? (
        <div className="grid-12 mt-10 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <StoryOverlay a={top} priority sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="col-span-12 lg:col-span-5">
            {rest.length ? (
              rest.map((a) => <StoryRow key={a.slug} a={a} headingLevel="h2" />)
            ) : (
              <p className="border-t border-rule pt-5 text-ink-2">More {c.title.toLowerCase()} guides are being tested.</p>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-10 text-lg text-ink-2">No {c.title.toLowerCase()} guides are published yet. Check back soon, or browse the <Link href={gameHref(game)} className="link-accent">{game.shortTitle} hub</Link>.</p>
      )}

      <JsonLd data={collectionLd(`${game.title} ${c.title}`, categoryHref(c), articles.map((a) => ({ name: a.title, path: articleHref(a) })))} />
    </div>
  );
}
