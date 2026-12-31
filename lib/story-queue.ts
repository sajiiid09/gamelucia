import type { ArticleCard } from "@/lib/content/types";

/** Stories appended below an article before the page ends (the footer stays reachable). */
export const STREAM_LENGTH = 8;

/**
 * Reading order for the article stream: newest first, but mixed across topics.
 * Each pick prefers a different game or film than the previous story, then the
 * topic and section shown least so far, so one busy topic cannot fill the queue.
 */
export function mixStories(current: ArticleCard, articles: ArticleCard[], limit = STREAM_LENGTH): ArticleCard[] {
  const key = (a: ArticleCard) => `${a.game.slug}/${a.category.slug}`;
  const pool = articles.filter((a) => a.slug !== current.slug || key(a) !== key(current)).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const seen = new Map<string, number>();
  const count = (a: ArticleCard) => {
    for (const k of [a.game.slug, key(a)]) seen.set(k, (seen.get(k) ?? 0) + 1);
  };
  const out: ArticleCard[] = [];
  let last = current;
  count(current);
  while (pool.length && out.length < limit) {
    const score = (a: ArticleCard) => [Number(a.game.slug === last.game.slug), seen.get(a.game.slug) ?? 0, seen.get(key(a)) ?? 0];
    let best = 0;
    for (let i = 1; i < pool.length; i++) {
      const [x, y] = [score(pool[i]), score(pool[best])];
      const d = x.findIndex((v, n) => v !== y[n]);
      if (d >= 0 && x[d] < y[d]) best = i;
    }
    [last] = pool.splice(best, 1);
    count(last);
    out.push(last);
  }
  return out;
}
