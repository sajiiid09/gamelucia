/**
 * Gives every article without a short link a unique id. Safe to re-run: it only
 * touches articles whose published version has no shortId, and never changes
 * an existing id.
 *
 *   npx sanity exec scripts/short-links-backfill.ts --with-user-token -- --dry-run
 *   npx sanity exec scripts/short-links-backfill.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { generateShortId } from "../lib/short-links";

const DRY = process.argv.includes("--dry-run");
const client = getCliClient({ apiVersion: "2025-02-19" });

async function main() {
  const taken = new Set(await client.fetch<string[]>(`*[_type == "article" && defined(shortId)].shortId`));
  const missing = await client.fetch<{ _id: string; slug?: string; hasDraft: boolean }[]>(
    `*[_type == "article" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && !defined(shortId)]{
      _id, "slug": slug.current, "hasDraft": defined(*[_id == "drafts." + ^._id][0]._id)
    }`,
  );
  console.log(`${missing.length} published articles need a short link${DRY ? " (dry run)" : ""}.`);
  if (!missing.length) return;

  const tx = client.transaction();
  for (const a of missing) {
    let id = generateShortId();
    while (taken.has(id)) id = generateShortId();
    taken.add(id);
    console.log(`  ${id}  ${a.slug ?? a._id}`);
    tx.patch(a._id, (p) => p.setIfMissing({ shortId: id }));
    if (a.hasDraft) tx.patch(`drafts.${a._id}`, (p) => p.setIfMissing({ shortId: id }));
  }
  if (DRY) return;
  const res = await tx.commit();
  console.log(`Committed transaction ${res.transactionId}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
