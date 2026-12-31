import { describe, expect, it } from "vitest";
import type { ArticleCard } from "@/lib/content/types";
import { mixStories } from "@/lib/story-queue";

const card = (slug: string, game: string, category: string, day: number): ArticleCard => ({
  slug,
  title: slug,
  contentType: "guide",
  publishedAt: `2026-12-${String(day).padStart(2, "0")}T00:00:00Z`,
  game: { slug: game, title: game, shortTitle: game, kind: "game" },
  category: { slug: category, title: category, gameSlug: game },
  authors: [],
});

const all = [
  card("g1", "gta-6", "news", 20),
  card("g2", "gta-6", "news", 19),
  card("g3", "gta-6", "vehicles", 18),
  card("g4", "gta-6", "guides", 17),
  card("d1", "dune", "news", 5),
  card("v1", "valorant", "news", 1),
];

describe("mixStories", () => {
  it("leaves out the current story and never repeats one", () => {
    const slugs = mixStories(all[0], all).map((a) => a.slug);
    expect(slugs).not.toContain("g1");
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toHaveLength(5);
  });

  it("changes topic first, then rotates sections", () => {
    expect(mixStories(all[0], all).map((a) => a.slug)).toEqual(["d1", "v1", "g3", "g4", "g2"]);
  });

  it("respects the limit and handles an empty list", () => {
    expect(mixStories(all[0], all, 2)).toHaveLength(2);
    expect(mixStories(all[0], [all[0]])).toEqual([]);
  });
});
