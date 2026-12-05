import { describe, expect, it } from "vitest";
import { fixtureArticle, fixtureCards } from "@/lib/content/fixtures";
import { SEED_ARTICLES } from "@/lib/content/seed";

describe("seed content", () => {
  it("has unique slugs and resolves full articles", () => {
    const slugs = fixtureCards.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(fixtureArticle(slugs[0])?.body.length).toBeGreaterThan(0);
    expect(fixtureArticle("missing")).toBeNull();
  });

  it("cites at least one source per article and keeps excerpts within the CMS limit", () => {
    for (const a of SEED_ARTICLES) {
      expect(a.sources.length).toBeGreaterThan(0);
      expect(a.excerpt.length).toBeLessThanOrEqual(200);
      expect(a.title.length).toBeLessThanOrEqual(110);
      expect(a.quickAnswer.length).toBeLessThanOrEqual(420);
      if (a.seoTitle) expect(a.seoTitle.length, a.slug).toBeLessThanOrEqual(70);
    }
  });

  it("only links internally to articles that exist", () => {
    const paths = new Set(fixtureCards.map((c) => `/games/${c.game.slug}/${c.category.slug}/${c.slug}`));
    for (const a of SEED_ARTICLES) {
      const hrefs = a.body.flatMap((b) => ((b.markDefs as { href: string }[] | undefined) ?? []).map((m) => m.href));
      for (const h of hrefs.filter((x) => x.startsWith("/games/"))) expect(paths.has(h), `${a.slug} → ${h}`).toBe(true);
    }
  });

  it("uses unique block keys within each article", () => {
    for (const a of SEED_ARTICLES) {
      const keys = a.body.map((b) => b._key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
});
