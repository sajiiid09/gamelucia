/**
 * Article authors and the rotation new articles follow. New articles go to the
 * rotation author with the fewest published articles, ties broken by the order
 * below, so publishing cycles Samir → Mastuba → Sajid and stays balanced.
 */
export type RotationAuthor = { id: string; slug: string; name: string; role: string; shortBio: string };

export const ROTATION_AUTHORS: RotationAuthor[] = [
  {
    id: "author-samir-vamp",
    slug: "samir-vamp",
    name: "Samir Vamp",
    role: "Writer",
    shortBio: "Samir Vamp writes GameLucia's Grand Theft Auto VI guides, secrets and news.",
  },
  {
    id: "author-mastuba-tabassum",
    slug: "mastuba-tabassum",
    name: "Mastuba Tabassum",
    role: "Writer",
    shortBio: "Mastuba Tabassum writes GameLucia's Grand Theft Auto VI guides, secrets and news.",
  },
  {
    id: "author-sajid-mahmud",
    slug: "sajid-mahmud",
    name: "Sajid Mahmud",
    role: "Writer",
    shortBio: "Sajid Mahmud writes GameLucia's Grand Theft Auto VI guides, secrets and news.",
  },
];

/** GROQ: published article count per rotation author. */
export const ROTATION_COUNTS_QUERY = `*[_id in $ids]{ _id, "count": count(*[_type == "article" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && references(^._id)]) }`;

/** Next author id given published counts. `extra` adds pending assignments not yet saved. */
export function nextRotationAuthor(counts: Record<string, number>, extra: Record<string, number> = {}): string {
  let best = ROTATION_AUTHORS[0].id;
  let bestN = Infinity;
  for (const a of ROTATION_AUTHORS) {
    const n = (counts[a.id] ?? 0) + (extra[a.id] ?? 0);
    if (n < bestN) {
      best = a.id;
      bestN = n;
    }
  }
  return best;
}
