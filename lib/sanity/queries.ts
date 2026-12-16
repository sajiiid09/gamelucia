import { defineQuery } from "next-sanity";

/* Shared projections. Each one resolves to a type in lib/content/types.ts. */
const IMG = `{
  "src": asset->url,
  "alt": coalesce(alt, ""),
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  caption,
  credit,
  sourceUrl,
  "lqip": asset->metadata.lqip
}`;
const img = (field: string) => `select(defined(${field}.asset) => ${field}${IMG})`;

const SEO = `"seo": {
  "title": seo.title,
  "description": seo.description,
  "canonical": seo.canonical,
  "noindex": coalesce(seo.noindex, false),
  "ogImage": ${img("seo.ogImage")}
}`;

const GAME_SUMMARY = `{ "slug": slug.current, title, shortTitle, "kind": coalesce(kind, "game") }`;
const CATEGORY_SUMMARY = `{ "slug": slug.current, title, "gameSlug": game->slug.current }`;
const AUTHOR_SUMMARY = `{ "slug": slug.current, name, role, "image": ${img("image")} }`;

const PUBLISHED = `!(_id in path("drafts.**")) && defined(slug.current) && publishedAt <= now()`;

const CARD = `{
  "slug": slug.current,
  title,
  excerpt,
  "contentType": coalesce(contentType, "guide"),
  "mainImage": ${img("mainImage")},
  publishedAt,
  updatedAt,
  "game": game->${GAME_SUMMARY},
  "category": category->${CATEGORY_SUMMARY},
  "authors": coalesce(authors[]->${AUTHOR_SUMMARY}, [])
}`;

const BODY = `body[]{
  ...,
  _type == "imageWithAlt" => ${IMG.replace("{", "{ _type, _key,")},
  markDefs[]{ ... }
}`;

export const siteSettingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
  name, tagline, description,
  "emails": coalesce(emails, {}),
  "social": coalesce(social, []),
  "defaultOgImage": ${img("defaultOgImage")},
  "ads": { "disabledSlots": coalesce(disabledAdSlots, []) }
}`);

export const gamesQuery = defineQuery(`*[_type == "game" && defined(slug.current)] | order(title asc) ${GAME_SUMMARY}`);

export const gameQuery = defineQuery(`*[_type == "game" && slug.current == $game][0]{
  ...${GAME_SUMMARY},
  description,
  "platforms": coalesce(platforms, []),
  releaseDate,
  developer,
  "heroImage": ${img("heroImage")},
  "categories": coalesce(categories[]->{
    ...${CATEGORY_SUMMARY},
    description,
    "count": count(*[_type == "article" && references(^._id) && ${PUBLISHED}])
  }, []),
  "hasMap": count(*[_type == "gameMap" && references(^._id)]) > 0,
  ${SEO}
}`);

export const categoryQuery = defineQuery(`*[_type == "category" && slug.current == $category && game->slug.current == $game][0]{
  ...${CATEGORY_SUMMARY},
  description,
  "game": game->${GAME_SUMMARY},
  ${SEO}
}`);

export const articlesQuery = defineQuery(`*[_type == "article" && ${PUBLISHED}
  && (!defined($game) || game->slug.current == $game)
  && (!defined($category) || category->slug.current == $category)
  && (!defined($author) || $author in authors[]->slug.current)
] | order(publishedAt desc) [$offset...$end] ${CARD}`);

export const articlesCountQuery = defineQuery(`count(*[_type == "article" && ${PUBLISHED}
  && (!defined($game) || game->slug.current == $game)
  && (!defined($category) || category->slug.current == $category)
])`);

export const featuredQuery = defineQuery(`*[_type == "game" && slug.current == $game][0].featuredArticles[]->${CARD}`);

export const articleQuery = defineQuery(`*[_type == "article" && ${PUBLISHED}
  && slug.current == $slug && game->slug.current == $game && category->slug.current == $category][0]{
  ...${CARD},
  quickAnswer,
  shortId,
  "body": coalesce(${BODY}, []),
  verification,
  "changelog": coalesce(changelog | order(date desc), []),
  "tags": coalesce(tags, []),
  "authors": coalesce(authors[]->{ ...${AUTHOR_SUMMARY}, shortBio, "sameAs": coalesce(sameAs, []) }, []),
  "related": coalesce(related[]->${CARD}, []),
  "fallbackRelated": *[_type == "article" && ${PUBLISHED} && category._ref == ^.category._ref && _id != ^._id] | order(publishedAt desc) [0...6] ${CARD},
  ${SEO}
}`);

export const articleParamsQuery = defineQuery(`*[_type == "article" && ${PUBLISHED} && defined(game->slug.current) && defined(category->slug.current)] | order(publishedAt desc) [0...500]{
  "game": game->slug.current, "category": category->slug.current, "slug": slug.current
}`);

export const categoryParamsQuery = defineQuery(`*[_type == "category" && defined(slug.current) && defined(game->slug.current)]{
  "game": game->slug.current, "category": slug.current
}`);

export const authorQuery = defineQuery(`*[_type == "author" && slug.current == $slug][0]{
  ...${AUTHOR_SUMMARY},
  shortBio,
  "bio": coalesce(bio, []),
  "sameAs": coalesce(sameAs, []),
  "expertise": coalesce(expertise, [])
}`);

export const authorSlugsQuery = defineQuery(`*[_type == "author" && defined(slug.current)].slug.current`);

export const pageQuery = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
  "slug": slug.current, title, intro, "body": coalesce(body, []), "updatedAt": _updatedAt, ${SEO}
}`);

export const searchQuery = defineQuery(`*[_type == "article" && ${PUBLISHED}
  && (!defined($game) || game->slug.current == $game)
  && (!defined($type) || contentType == $type)
  && [title, excerpt, quickAnswer, pt::text(body), array::join(coalesce(tags, []), " ")] match text::query($q)
] | score(boost(title match text::query($q), 3), boost(excerpt match text::query($q), 2)) | order(_score desc, publishedAt desc) [0...30] ${CARD}`);

export const gameMapQuery = defineQuery(`*[_type == "gameMap" && game->slug.current == $game][0]{
  title, description, "game": game->${GAME_SUMMARY},
  "image": ${img("image")},
  "regions": coalesce(regions, []),
  "categories": *[_type == "markerCategory" && game->slug.current == $game] | order(title asc){ "slug": slug.current, title, iconKey },
  "markers": *[_type == "mapMarker" && map._ref == ^._id && verified == true] | order(title asc){
    "slug": slug.current, title, x, y, region, description, verified, verifiedAt,
    "category": category->{ "slug": slug.current, title, iconKey },
    "related": coalesce(related[]->${CARD}, [])
  }
}`);

export const sitemapQuery = defineQuery(`{
  "articles": *[_type == "article" && ${PUBLISHED} && seo.noindex != true]{
    "path": "/games/" + game->slug.current + "/" + category->slug.current + "/" + slug.current,
    "lastModified": coalesce(updatedAt, publishedAt),
    "images": array::compact([mainImage.asset->url] + body[_type == "imageWithAlt"].asset->url)
  },
  "games": *[_type == "game" && defined(slug.current)]{ "path": "/games/" + slug.current, "lastModified": _updatedAt, "hasMap": count(*[_type == "gameMap" && references(^._id)]) > 0 },
  "categories": *[_type == "category" && defined(slug.current)]{ "path": "/games/" + game->slug.current + "/" + slug.current, "lastModified": _updatedAt },
  "authors": *[_type == "author" && defined(slug.current) && count(*[_type == "article" && references(^._id)]) > 0]{ "path": "/authors/" + slug.current, "lastModified": _updatedAt },
  "pages": *[_type == "page" && defined(slug.current) && seo.noindex != true]{ "path": "/" + slug.current, "lastModified": _updatedAt }
}`);

/** Short-link lookup: only published articles resolve, so drafts and deletions 404. */
export const shortLinkTargetQuery = defineQuery(`*[_type == "article" && shortId == $id && ${PUBLISHED} && defined(game->slug.current) && defined(category->slug.current)][0]{
  "slug": slug.current,
  "path": "/games/" + game->slug.current + "/" + category->slug.current + "/" + slug.current
}`);
