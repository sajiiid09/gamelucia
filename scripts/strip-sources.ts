/**
 * One-off content migration: removes article sources from Sanity.
 *
 *   npx sanity exec scripts/strip-sources.ts --with-user-token -- --file=/abs/replacements.json --dry-run
 *   npx sanity exec scripts/strip-sources.ts --with-user-token -- --file=/abs/replacements.json
 *
 * - unsets `sources` on every article (published and drafts)
 * - applies text rewrites from the JSON file: [{ slug, key, old, new }], where key is a
 *   body block _key or "excerpt" / "quickAnswer"; each `old` must match exactly once
 * - drops any table column titled "Reported by"
 * - removes the "with the source for every step/claim" taglines from settings, authors, games and categories
 *
 * Patches (not replaces) each document with ifRevisionId, so concurrent Studio edits fail
 * loudly instead of being overwritten.
 */
import { readFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";

type Rewrite = { slug: string; key: string; old: string; new: string };
type Doc = { _id: string; _rev: string; slug?: { current?: string }; body?: Block[]; excerpt?: string; quickAnswer?: string; sources?: unknown[] };
type Block = { _key: string; _type: string; [k: string]: unknown };

const DRY = process.argv.includes("--dry-run");
const FILE = process.argv.find((a) => a.startsWith("--file="))?.slice(7);
const TAGLINES = [", with the source behind every step.", ", with the source for every step.", ", with the source for every claim."];
const untag = (v?: string) => (v && TAGLINES.some((t) => v.includes(t)) ? TAGLINES.reduce((acc, t) => acc.replace(t, "."), v) : undefined);
const SKIP = new Set(["_key", "_type", "_ref", "asset", "videoId", "uploadDate", "marks", "style", "listItem", "markDefs"]);
const client = getCliClient({ apiVersion: "2025-02-19" });

/** Replace `old` inside any string under `node`; returns the number of strings changed. */
function rewrite(node: unknown, old: string, next: string): number {
  let hits = 0;
  if (Array.isArray(node)) {
    node.forEach((v, i) => {
      if (typeof v === "string") {
        if (v.includes(old)) {
          node[i] = v.replace(old, next);
          hits++;
        }
      } else hits += rewrite(v, old, next);
    });
  } else if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    for (const [k, v] of Object.entries(o)) {
      if (SKIP.has(k)) continue;
      if (typeof v === "string") {
        if (v.includes(old)) {
          o[k] = v.replace(old, next);
          hits++;
        }
      } else hits += rewrite(v, old, next);
    }
  }
  return hits;
}

async function main() {
  const rewrites: Rewrite[] = FILE ? JSON.parse(readFileSync(FILE, "utf8")) : [];
  const docs = await client.fetch<Doc[]>(`*[_type == "article"]{ _id, _rev, slug, body, excerpt, quickAnswer, sources }`);
  const failures: string[] = [];
  const tx = client.transaction();

  for (const doc of docs) {
    const slug = doc.slug?.current ?? doc._id;
    const isDraft = doc._id.startsWith("drafts.");
    const body = structuredClone(doc.body ?? []);
    const fields: Record<string, unknown> = {};
    let edits = 0;

    for (const r of rewrites.filter((x) => x.slug === slug)) {
      if (r.key === "excerpt" || r.key === "quickAnswer") {
        const v = (fields[r.key] as string | undefined) ?? doc[r.key] ?? "";
        if (v.split(r.old).length - 1 === 1) {
          fields[r.key] = v.replace(r.old, r.new);
          edits++;
        }
        else if (!isDraft) failures.push(`${slug} ${r.key}: ${r.old.slice(0, 60)}`);
        continue;
      }
      const block = body.find((b) => b._key === r.key);
      const n = block ? rewrite(block, r.old, r.new) : 0;
      if (n === 1) edits++;
      else if (!isDraft) failures.push(`${slug} ${r.key} (${n} matches): ${r.old.slice(0, 60)}`);
    }

    for (const b of body) {
      if (b._type !== "dataTable") continue;
      const cols = b.columns as string[] | undefined;
      const i = cols?.indexOf("Reported by") ?? -1;
      if (i < 0) continue;
      b.columns = cols!.filter((_, j) => j !== i);
      for (const row of (b.rows as { cells: string[] }[]) ?? []) row.cells = row.cells.filter((_, j) => j !== i);
      edits++;
    }

    if (edits) fields.body = body;
    const hasSources = Array.isArray(doc.sources);
    if (!edits && !hasSources) continue;
    console.log(`${isDraft ? "draft " : ""}${slug}: ${edits} text edits${hasSources ? `, unset ${doc.sources!.length} sources` : ""}`);
    let p = client.patch(doc._id).ifRevisionId(doc._rev);
    if (Object.keys(fields).length) p = p.set(fields);
    if (hasSources) p = p.unset(["sources"]);
    tx.patch(p);
  }

  const others = await client.fetch<{ _id: string; _rev: string; description?: string; shortBio?: string }[]>(
    `*[_type in ["siteSettings", "author", "game", "category"] && (description match "source*" || shortBio match "source*")]{ _id, _rev, description, shortBio }`,
  );
  for (const d of others) {
    const set: Record<string, string> = {};
    const desc = untag(d.description);
    const bio = untag(d.shortBio);
    if (desc) set.description = desc;
    if (bio) set.shortBio = bio;
    if (!Object.keys(set).length) continue;
    console.log(`${d._id}: remove tagline from ${Object.keys(set).join(", ")}`);
    tx.patch(client.patch(d._id).ifRevisionId(d._rev).set(set));
  }

  if (failures.length) {
    console.error(`\n${failures.length} rewrites did not match exactly once:\n${failures.join("\n")}`);
    process.exitCode = 1;
    return;
  }
  if (DRY) return console.log("\nDry run: nothing written.");
  await tx.commit({ visibility: "async" });
  console.log("\nCommitted.");
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
