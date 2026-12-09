import { describe, expect, it } from "vitest";
import { fixtureArticle, fixtureCards, fixtureGame } from "@/lib/content/fixtures";

describe("local preview content", () => {
  it("resolves the sample article and returns null for an unknown slug", () => {
    expect(fixtureCards.map(({ slug }) => slug)).toEqual(["article-preview"]);
    expect(fixtureArticle("article-preview")?.body.length).toBeGreaterThan(0);
    expect(fixtureArticle("missing")).toBeNull();
  });

  it("counts the sample under its category", () => {
    const { category } = fixtureCards[0];
    expect(fixtureGame.categories.find(({ slug }) => slug === category.slug)?.count).toBe(1);
  });
});
