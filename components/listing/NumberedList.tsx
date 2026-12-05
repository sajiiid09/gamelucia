import Link from "next/link";
import type { ArticleCard } from "@/lib/content/types";
import { articleHref } from "@/lib/urls";
import { StoryMeta } from "./StoryMeta";

/** Ranked by recency, numbered for scanning. Never presented as "most read" without data. */
export function NumberedList({ title, items, headingId }: { title: string; items: ArticleCard[]; headingId: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="section-title text-2xl">
        {title}
      </h2>
      <ol className="mt-2">
        {items.map((a, i) => (
          <li key={a.slug} className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-b border-rule py-4 last:border-b-0">
            <span className="sunset-text font-display text-4xl leading-none font-bold" aria-hidden="true">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-[0.9875rem] leading-snug font-bold">
                <Link href={articleHref(a)} className="after:absolute after:inset-0 group-hover:text-accent-ink">
                  {a.title}
                </Link>
              </h3>
              <div className="mt-1">
                <StoryMeta a={a} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
