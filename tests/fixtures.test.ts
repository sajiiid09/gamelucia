import { describe, expect, it } from "vitest";
import { fixtureArticle, fixtureCards } from "@/lib/content/fixtures";

describe("fixtures", () => {
  it("label every sample article so it can never pass as real content", () => {
    for (const c of fixtureCards) expect(c.title.startsWith("Sample")).toBe(true);
  });

  it("resolve full articles with unique slugs", () => {
    const slugs = fixtureCards.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(fixtureArticle(slugs[0])?.body.length).toBeGreaterThan(0);
    expect(fixtureArticle("missing")).toBeNull();
  });
});
