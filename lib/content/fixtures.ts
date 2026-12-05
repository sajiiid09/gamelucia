/**
 * DEV / PREVIEW content used when no Sanity project is configured.
 *
 * Serves the launch articles from lib/content/seed, the same documents
 * scripts/seed-sanity.mts writes to the CMS, so the preview matches what will
 * be published. The site shows a banner and noindex while fixtures are active
 * (see lib/env.ts → useFixtures).
 */
import type { Article, ArticleCard, Author, CategorySummary, Game, GameMap, GameSummary, SiteSettings } from "./types";
import { seedArticle, seedAuthor, seedCards, seedCategories, seedGame, seedGameFull } from "./seed";

export const fixtureSettings: SiteSettings = {
  name: "GameLucia",
  tagline: "GTA 6 guides, secrets and car locations",
  description: "Rare car locations, secret quests, hidden mechanics and comparisons for Grand Theft Auto VI, with the source behind every step.",
  emails: { editorial: "editorial@gamelucia.com", corrections: "corrections@gamelucia.com", advertising: "ads@gamelucia.com" },
  social: [],
  ads: { disabledSlots: [] },
};

export const fixtureCards: ArticleCard[] = seedCards;
export const fixtureArticle = (slug: string): Article | null => seedArticle(slug);
export const fixtureGame: Game = seedGameFull;
export const fixtureGames: GameSummary[] = [seedGame];
export const fixtureCategories: (CategorySummary & { description: string })[] = seedCategories;
export const fixtureAuthors: Author[] = [seedAuthor];

export const fixtureMap: GameMap = {
  title: "GTA 6 map",
  description: "Verified locations from our guides. The interactive map is in development.",
  game: seedGame,
  regions: [],
  categories: [],
  markers: [],
};
