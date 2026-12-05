import type { ArticleCard } from "@/lib/content/types";
import { formatDate } from "@/lib/format";

/** Date line for listings. Shows "Updated" when the guide changed after publication. */
export function StoryMeta({ a, showAuthor = false }: { a: ArticleCard; showAuthor?: boolean }) {
  const updated = a.updatedAt && a.updatedAt > a.publishedAt;
  return (
    <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
      {showAuthor && a.authors[0] ? <span>By {a.authors[0].name}</span> : null}
      <span>
        {updated ? "Updated " : ""}
        <time dateTime={updated ? a.updatedAt : a.publishedAt}>{formatDate(updated ? a.updatedAt : a.publishedAt)}</time>
      </span>
    </p>
  );
}

export function Kicker({ a }: { a: ArticleCard }) {
  return <p className="text-sm font-semibold text-accent-ink">{a.category.title}</p>;
}
