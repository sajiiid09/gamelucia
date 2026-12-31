import { siteUrl } from "@/lib/env";
import type { ArticleCard, CategorySummary, GameSummary } from "@/lib/content/types";

export const PLAY_PATH = "/play";
export const gameHref = (g: Pick<GameSummary, "slug">) => `/games/${g.slug}`;
export const mapHref = (g: Pick<GameSummary, "slug">) => `/games/${g.slug}/map`;
export const categoryHref = (c: Pick<CategorySummary, "slug" | "gameSlug">) => `/games/${c.gameSlug}/${c.slug}`;
export const articleHref = (a: Pick<ArticleCard, "slug" | "game" | "category">) => `/games/${a.game.slug}/${a.category.slug}/${a.slug}`;
export const authorHref = (slug: string) => `/authors/${slug}`;

export const absoluteUrl = (path = "/") => (path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`);
