/**
 * Content repository. Pages read content only through these functions.
 *
 * Source order: Sanity when configured → labelled fixtures in dev/preview →
 * empty results (production without a CMS renders empty states).
 *
 * Every function is a `use cache` scope tagged "sanity", so the Sanity webhook
 * (app/api/revalidate) refreshes everything with one revalidateTag call.
 */
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { useFixtures } from "@/lib/env";
import { sanityClient } from "@/lib/sanity/client";
import * as Q from "@/lib/sanity/queries";
import { SOCIAL_LINKS } from "@/lib/social";
import { DEFAULT_PAGES } from "./default-pages";
import * as F from "./fixtures";
import type {
  Article,
  ArticleCard,
  Author,
  Category,
  ContentType,
  Game,
  GameMap,
  GameSummary,
  Page,
  SearchFilters,
  SiteSettings,
  SitemapEntry,
} from "./types";

export * from "./types";

const DEFAULT_SETTINGS: SiteSettings = {
  name: "GameLucia",
  tagline: "GTA 6 guides, secrets and car locations",
  description: "Rare car locations, secret quests, hidden mechanics and comparisons for Grand Theft Auto VI.",
  emails: {},
  social: SOCIAL_LINKS,
  ads: { disabledSlots: [] },
};

function tag(...tags: string[]) {
  cacheTag("sanity", ...tags);
  cacheLife("hours");
}

async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<T>(query, params);
}

/* ---------- Site ---------- */

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  tag("siteSettings");
  if (useFixtures) return F.fixtureSettings;
  const s = await fetchSanity<Partial<SiteSettings>>(Q.siteSettingsQuery);
  const merged = { ...DEFAULT_SETTINGS, ...stripNulls(s ?? {}) };
  return merged.social.length ? merged : { ...merged, social: SOCIAL_LINKS };
}

/* ---------- Games and categories ---------- */

export async function getGames(): Promise<GameSummary[]> {
  "use cache";
  tag("game");
  if (useFixtures) return F.fixtureGames;
  const games = (await fetchSanity<GameSummary[]>(Q.gamesQuery)) ?? [];
  // GTA 6 is the site's main game: callers treat games[0] as the primary hub.
  return games.sort((a, b) => Number(b.slug === "gta-6") - Number(a.slug === "gta-6"));
}

export async function getGame(game: string): Promise<Game | null> {
  "use cache";
  tag("game", "category", "article", "gameMap");
  if (useFixtures) return game === F.fixtureGame.slug ? F.fixtureGame : null;
  return fetchSanity<Game>(Q.gameQuery, { game });
}

export async function getCategory(game: string, category: string): Promise<Category | null> {
  "use cache";
  tag("category", "game");
  if (useFixtures) {
    const c = F.fixtureCategories.find((x) => x.slug === category && x.gameSlug === game);
    return c ? { ...c, game: F.fixtureGames[0], seo: {} } : null;
  }
  return fetchSanity<Category>(Q.categoryQuery, { game, category });
}

export async function getCategoryParams(): Promise<{ game: string; category: string }[]> {
  "use cache";
  tag("category");
  if (useFixtures) return F.fixtureCategories.map((c) => ({ game: c.gameSlug, category: c.slug }));
  return (await fetchSanity<{ game: string; category: string }[]>(Q.categoryParamsQuery)) ?? [];
}

/* ---------- Articles ---------- */

type ListOptions = { game?: string; category?: string; author?: string; limit?: number; offset?: number };

export async function getArticles({ game, category, author, limit = 12, offset = 0 }: ListOptions = {}): Promise<ArticleCard[]> {
  "use cache";
  tag("article");
  if (useFixtures) {
    return [...F.fixtureCards]
      .filter((a) => (!game || a.game.slug === game) && (!category || a.category.slug === category) && (!author || a.authors.some((x) => x.slug === author)))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(offset, offset + limit);
  }
  return (
    (await fetchSanity<ArticleCard[]>(Q.articlesQuery, {
      game: game ?? null,
      category: category ?? null,
      author: author ?? null,
      offset,
      end: offset + limit,
    })) ?? []
  );
}

export async function getArticleCount(game?: string, category?: string): Promise<number> {
  "use cache";
  tag("article");
  if (useFixtures) return F.fixtureCards.filter((a) => (!game || a.game.slug === game) && (!category || a.category.slug === category)).length;
  return (await fetchSanity<number>(Q.articlesCountQuery, { game: game ?? null, category: category ?? null })) ?? 0;
}

export async function getFeatured(game: string): Promise<ArticleCard[]> {
  "use cache";
  tag("article", "game");
  if (useFixtures) return F.fixtureCards.filter((a) => a.game.slug === game).slice(0, 4);
  return ((await fetchSanity<(ArticleCard | null)[]>(Q.featuredQuery, { game })) ?? []).filter((a): a is ArticleCard => Boolean(a?.slug));
}

export async function getArticle(game: string, category: string, slug: string): Promise<Article | null> {
  "use cache";
  tag("article", `article:${slug}`);
  if (useFixtures) {
    const a = F.fixtureArticle(slug);
    return a && a.game.slug === game && a.category.slug === category ? a : null;
  }
  const a = await fetchSanity<Article & { fallbackRelated: ArticleCard[] }>(Q.articleQuery, { game, category, slug });
  if (!a) return null;
  const { fallbackRelated, ...article } = a;
  const seen = new Set<string>();
  article.related = [...(article.related ?? []), ...(fallbackRelated ?? [])].filter((r) => r?.slug && !seen.has(r.slug) && seen.add(r.slug)).slice(0, 4);
  return article;
}

export async function getArticleParams(): Promise<{ game: string; category: string; slug: string }[]> {
  "use cache";
  tag("article");
  if (useFixtures) return F.fixtureCards.map((a) => ({ game: a.game.slug, category: a.category.slug, slug: a.slug }));
  return (await fetchSanity<{ game: string; category: string; slug: string }[]>(Q.articleParamsQuery)) ?? [];
}

/* ---------- Authors ---------- */

export async function getAuthor(slug: string): Promise<Author | null> {
  "use cache";
  tag("author");
  if (useFixtures) return F.fixtureAuthors.find((a) => a.slug === slug) ?? null;
  return fetchSanity<Author>(Q.authorQuery, { slug });
}

export async function getAuthorSlugs(): Promise<string[]> {
  "use cache";
  tag("author");
  if (useFixtures) return F.fixtureAuthors.map((a) => a.slug);
  return (await fetchSanity<string[]>(Q.authorSlugsQuery)) ?? [];
}

/* ---------- Pages ---------- */

export async function getPage(slug: string): Promise<Page | null> {
  "use cache";
  tag("page");
  const fallback = DEFAULT_PAGES[slug] ?? null;
  if (useFixtures) return fallback;
  const fromCms = await fetchSanity<Page>(Q.pageQuery, { slug });
  return fromCms ?? fallback;
}

/* ---------- Search ---------- */

export const SEARCHABLE_TYPES: ContentType[] = ["guide", "walkthrough", "mission", "list", "comparison", "news", "explainer"];

export async function searchArticles({ q, game, type }: SearchFilters): Promise<ArticleCard[]> {
  "use cache";
  cacheTag("sanity", "article");
  cacheLife("minutes");
  const query = q.trim().slice(0, 100);
  if (!query) return [];
  if (useFixtures) {
    const terms = query.toLowerCase().split(/\s+/);
    return F.fixtureCards.filter(
      (a) =>
        (!game || a.game.slug === game) &&
        (!type || a.contentType === type) &&
        terms.every((t) => `${a.title} ${a.excerpt} ${a.category.title}`.toLowerCase().includes(t)),
    );
  }
  return (await fetchSanity<ArticleCard[]>(Q.searchQuery, { q: query, game: game ?? null, type: type ?? null })) ?? [];
}

/* ---------- Maps ---------- */

export async function getGameMap(game: string): Promise<GameMap | null> {
  "use cache";
  tag("gameMap", "mapMarker", "markerCategory");
  if (useFixtures) return game === F.fixtureMap.game.slug ? F.fixtureMap : null;
  return fetchSanity<GameMap>(Q.gameMapQuery, { game });
}

/* ---------- Sitemap ---------- */

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  "use cache";
  tag("article", "game", "category", "author", "page");
  if (useFixtures) return [];
  const data = await fetchSanity<Record<string, (SitemapEntry & { hasMap?: boolean })[]>>(Q.sitemapQuery);
  if (!data) return [];
  const mapEntries = (data.games ?? []).filter((g) => g.hasMap).map((g) => ({ path: `${g.path}/map`, lastModified: g.lastModified }));
  return [...(data.games ?? []), ...mapEntries, ...(data.categories ?? []), ...(data.articles ?? []), ...(data.authors ?? []), ...(data.pages ?? [])].map(
    ({ path, lastModified, images }: SitemapEntry) => ({ path, lastModified, ...(images?.length ? { images } : {}) }),
  );
}

function stripNulls<T extends object>(o: T): Partial<T> {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined)) as Partial<T>;
}

/* ---------- Short links ---------- */

export type ShortLinkTarget = { slug: string; path: string };

/** Resolves an l.gamelucia.com id to its published article. Refreshed by the Sanity webhook. */
export async function getShortLinkTarget(id: string): Promise<ShortLinkTarget | null> {
  "use cache";
  tag("article");
  if (useFixtures) return null;
  return fetchSanity<ShortLinkTarget>(Q.shortLinkTargetQuery, { id });
}
