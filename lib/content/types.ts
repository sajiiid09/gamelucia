/**
 * Normalised content shapes. Sanity queries and dev fixtures both resolve to
 * these types, so pages and components never depend on the data source.
 */

export type ContentType =
  | "guide"
  | "walkthrough"
  | "mission"
  | "list"
  | "comparison"
  | "news"
  | "explainer";

export type TopicKind = "game" | "film" | "show";

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  sourceUrl?: string;
  lqip?: string;
};

export type Seo = {
  title?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: Img;
};

export type YouTubeVideo = {
  videoId: string;
  title: string;
  description?: string;
  uploadDate?: string;
  /** ISO 8601 duration, e.g. PT4M12S */
  duration?: string;
};

/** Portable Text body. Custom block types are declared in sanity/schemaTypes/objects. */
export type BodyBlock = { _type: string; _key: string; [k: string]: unknown };
export type Body = BodyBlock[];

export type GameSummary = {
  slug: string;
  title: string;
  shortTitle: string;
  kind: TopicKind;
};

export type CategorySummary = {
  slug: string;
  title: string;
  gameSlug: string;
};

export type Game = GameSummary & {
  description: string;
  platforms: string[];
  releaseDate?: string;
  developer?: string;
  heroImage?: Img;
  categories: (CategorySummary & { description?: string; count: number })[];
  hasMap: boolean;
  seo: Seo;
};

export type Category = CategorySummary & {
  description?: string;
  game: GameSummary;
  seo: Seo;
};

export type AuthorSummary = {
  slug: string;
  name: string;
  role?: string;
  image?: Img;
};

export type Author = AuthorSummary & {
  bio?: Body;
  shortBio?: string;
  sameAs: string[];
  expertise: string[];
};

export type ArticleCard = {
  slug: string;
  title: string;
  excerpt?: string;
  contentType: ContentType;
  mainImage?: Img;
  publishedAt: string;
  updatedAt?: string;
  game: GameSummary;
  category: CategorySummary;
  authors: AuthorSummary[];
};

export type Verification = {
  platform?: string;
  gameVersion?: string;
  testedAt?: string;
  notes?: string;
};

export type ChangeLogEntry = { date: string; note: string };

export type Article = Omit<ArticleCard, "authors"> & {
  quickAnswer?: string;
  /** Permanent id for l.gamelucia.com/{shortId} links. */
  shortId?: string;
  body: Body;
  verification?: Verification;
  changelog: ChangeLogEntry[];
  tags: string[];
  related: ArticleCard[];
  authors: (AuthorSummary & { shortBio?: string; sameAs: string[] })[];
  seo: Seo;
};

export type Page = {
  slug: string;
  title: string;
  intro?: string;
  body: Body;
  updatedAt?: string;
  seo: Seo;
};

export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  emails: { editorial?: string; corrections?: string; advertising?: string };
  social: { label: string; url: string }[];
  defaultOgImage?: Img;
  ads: { disabledSlots: string[] };
};

export type MarkerCategory = { slug: string; title: string; iconKey?: string };

export type MapMarker = {
  slug: string;
  title: string;
  /** Normalised 0–1 coordinates on the map image, origin top-left. */
  x: number;
  y: number;
  region?: string;
  description?: string;
  category: MarkerCategory;
  verified: boolean;
  verifiedAt?: string;
  related: ArticleCard[];
};

export type GameMap = {
  title: string;
  description?: string;
  game: GameSummary;
  image?: Img;
  regions: string[];
  categories: MarkerCategory[];
  markers: MapMarker[];
};

export type SearchFilters = { q: string; game?: string; type?: ContentType };

export type SitemapEntry = { path: string; lastModified?: string; /** Absolute image URLs on the page, for the image sitemap. */ images?: string[] };
