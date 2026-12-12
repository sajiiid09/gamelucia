import Link from "next/link";
import type { ReactNode } from "react";
import { StoryMini } from "@/components/listing/StoryCard";
import type { ArticleCard, Game } from "@/lib/content/types";
import { categoryHref, mapHref } from "@/lib/urls";

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

/** GameRant-style shelf heading: title, then a small "See more →" link. */
export function SectionHead({ id, title, href, external = false, linkLabel = "See more", children }: { id: string; title: ReactNode; href?: string; external?: boolean; linkLabel?: string; children?: ReactNode }) {
  const cls = "group/more inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink-2 uppercase hover:text-ink";
  const arrow = <Arrow className="size-4 text-accent-ink transition-transform group-hover/more:translate-x-1" />;
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
      <h2 id={id} className="font-display text-[1.875rem] leading-none font-bold tracking-tight sm:text-[2.125rem]">
        {title}
      </h2>
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener" className={cls}>
            {linkLabel} {arrow}
          </a>
        ) : (
          <Link href={href} className={cls}>
            {linkLabel} {arrow}
          </Link>
        )
      ) : null}
      {children}
    </div>
  );
}

/** Hero rail: centred "Latest" label between rules, mini stories, "More" link down to the feed. */
export function LatestRail({ items }: { items: ArticleCard[] }) {
  return (
    <section aria-labelledby="hero-latest" className="flex min-w-0 flex-col">
      <h2 id="hero-latest" className="flex items-center gap-4 font-display text-xl font-bold tracking-wide uppercase before:h-px before:flex-1 before:bg-rule-strong after:h-px after:flex-1 after:bg-rule-strong">
        Latest
      </h2>
      <div className="card mt-3 flex-1 divide-y divide-rule px-4">
        {items.map((a) => (
          <StoryMini key={a.slug} a={a} />
        ))}
      </div>
      <a href="#latest" className="mt-2 ml-auto inline-flex items-center gap-1 text-xs font-bold tracking-wider text-ink-2 uppercase hover:text-ink">
        More
        <svg className="size-3.5 text-accent-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14m-6-6 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}

/** "Popular Games" equivalent: the GTA 6 sections with real counts. */
export function PopularSections({ game }: { game: Game }) {
  const cats = game.categories.filter((c) => c.count > 0);
  return (
    <ul className="grid grid-cols-2 gap-3">
      {cats.map((c, i) => (
        <li key={c.slug} className={!game.hasMap && cats.length % 2 && i === cats.length - 1 ? "col-span-2" : ""}>
          <Link href={categoryHref(c)} className="group card relative flex h-full flex-col justify-between overflow-hidden p-4 hover:bg-paper-3">
            <span className="sunset-text font-display text-4xl leading-none font-bold">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-3 block">
              <span className="block font-display text-xl leading-tight font-bold uppercase group-hover:text-accent-ink">{c.title}</span>
              <span className="text-xs font-semibold text-muted">{c.count === 1 ? "1 guide" : `${c.count} guides`}</span>
            </span>
          </Link>
        </li>
      ))}
      {game.hasMap ? (
        <li>
          <Link href={mapHref(game)} className="group card flex h-full flex-col justify-between p-4 hover:bg-paper-3">
            <span className="sunset-text font-display text-4xl leading-none font-bold">Map</span>
            <span className="mt-3 block font-display text-xl leading-tight font-bold uppercase group-hover:text-accent-ink">Every location</span>
          </Link>
        </li>
      ) : null}
    </ul>
  );
}

/** Feed filter pills: "All" is this page, the rest link to the section pages. */
export function FeedFilters({ game }: { game: Game }) {
  const cats = game.categories.filter((c) => c.count > 0);
  const pill = "rounded-[4px] px-3 py-1.5 text-xs font-bold tracking-wide uppercase";
  return (
    <nav aria-label="Filter latest stories" className="mb-2 flex flex-wrap gap-2">
      <span aria-current="page" className={`${pill} sunset-bar`}>
        All
      </span>
      {cats.map((c) => (
        <Link key={c.slug} href={categoryHref(c)} className={`${pill} bg-paper-3 text-ink-2 hover:bg-accent hover:text-on-accent`}>
          {c.title}
        </Link>
      ))}
    </nav>
  );
}
