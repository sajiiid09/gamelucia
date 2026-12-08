/**
 * Writes the launch content (lib/content/seed) to Sanity: the GTA 6 game,
 * its categories, the staff author and every article, with images uploaded.
 *
 *   npx sanity login                                         # once
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token # publish
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token -- --dry-run
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token -- --only=slug-a,slug-b
 *
 * --only writes just those articles (and their images) and leaves the game,
 * categories, author and every other article untouched, so Studio edits survive.
 *
 * Idempotent: document ids are deterministic and createOrReplace is used, so
 * running it again updates the same documents. Images dedupe by content hash.
 * Documents are written as published (not drafts); the revalidate webhook then
 * refreshes the live site.
 */
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import {
  MEDIA,
  SEED_ARTICLES,
  seedAuthor,
  seedCategories,
  seedGame,
  seedGameFull,
} from "../lib/content/seed";
import type { Img } from "../lib/content/types";

const DRY = process.argv.includes("--dry-run");
const ONLY = process.argv
  .find((a) => a.startsWith("--only="))
  ?.slice(7)
  .split(",")
  .filter(Boolean);
const client = getCliClient({ apiVersion: "2025-02-19" });

const id = {
  game: `game-${seedGame.slug}`,
  category: (slug: string) => `category-${seedGame.slug}-${slug}`,
  author: `author-${seedAuthor.slug}`,
  article: (slug: string) => `article-${slug}`,
};
const ref = (_ref: string, key?: string) => ({
  _type: "reference",
  _ref,
  ...(key ? { _key: key } : {}),
});
const slug = (current: string) => ({ _type: "slug", current });

const assetIds = new Map<string, string>();
async function uploadImage(src: string): Promise<string> {
  const hit = assetIds.get(src);
  if (hit) return hit;
  if (DRY) {
    assetIds.set(src, `image-dry-${assetIds.size}`);
    return assetIds.get(src)!;
  }
  const file = path.join(process.cwd(), "public", src);
  const asset = await client.assets.upload("image", createReadStream(file), {
    filename: path.basename(file),
  });
  assetIds.set(src, asset._id);
  console.log(`  image ${path.basename(file)} → ${asset._id}`);
  return asset._id;
}

async function imageField(img: Img, extra: Record<string, unknown> = {}) {
  const assetId = await uploadImage(img.src);
  return {
    _type: "imageWithAlt",
    asset: ref(assetId),
    alt: img.alt,
    ...(img.caption ? { caption: img.caption } : {}),
    ...(img.credit ? { credit: img.credit } : {}),
    ...(img.sourceUrl ? { sourceUrl: img.sourceUrl } : {}),
    ...extra,
  };
}

/** Drop undefined values so Sanity documents stay clean. */
function clean<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

async function main() {
  console.log(
    DRY
      ? "Dry run: nothing will be written."
      : `Writing to ${client.config().projectId}/${client.config().dataset}`,
  );

  const articles = ONLY
    ? SEED_ARTICLES.filter((a) => ONLY.includes(a.slug))
    : SEED_ARTICLES;
  if (ONLY && articles.length !== ONLY.length)
    throw new Error(
      `Unknown slug in --only: ${ONLY.filter((s) => !articles.some((a) => a.slug === s)).join(", ")}`,
    );

  // Upload images up front so failures happen before any document changes.
  if (!ONLY) for (const img of Object.values(MEDIA)) await uploadImage(img.src);

  const docs: Record<string, unknown>[] = [];
  if (!ONLY) {
    docs.push({
      _id: id.author,
      _type: "author",
      name: seedAuthor.name,
      slug: slug(seedAuthor.slug),
      role: seedAuthor.role,
      shortBio: seedAuthor.shortBio,
      expertise: seedAuthor.expertise,
    });

    for (const c of seedCategories) {
      docs.push({
        _id: id.category(c.slug),
        _type: "category",
        title: c.title,
        slug: slug(c.slug),
        game: ref(id.game),
        description: c.description,
      });
    }

    docs.push({
      _id: id.game,
      _type: "game",
      title: seedGame.title,
      shortTitle: seedGame.shortTitle,
      slug: slug(seedGame.slug),
      kind: seedGame.kind,
      description: seedGameFull.description,
      platforms: seedGameFull.platforms,
      releaseDate: seedGameFull.releaseDate,
      developer: seedGameFull.developer,
      heroImage: await imageField(MEDIA.keyArt),
      categories: seedCategories.map((c) => ref(id.category(c.slug), c.slug)),
      featuredArticles: [
        "rare-cars-locations",
        "vanessas-growler-missable-garage",
        "presidential-tank-secret-bunker",
        "gta-6-vs-gta-5-physics",
      ].map((s) => ref(id.article(s), s)),
    });
  }

  for (const a of articles) {
    const body = await Promise.all(
      a.body.map(async (b) => {
        if (b._type !== "imageWithAlt") return b;
        const { _key, src, alt, width, height, caption, credit, sourceUrl } =
          b as unknown as Img & { _key: string };
        void width;
        void height;
        return imageField(
          { src, alt, width: 0, height: 0, caption, credit, sourceUrl },
          { _key },
        );
      }),
    );
    docs.push({
      _id: id.article(a.slug),
      _type: "article",
      title: a.title,
      slug: slug(a.slug),
      game: ref(id.game),
      category: ref(id.category(a.category)),
      contentType: a.contentType,
      quickAnswer: a.quickAnswer,
      excerpt: a.excerpt,
      mainImage: await imageField(a.mainImage),
      body,
      authors: [ref(id.author, "staff")],
      publishedAt: a.publishedAt,
      sources: a.sources.map((s, i) => ({
        _type: "source",
        _key: `s${i}`,
        ...s,
      })),
      changelog: [
        {
          _type: "change",
          _key: "c0",
          date: a.publishedAt.slice(0, 10),
          note: "First published.",
        },
      ],
      tags: a.tags,
      seo: {
        _type: "seo",
        ...(a.seoTitle ? { title: a.seoTitle } : {}),
        ...(a.seoDescription ? { description: a.seoDescription } : {}),
      },
    });
  }

  console.log(
    ONLY
      ? `${docs.length} articles: ${ONLY.join(", ")}`
      : `${docs.length} documents: 1 game, ${seedCategories.length} categories, 1 author, ${articles.length} articles.`,
  );
  if (DRY) {
    for (const d of docs) console.log(`  ${d._type} ${d._id}`);
    return;
  }

  const tx = client.transaction();
  for (const d of docs)
    tx.createOrReplace(clean(d) as { _id: string; _type: string });
  const res = await tx.commit();
  console.log(`Committed transaction ${res.transactionId}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
