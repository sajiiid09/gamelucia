import { describe, expect, it } from "vitest";
import { articleLd, breadcrumbLd, videoLd } from "@/lib/seo/jsonld";
import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "s",
  title: "T",
  excerpt: "E",
  contentType: "guide",
  publishedAt: "2026-12-01T00:00:00Z",
  game: { slug: "gta-6", title: "Grand Theft Auto VI", shortTitle: "GTA VI", kind: "game" },
  category: { slug: "missions", title: "Missions", gameSlug: "gta-6" },
  authors: [{ slug: "a", name: "A", sameAs: [] }],
  body: [],
  changelog: [],
  tags: [],
  related: [],
  seo: {},
};

describe("json-ld", () => {
  it("builds an Article with modified date falling back to published", () => {
    const ld = articleLd(article);
    expect(ld["@type"]).toBe("Article");
    expect(ld.dateModified).toBe(article.publishedAt);
    expect(ld).not.toHaveProperty("image");
    expect(ld).not.toHaveProperty("citation");
  });

  it("uses NewsArticle for news", () => {
    expect(articleLd({ ...article, contentType: "news" })["@type"]).toBe("NewsArticle");
  });

  it("types the subject by topic kind", () => {
    const about = (kind: "game" | "film" | "show") => (articleLd({ ...article, game: { ...article.game, kind } }).about as { "@type": string })["@type"];
    expect([about("game"), about("film"), about("show")]).toEqual(["VideoGame", "Movie", "TVSeries"]);
  });

  it("omits VideoObject without an upload date", () => {
    expect(videoLd({ videoId: "QdBZY2fkU-0", title: "T" })).toBeNull();
    expect(videoLd({ videoId: "QdBZY2fkU-0", title: "T", uploadDate: "2023-12-05" })?.["@type"]).toBe("VideoObject");
  });

  it("numbers breadcrumb positions from 1", () => {
    const ld = breadcrumbLd([{ name: "Home", path: "/" }, { name: "GTA VI", path: "/games/gta-6" }]);
    expect((ld.itemListElement as { position: number }[]).map((i) => i.position)).toEqual([1, 2]);
  });
});
