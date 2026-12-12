import { SOCIAL_LINKS } from "../social";
import type { Article, ArticleCard, Author, CategorySummary, Game, GameMap, GameSummary, SiteSettings } from "./types";

const game: GameSummary = { slug: "gta-6", title: "Grand Theft Auto VI", shortTitle: "GTA 6", kind: "game" };
const guides = { slug: "guides", title: "Guides", gameSlug: game.slug, description: "Controls, systems and tips." };
const author: Author = {
  slug: "gamelucia-staff",
  name: "GameLucia Staff",
  role: "Editorial team",
  sameAs: [],
  expertise: ["Grand Theft Auto VI"],
};
const gameArtwork = {
  src: "/media/gta6/key-art-jason-lucia.jpg",
  alt: "Official Grand Theft Auto VI key art featuring Jason and Lucia",
  width: 1080,
  height: 1600,
  credit: "Rockstar Games",
  sourceUrl: "https://www.rockstargames.com/VI",
};

export const fixtureSettings: SiteSettings = {
  name: "GameLucia",
  tagline: "GTA 6 guides, secrets and car locations",
  description: "Rare car locations, secret quests, hidden mechanics and comparisons for Grand Theft Auto VI.",
  emails: { editorial: "editorial@gamelucia.com", corrections: "corrections@gamelucia.com", advertising: "ads@gamelucia.com" },
  social: SOCIAL_LINKS,
  ads: { disabledSlots: [] },
};

export const fixtureCategories: (CategorySummary & { description: string })[] = [
  { slug: "vehicles", title: "Vehicles", gameSlug: game.slug, description: "Rare and unique cars, where they spawn, how to unlock them and how to keep them." },
  { slug: "secrets", title: "Secrets", gameSlug: game.slug, description: "Easter eggs, secret quests and hidden locations, with every step and code." },
  guides,
  { slug: "comparisons", title: "Comparisons", gameSlug: game.slug, description: "GTA 6 side by side with GTA 5, GTA 4 and Red Dead Redemption 2." },
  { slug: "news", title: "News", gameSlug: game.slug, description: "Platforms, release dates and updates." },
];

// Synthetic content for checking the article layout in a checkout without Sanity.
const previewCard: ArticleCard = {
  slug: "article-preview",
  title: "Sample article for local preview",
  excerpt: "A sample that shows how an article looks before a Sanity project is connected.",
  contentType: "guide",
  mainImage: gameArtwork,
  publishedAt: "2026-12-01T00:00:00Z",
  game,
  category: guides,
  authors: [{ slug: author.slug, name: author.name, role: author.role }],
};

const previewArticle: Article = {
  ...previewCard,
  quickAnswer: "Connect a Sanity project to preview published articles.",
  body: [
    {
      _type: "block",
      _key: "preview-heading",
      style: "h2",
      children: [{ _type: "span", _key: "preview-heading-text", text: "Example section", marks: [] }],
    },
    {
      _type: "block",
      _key: "preview-paragraph",
      style: "normal",
      children: [{ _type: "span", _key: "preview-paragraph-text", text: "This paragraph demonstrates the article layout.", marks: [] }],
    },
  ],
  authors: [author],
  changelog: [],
  tags: [],
  related: [],
  seo: {},
};

export const fixtureCards: ArticleCard[] = [previewCard];
export const fixtureArticle = (slug: string): Article | null => slug === previewCard.slug ? previewArticle : null;
export const fixtureGame: Game = {
  ...game,
  description: fixtureSettings.description,
  platforms: ["PlayStation 5", "Xbox Series X|S"],
  releaseDate: "2026-11-19",
  developer: "Rockstar Games",
  heroImage: gameArtwork,
  categories: fixtureCategories.map((category) => ({ ...category, count: Number(category.slug === guides.slug) })),
  hasMap: false,
  seo: {},
};
export const fixtureGames: GameSummary[] = [game];
export const fixtureAuthors: Author[] = [author];

export const fixtureMap: GameMap = {
  title: "GTA 6 map",
  description: "Verified locations from our guides. The interactive map is in development.",
  game,
  regions: [],
  categories: [],
  markers: [],
};
