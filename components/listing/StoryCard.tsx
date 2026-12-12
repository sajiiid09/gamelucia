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

/** Card story: picture on top, tag, headline, optional dek, date. The whole card is one link target. */
export function StoryCard({ a, sizes = "(min-width: 1024px) 33vw, 100vw", size = "md", priority = false, headingLevel: H = "h3", showExcerpt = true }: Props) {
  const href = articleHref(a);
  return (
    <article className="group card relative flex min-w-0 flex-col">
      {a.mainImage ? (
        <div className="zoom">
          <Picture img={a.mainImage} sizes={sizes} priority={priority} ratio={size === "lead" ? "16/9" : "16/9"} />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Kicker a={a} />
        <H className={`mt-2 font-display font-bold ${TITLE[size]} leading-[1.08]`}>
          <Link href={href} className="after:absolute after:inset-0 group-hover:text-accent-ink">
            {a.title}
          </Link>
        </H>
        {showExcerpt && a.excerpt ? <p className={`mt-2 text-ink-2 ${size === "lead" ? "text-lg" : "line-clamp-3 text-[0.9375rem]"}`}>{a.excerpt}</p> : null}
        <div className="mt-auto pt-3">
          <StoryMeta a={a} showAuthor={size === "lead"} />
        </div>
      </div>
    </article>
  );
}

/** Hero story: headline set over the picture on a dark scrim (IGN / GameRant lead). */
export function StoryOverlay({ a, sizes, priority = false, size = "lead", headingLevel: H = "h2", ratio }: { a: ArticleCard; sizes: string; priority?: boolean; size?: "lead" | "md"; headingLevel?: "h2" | "h3"; ratio?: "16/9" | "4/3" | "21/9" | "5/6" }) {
  const href = articleHref(a);
  const box = ratio ?? (size === "lead" ? "16/9" : "4/3");
  return (
    <article className="group relative isolate min-w-0 overflow-hidden rounded-[var(--radius)] bg-paper-3" data-surface="night">
      {a.mainImage ? (
        <div className="zoom">
          <Picture img={a.mainImage} sizes={sizes} priority={priority} ratio={box} />
        </div>
      ) : (
        <div style={{ aspectRatio: box }} />
      )}
      <div className="scrim absolute inset-0" aria-hidden="true" />
      <div className={`absolute inset-x-0 bottom-0 ${size === "lead" ? "p-5 sm:p-8" : "p-4"}`}>
        <Kicker a={a} />
        <H className={`mt-2 font-display font-bold text-ink uppercase ${size === "lead" ? "max-w-[22ch] text-[length:var(--text-display-s)]" : "text-xl leading-[1.05]"}`}>
          <Link href={href} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
            {a.title}
          </Link>
        </H>
        {size === "lead" && a.excerpt ? <p className="mt-3 hidden max-w-[60ch] text-lg text-ink-2 sm:block">{a.excerpt}</p> : null}
      </div>
    </article>
  );
}

/** Horizontal story for lists: picture left, text right. */
export function StoryRow({ a, headingLevel: H = "h3", size = "md", showAuthor = false }: { a: ArticleCard; headingLevel?: "h2" | "h3"; size?: "md" | "lg"; showAuthor?: boolean }) {
  const href = articleHref(a);
  const lg = size === "lg";
  return (
    <article
      className={`group relative grid items-start gap-4 border-b border-rule py-5 sm:gap-6 ${lg ? "grid-cols-[minmax(0,9rem)_minmax(0,1fr)] sm:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] sm:items-center" : "grid-cols-[minmax(0,8rem)_minmax(0,1fr)] sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"}`}
    >
      {a.mainImage ? (
        <div className="zoom overflow-hidden rounded-[var(--radius)]">
          <Picture img={a.mainImage} sizes={lg ? "(min-width: 640px) 19rem, 9rem" : "(min-width: 640px) 15rem, 8rem"} ratio="16/9" />
        </div>
      ) : (
        <div className="aspect-video rounded-[var(--radius)] bg-paper-3" />
      )}
      <div className="min-w-0">
        <Kicker a={a} />
        <H className={`mt-1.5 font-display leading-[1.1] font-bold ${lg ? "text-[length:var(--text-title)] sm:text-[1.75rem]" : "text-[length:var(--text-title)]"}`}>
          <Link href={href} className="after:absolute after:inset-0 group-hover:text-accent-ink">
            {a.title}
          </Link>
        </H>
        {a.excerpt ? <p className="mt-2 line-clamp-2 hidden text-[0.9375rem] text-ink-2 sm:block">{a.excerpt}</p> : null}
        <div className="mt-2">
          <StoryMeta a={a} showAuthor={showAuthor} />
        </div>
      </div>
    </article>
  );
}

/** Compact rail item: small thumbnail and headline (GameRant "Latest"). */
export function StoryMini({ a, headingLevel: H = "h3" }: { a: ArticleCard; headingLevel?: "h2" | "h3" }) {
  const href = articleHref(a);
  return (
    <article className="group relative grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-3 py-3">
      <div className="min-w-0">
        <H className="line-clamp-3 text-[0.9375rem] leading-snug font-bold">
          <Link href={href} className="after:absolute after:inset-0 group-hover:text-accent-ink">
            {a.title}
          </Link>
        </H>
        <div className="mt-1">
          <StoryMeta a={a} />
        </div>
      </div>
      {a.mainImage ? (
        <div className="zoom overflow-hidden rounded-[calc(var(--radius)-2px)]">
          <Picture img={a.mainImage} sizes="104px" ratio="4/3" />
        </div>
      ) : (
        <div className="aspect-[4/3] rounded-[var(--radius)] bg-paper-3" />
      )}
    </article>
  );
}
