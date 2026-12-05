/**
 * Launch content for GameLucia. One source for two consumers:
 * - the local preview (lib/content/fixtures.ts) when no CMS is connected
 * - scripts/seed-sanity.mts, which writes these documents to Sanity
 */
import type { Article, ArticleCard, Author, CategorySummary, Game, GameSummary } from "../types";
import { SEED_ARTICLES } from "./articles";
import { MEDIA } from "./media";

export { SEED_ARTICLES } from "./articles";
export { MEDIA } from "./media";

export const seedGame: GameSummary = { slug: "gta-6", title: "Grand Theft Auto VI", shortTitle: "GTA 6", kind: "game" };

export const seedCategories: (CategorySummary & { description: string })[] = [
  { slug: "vehicles", title: "Vehicles", gameSlug: "gta-6", description: "Rare and unique cars, where they spawn, how to unlock them and how to keep them." },
  { slug: "secrets", title: "Secrets", gameSlug: "gta-6", description: "Easter eggs, secret quests and hidden locations, with every step and code." },
  { slug: "guides", title: "Guides", gameSlug: "gta-6", description: "Controls, systems and tricks the game never explains." },
  { slug: "comparisons", title: "Comparisons", gameSlug: "gta-6", description: "GTA 6 side by side with GTA 5, GTA 4 and Red Dead Redemption 2." },
  { slug: "news", title: "News", gameSlug: "gta-6", description: "Platforms, release dates and updates, with the source for every claim." },
];

export const seedAuthor: Author = {
  slug: "gamelucia-staff",
  name: "GameLucia Staff",
  role: "Editorial team",
  shortBio: "The GameLucia team covers Grand Theft Auto VI: vehicles, secrets and systems, with the source behind every step.",
  sameAs: [],
  expertise: ["Grand Theft Auto VI", "Open-world games", "Vehicle guides"],
};

const authorSummary = { slug: seedAuthor.slug, name: seedAuthor.name, role: seedAuthor.role };
const cat = (slug: string) => seedCategories.find((c) => c.slug === slug)!;

export const seedCards: ArticleCard[] = SEED_ARTICLES.map((a) => ({
  slug: a.slug,
  title: a.title,
  excerpt: a.excerpt,
  contentType: a.contentType,
  mainImage: a.mainImage,
  publishedAt: a.publishedAt,
  game: seedGame,
  category: cat(a.category),
  authors: [authorSummary],
})).sort((x, y) => y.publishedAt.localeCompare(x.publishedAt));

export function seedArticle(slug: string): Article | null {
  const a = SEED_ARTICLES.find((x) => x.slug === slug);
  const card = seedCards.find((x) => x.slug === slug);
  if (!a || !card) return null;
  const sameCat = seedCards.filter((x) => x.slug !== slug && x.category.slug === a.category);
  const others = seedCards.filter((x) => x.slug !== slug && x.category.slug !== a.category);
  return {
    ...card,
    quickAnswer: a.quickAnswer,
    body: a.body,
    sources: a.sources,
    changelog: [{ date: a.publishedAt.slice(0, 10), note: "First published." }],
    tags: a.tags,
    related: [...sameCat, ...others].slice(0, 4),
    authors: [{ ...authorSummary, shortBio: seedAuthor.shortBio, sameAs: [] }],
    seo: { title: a.seoTitle, description: a.seoDescription },
  };
}

export const seedGameFull: Game = {
  ...seedGame,
  description: "Grand Theft Auto VI is Rockstar Games' open-world crime game set in the state of Leonida. Rare car locations, secret quests, hidden mechanics and comparisons, with the source for every step.",
  platforms: ["PlayStation 5", "Xbox Series X|S"],
  releaseDate: "2026-11-19",
  developer: "Rockstar Games",
  heroImage: MEDIA.keyArt,
  categories: seedCategories.map((c) => ({ ...c, count: seedCards.filter((a) => a.category.slug === c.slug).length })),
  hasMap: false,
  seo: {},
};
