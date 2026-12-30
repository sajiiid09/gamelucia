/**
 * Schema.org builders. They only emit fields backed by real CMS data:
 * a missing value is omitted, never invented.
 */
import type { Article, Author, Img, SiteSettings, TopicKind, YouTubeVideo } from "@/lib/content/types";
import { absoluteUrl, articleHref, authorHref } from "@/lib/urls";

type Json = Record<string, unknown>;

const ORG_ID = () => absoluteUrl("/#organization");
const SITE_ID = () => absoluteUrl("/#website");

/** Schema.org type of the work an article is about. */
const WORK_TYPE: Record<TopicKind, string> = { game: "VideoGame", film: "Movie", show: "TVSeries" };

const imageObject = (img?: Img) => (img ? { "@type": "ImageObject", url: absoluteUrl(img.src), width: img.width, height: img.height } : undefined);

export function organizationLd(s: SiteSettings): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID(),
    name: s.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
    ...(s.social.length ? { sameAs: s.social.map((x) => x.url) } : {}),
    ...(s.emails.editorial ? { email: s.emails.editorial } : {}),
  };
}

export function websiteLd(s: SiteSettings): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID(),
    name: s.name,
    url: absoluteUrl("/"),
    description: s.description,
    publisher: { "@id": ORG_ID() },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function articleLd(a: Article): Json {
  const url = absoluteUrl(articleHref(a));
  const isNews = a.contentType === "news";
  return {
    "@context": "https://schema.org",
    "@type": isNews ? "NewsArticle" : "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: a.title,
    description: a.seo.description || a.excerpt,
    ...(a.mainImage ? { image: [absoluteUrl(a.mainImage.src)] } : {}),
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    author: a.authors.map((p) => ({
      "@type": "Person",
      name: p.name,
      url: absoluteUrl(authorHref(p.slug)),
      ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
    })),
    publisher: { "@id": ORG_ID() },
    isPartOf: { "@id": SITE_ID() },
    articleSection: a.category.title,
    about: { "@type": WORK_TYPE[a.game.kind] ?? WORK_TYPE.game, name: a.game.title },
    ...(a.tags.length ? { keywords: a.tags.join(", ") } : {}),
    inLanguage: "en-US",
  };
}

/** Google requires name, thumbnailUrl and uploadDate; skip the object when any is missing. */
export function videoLd(v: YouTubeVideo): Json | null {
  if (!v.videoId || !v.title || !v.uploadDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description || v.title,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`],
    uploadDate: v.uploadDate,
    ...(v.duration ? { duration: v.duration } : {}),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
  };
}

export function personLd(a: Author): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: a.name,
      url: absoluteUrl(authorHref(a.slug)),
      ...(a.role ? { jobTitle: a.role } : {}),
      ...(a.shortBio ? { description: a.shortBio } : {}),
      ...(a.image ? { image: imageObject(a.image) } : {}),
      ...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
      ...(a.expertise.length ? { knowsAbout: a.expertise } : {}),
      worksFor: { "@id": ORG_ID() },
    },
  };
}

export function collectionLd(name: string, path: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    isPartOf: { "@id": SITE_ID() },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(it.path), name: it.name })),
    },
  };
}
