import Link from "next/link";
import type { ArticleCard } from "@/lib/content/types";
import { articleHref } from "@/lib/urls";
import { Picture } from "@/components/ui/Picture";
import { Kicker, StoryMeta } from "./StoryMeta";

type Props = {
  a: ArticleCard;
  sizes?: string;
  size?: "lead" | "md" | "sm";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  showExcerpt?: boolean;
};

const TITLE = { lead: "text-[length:var(--text-display-s)]", md: "text-[length:var(--text-title)]", sm: "text-lg" };

/** Vertical story: picture, kicker, headline, optional dek, date. No card chrome. */
export function StoryCard({ a, sizes = "(min-width: 1024px) 33vw, 100vw", size = "md", priority = false, headingLevel: H = "h3", showExcerpt = true }: Props) {
  const href = articleHref(a);
  return (
    <article className="group flex min-w-0 flex-col">
      {a.mainImage ? (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="mb-4 block">
          <Picture img={a.mainImage} sizes={sizes} priority={priority} ratio={size === "lead" ? "2/1" : "3/2"} />
        </Link>
      ) : null}
      <Kicker a={a} />
      <H className={`mt-1 ${TITLE[size]}`}>
        <Link href={href} className="headline-link">
          {a.title}
        </Link>
      </H>
      {showExcerpt && a.excerpt ? (
        <p className={`mt-3 font-body text-ink-2 ${size === "lead" ? "max-w-[60ch] text-xl" : "text-[1.0625rem]"}`}>{a.excerpt}</p>
      ) : null}
      <div className="mt-3">
        <StoryMeta a={a} showAuthor={size === "lead"} />
      </div>
    </article>
  );
}

/** Horizontal story for lists: text first, small picture on the right. */
export function StoryRow({ a, headingLevel: H = "h3" }: { a: ArticleCard; headingLevel?: "h2" | "h3" }) {
  const href = articleHref(a);
  return (
    <article className="grid grid-cols-[minmax(0,1fr)_minmax(0,7rem)] items-start gap-4 border-t border-rule py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)] sm:gap-6">
      <div className="min-w-0">
        <Kicker a={a} />
        <H className="mt-1 text-[length:var(--text-title)]">
          <Link href={href} className="headline-link">
            {a.title}
          </Link>
        </H>
        {a.excerpt ? <p className="mt-2 hidden font-body text-[1.0625rem] text-ink-2 sm:block">{a.excerpt}</p> : null}
        <div className="mt-2">
          <StoryMeta a={a} />
        </div>
      </div>
      {a.mainImage ? (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Picture img={a.mainImage} sizes="(min-width: 640px) 12rem, 7rem" ratio="4/3" />
        </Link>
      ) : null}
    </article>
  );
}
