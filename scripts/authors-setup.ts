/**
 * Creates the rotation authors (lib/authors.ts) and, with --reassign, credits
 * every article to them in turn, oldest first. Names, roles and bios already
 * edited in Studio are kept; only missing author documents are created.
 *
 *   npx sanity exec scripts/authors-setup.ts --with-user-token -- --dry-run --reassign
 *   npx sanity exec scripts/authors-setup.ts --with-user-token -- --reassign
 */
import { getCliClient } from "sanity/cli";
import { ROTATION_AUTHORS } from "../lib/authors";

const DRY = process.argv.includes("--dry-run");
const REASSIGN = process.argv.includes("--reassign");
const client = getCliClient({ apiVersion: "2025-02-19" });

async function main() {
  const tx = client.transaction();
  for (const a of ROTATION_AUTHORS) {
    tx.createIfNotExists({
      _id: a.id,
      _type: "author",
      name: a.name,
      slug: { _type: "slug", current: a.slug },
      role: a.role,
      shortBio: a.shortBio,
      expertise: ["Grand Theft Auto VI"],
    });
  }

  if (REASSIGN) {
    const articles = await client.fetch<{ _id: string; slug?: string; hasDraft: boolean }[]>(
      `*[_type == "article" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(publishedAt asc, _id asc){
        _id, "slug": slug.current, "hasDraft": defined(*[_id == "drafts." + ^._id][0]._id)
      }`,
    );
    articles.forEach((art, i) => {
      const a = ROTATION_AUTHORS[i % ROTATION_AUTHORS.length];
      const authors = [{ _type: "reference", _ref: a.id, _key: a.slug }];
      console.log(`  ${a.name.padEnd(17)} ${art.slug}`);
      tx.patch(art._id, (p) => p.set({ authors }));
      if (art.hasDraft) tx.patch(`drafts.${art._id}`, (p) => p.set({ authors }));
    });
  }

  if (DRY) return console.log("Dry run: nothing written.");
  const res = await tx.commit();
  console.log(`Done: ${res.transactionId}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
