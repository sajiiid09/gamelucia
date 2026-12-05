/**
 * DEV / PREVIEW ONLY. Labelled sample content used when no Sanity project is
 * configured, so layouts can be designed and tested at realistic density.
 *
 * Rules: no gameplay claims, no invented mission names, numbers or locations.
 * Every title says "Sample" and the site shows a banner and noindex while
 * fixtures are active (see lib/env.ts → useFixtures).
 *
 * Images are official GTA VI press art (© Rockstar Games), used here at the
 * owner's discretion for layout testing only.
 */
import type {
  Article,
  ArticleCard,
  Author,
  Body,
  CategorySummary,
  ContentType,
  Game,
  GameMap,
  GameSummary,
  Img,
  SiteSettings,
} from "./types";

let key = 0;
const k = () => `fx${++key}`;
function p(text: string): Body[number] {
  return { _type: "block", _key: k(), style: "normal", markDefs: [], children: [{ _type: "span", _key: k(), text, marks: [] }] } as Body[number];
}
function h(level: "h2" | "h3", text: string): Body[number] {
  return { _type: "block", _key: k(), style: level, markDefs: [], children: [{ _type: "span", _key: k(), text, marks: [] }] } as Body[number];
}

const ROCKSTAR = { credit: "Rockstar Games (press art, sample use)", sourceUrl: "https://www.rockstargames.com/VI" };

const IMG: Record<string, Img> = {
  lucia: { src: "/fixtures/gta6-01.jpg", width: 1080, height: 1600, alt: "Key art of Lucia and Jason sitting on the bonnet of a car under palm trees at sunset", ...ROCKSTAR },
  roadside: { src: "/fixtures/gta6-03.jpg", width: 1920, height: 1080, alt: "Jason standing beside Lucia, who checks a phone while sitting on a red car bonnet", ...ROCKSTAR },
  pool: { src: "/fixtures/gta6-04.jpg", width: 1920, height: 768, alt: "A tattooed man floating on a pink inflatable in a tiled swimming pool", ...ROCKSTAR },
  club: { src: "/fixtures/gta6-05.jpg", width: 1920, height: 768, alt: "Two characters close together on a nightclub dance floor lit in violet", ...ROCKSTAR },
  skyline: { src: "/fixtures/gta6-06.jpg", width: 1920, height: 768, alt: "Illustrated pair leaning on a car with a pastel city skyline behind them", ...ROCKSTAR },
  heist: { src: "/fixtures/gta6-07.jpg", width: 1920, height: 768, alt: "Lucia and a masked partner in body armour inside a bank vault as banknotes fly", ...ROCKSTAR },
  collage: { src: "/fixtures/gta6-09.jpg", width: 1920, height: 1080, alt: "Grand Theft Auto VI collage artwork with characters, vehicles and the game logo", ...ROCKSTAR },
  sportscar: { src: "/fixtures/gta6-10.jpg", width: 1920, height: 1080, alt: "White sports car with red stripes parked outside a curved hotel tower", ...ROCKSTAR },
  boat: { src: "/fixtures/gta6-11.jpg", width: 1920, height: 1080, alt: "Speedboat crossing a bay at dusk in front of a lit city skyline", ...ROCKSTAR },
  stilthouse: { src: "/fixtures/gta6-12.jpg", width: 1920, height: 1080, alt: "Weathered stilt house by the water with a yellow muscle car and a motorbike outside", ...ROCKSTAR },
};

export const fixtureSettings: SiteSettings = {
  name: "GameLucia",
  tagline: "Game guides, tested and dated",
  description: "Walkthroughs, mission help and maps for the games people are playing now, starting with Grand Theft Auto VI.",
  emails: { editorial: "editorial@gamelucia.com", corrections: "corrections@gamelucia.com", advertising: "ads@gamelucia.com" },
  social: [],
  ads: { disabledSlots: [] },
};

const gta: GameSummary = { slug: "gta-6", title: "Grand Theft Auto VI", shortTitle: "GTA VI", kind: "game" };

const CATS: (CategorySummary & { description: string })[] = [
  { slug: "missions", title: "Missions", gameSlug: "gta-6", description: "Mission order, prerequisites and fixes for the points where players get stuck." },
  { slug: "walkthroughs", title: "Walkthroughs", gameSlug: "gta-6", description: "Step-by-step routes through story and side content, tested on current builds." },
  { slug: "vehicles", title: "Vehicles", gameSlug: "gta-6", description: "Where vehicles spawn, how to unlock them and how they compare." },
  { slug: "guides", title: "Guides", gameSlug: "gta-6", description: "Systems, money, settings and everything that is not a single mission." },
  { slug: "secrets", title: "Secrets", gameSlug: "gta-6", description: "Easter eggs and hidden locations we have found ourselves." },
];
const cat = (slug: string) => CATS.find((c) => c.slug === slug)!;

const editors: Author = {
  slug: "gamelucia-editors",
  name: "GameLucia Editors",
  role: "Editorial team",
  shortBio: "Sample author profile. Replace with real bylines in the studio before launch.",
  sameAs: [],
  expertise: ["Walkthroughs", "Open-world games"],
  bio: [p("This is a sample author profile used while the CMS is empty. Real author pages list experience, platforms played and how the author tests guides.")],
};

function sampleBody(kind: ContentType): Body {
  return [
    h("h2", "What this page is for"),
    p(
      `This is sample text that shows how a ${kind} is laid out on GameLucia. It makes no claims about the game. When the CMS is connected, editors replace it with tested instructions, their own screenshots and the platform and patch they played on.`,
    ),
    p("Paragraphs are set at a comfortable reading measure. Links, tables, steps and callouts are styled so that long guides stay easy to scan on a phone held in one hand while the game is running."),
    { _type: "callout", _key: k(), tone: "tip", title: "How callouts are used", text: "Callouts hold the one thing a reader must not miss, such as a point of no return or a missable item. Use them sparingly." },
    h("h2", "Before you start"),
    p("A real guide lists prerequisites here: story progress, items, time of day or anything else that changes the outcome."),
    {
      _type: "steps",
      _key: k(),
      title: "Example step list",
      items: [
        { _key: k(), title: "State the goal of the step", detail: "One action per step, written as an instruction." },
        { _key: k(), title: "Say where it happens", detail: "Name the place the way the game names it, and link the map marker when one exists." },
        { _key: k(), title: "Explain how to confirm it worked", detail: "Readers should know when to move on." },
      ],
    },
    h("h2", "Comparison table"),
    {
      _type: "dataTable",
      _key: k(),
      caption: "Sample table layout",
      columns: ["Column", "What goes here", "Source"],
      rows: [
        { _key: k(), cells: ["Name", "The in-game name", "Tested capture"] },
        { _key: k(), cells: ["Requirement", "Unlock or progress needed", "Tested capture"] },
        { _key: k(), cells: ["Notes", "Anything missable", "Editor"] },
      ],
    },
    h("h3", "Spoilers stay folded"),
    { _type: "spoiler", _key: k(), label: "Show sample spoiler", text: "Story details are hidden until the reader opens them." },
    h("h2", "Video"),
    p("Where motion adds information, a video sits next to the written steps. It loads only when the reader presses play."),
    { _type: "youtube", _key: k(), videoId: "QdBZY2fkU-0", title: "Grand Theft Auto VI Trailer 1 (Rockstar Games)", description: "First official trailer published by Rockstar Games.", uploadDate: "2023-12-05" },
    h("h2", "If something is different in your game"),
    p("Every guide ends with what changed and when, and with the sources used. If your game behaves differently, the corrections address in the footer goes straight to the editors."),
  ] as Body;
}

type Seed = { slug: string; title: string; excerpt: string; type: ContentType; cat: string; img: keyof typeof IMG; day: number; quick?: string };

const SEEDS: Seed[] = [
  { slug: "sample-mission-walkthrough-layout", title: "Sample: how a mission walkthrough is laid out", excerpt: "Placeholder walkthrough showing the quick answer, verification box, steps and table of contents.", type: "walkthrough", cat: "walkthroughs", img: "heist", day: 4, quick: "Sample quick answer. A real guide states the direct fix here in two or three sentences, then the steps below explain it." },
  { slug: "sample-mission-list-layout", title: "Sample: a mission list with progress notes", excerpt: "Shows how a long list of missions reads, with prerequisites and links to individual guides.", type: "list", cat: "missions", img: "roadside", day: 3, quick: "Sample quick answer for a list page: how the list is counted and when it was last checked." },
  { slug: "sample-vehicle-guide-layout", title: "Sample: vehicle location guide template", excerpt: "Template for a single-vehicle guide with spawn conditions, a comparison table and a map link.", type: "guide", cat: "vehicles", img: "sportscar", day: 2 },
  { slug: "sample-boats-comparison-layout", title: "Sample: comparing two vehicles side by side", excerpt: "How comparison pages are structured so readers can choose without reading every word.", type: "comparison", cat: "vehicles", img: "boat", day: 6 },
  { slug: "sample-beginner-guide-layout", title: "Sample: beginner guide structure", excerpt: "A guide covering a system rather than a mission, with callouts for things that are easy to miss.", type: "guide", cat: "guides", img: "skyline", day: 5 },
  { slug: "sample-hidden-location-layout", title: "Sample: hidden location write-up", excerpt: "How a secret or easter egg is documented with the capture, the route and the date it was found.", type: "explainer", cat: "secrets", img: "stilthouse", day: 8 },
  { slug: "sample-side-activity-layout", title: "Sample: side activity guide", excerpt: "Placeholder showing a shorter guide with a single step list and related links.", type: "guide", cat: "guides", img: "pool", day: 9 },
  { slug: "sample-story-recap-layout", title: "Sample: chapter recap with folded spoilers", excerpt: "A recap template where story details stay hidden until the reader asks for them.", type: "explainer", cat: "missions", img: "club", day: 10 },
  { slug: "sample-news-brief-layout", title: "Sample: short news brief", excerpt: "A brief news format with sources listed at the end.", type: "news", cat: "guides", img: "collage", day: 1 },
];

const base = Date.UTC(2026, 11, 5, 9, 0, 0);
const dayIso = (d: number) => new Date(base - d * 86_400_000).toISOString();

const authorSummary = { slug: editors.slug, name: editors.name, role: editors.role };

export const fixtureCards: ArticleCard[] = SEEDS.map((s) => ({
  slug: s.slug,
  title: s.title,
  excerpt: s.excerpt,
  contentType: s.type,
  mainImage: IMG[s.img],
  publishedAt: dayIso(s.day),
  updatedAt: s.day > 5 ? dayIso(s.day - 3) : undefined,
  game: gta,
  category: cat(s.cat),
  authors: [authorSummary],
}));

export function fixtureArticle(slug: string): Article | null {
  const card = fixtureCards.find((c) => c.slug === slug);
  const seed = SEEDS.find((s) => s.slug === slug);
  if (!card || !seed) return null;
  return {
    ...card,
    quickAnswer: seed.quick,
    body: sampleBody(seed.type),
    verification: { platform: "Sample: PS5", gameVersion: "Sample: patch number", testedAt: card.updatedAt ?? card.publishedAt, notes: "Sample verification note." },
    sources: [{ label: "Rockstar Games: Grand Theft Auto VI", url: "https://www.rockstargames.com/VI" }],
    changelog: card.updatedAt
      ? [
          { date: card.updatedAt.slice(0, 10), note: "Sample change: steps re-tested and one screenshot replaced." },
          { date: card.publishedAt.slice(0, 10), note: "First published." },
        ]
      : [{ date: card.publishedAt.slice(0, 10), note: "First published." }],
    tags: ["sample"],
    related: fixtureCards.filter((c) => c.slug !== slug && c.category.slug === card.category.slug).slice(0, 3),
    authors: [{ ...authorSummary, shortBio: editors.shortBio, sameAs: [] }],
    seo: {},
  };
}

export const fixtureGame: Game = {
  ...gta,
  description: "Grand Theft Auto VI is Rockstar Games' open-world crime game set in the state of Leonida. This hub collects our tested guides, mission help and maps.",
  platforms: ["PlayStation 5", "Xbox Series X|S"],
  releaseDate: "2026-11-19",
  developer: "Rockstar Games",
  heroImage: IMG.lucia,
  categories: CATS.map((c) => ({ ...c, count: fixtureCards.filter((a) => a.category.slug === c.slug).length })),
  hasMap: true,
  seo: {},
};

export const fixtureGames: GameSummary[] = [gta];
export const fixtureCategories = CATS;
export const fixtureAuthors: Author[] = [editors];

export const fixtureMap: GameMap = {
  title: "GTA VI map",
  description: "Verified locations from our guides. The interactive map is in development; until then every marker is listed here with a link to the guide that documents it.",
  game: gta,
  regions: ["Sample region A", "Sample region B"],
  categories: [
    { slug: "missions", title: "Mission starts", iconKey: "mission" },
    { slug: "vehicles", title: "Vehicles", iconKey: "vehicle" },
    { slug: "collectibles", title: "Collectibles", iconKey: "collectible" },
  ],
  markers: [
    { slug: "sample-marker-1", title: "Sample marker: mission start", x: 0.42, y: 0.61, region: "Sample region A", description: "Sample marker used to test the listing layout.", category: { slug: "missions", title: "Mission starts" }, verified: true, verifiedAt: "2026-12-01", related: [fixtureCards[0]] },
    { slug: "sample-marker-2", title: "Sample marker: vehicle spawn", x: 0.58, y: 0.33, region: "Sample region B", description: "Sample marker used to test the listing layout.", category: { slug: "vehicles", title: "Vehicles" }, verified: true, verifiedAt: "2026-12-02", related: [fixtureCards[2]] },
    { slug: "sample-marker-3", title: "Sample marker: hidden location", x: 0.21, y: 0.77, region: "Sample region A", description: "Sample marker used to test the listing layout.", category: { slug: "collectibles", title: "Collectibles" }, verified: true, verifiedAt: "2026-12-03", related: [fixtureCards[5]] },
  ],
};
