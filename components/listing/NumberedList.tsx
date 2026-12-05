import Link from "next/link";
import type { ArticleCard } from "@/lib/content/types";
import { articleHref } from "@/lib/urls";
import { StoryMeta } from "./StoryMeta";

/** Ranked by recency, numbered for scanning. Never presented as "most read" without data. */
export function NumberedList({ title, items, headingId }: { title: string; items: ArticleCard[]; headingId: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="border-b-2 border-rule-strong pb-2 text-2xl">
        {title}
      </h2>
      <ol>
        {items.map((a, i) => (
          <li key={a.slug} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-rule py-4">
            <span className="font-display text-3xl leading-none font-medium text-accent-ink" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3 className="font-ui text-[1.0625rem] leading-snug font-semibold tracking-normal">
                <Link href={articleHref(a)} className="headline-link">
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
