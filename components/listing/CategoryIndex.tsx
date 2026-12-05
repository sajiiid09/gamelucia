import Link from "next/link";
import type { Game } from "@/lib/content/types";
import { categoryHref, mapHref } from "@/lib/urls";

/** Section tiles with real article counts. */
export function CategoryIndex({ game, headingId, title }: { game: Game; headingId: string; title?: string }) {
  const cats = game.categories.filter((c) => c.count > 0);
  if (!cats.length) return null;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="section-title">
        {title ?? `${game.shortTitle} by section`}
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <li key={c.slug}>
            <Link href={categoryHref(c)} className="group card block h-full border-l-4 border-accent p-5 hover:bg-paper-3">
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display text-2xl font-bold uppercase group-hover:text-accent-ink">{c.title}</span>
                <span className="text-sm font-semibold text-muted">{c.count === 1 ? "1 guide" : `${c.count} guides`}</span>
              </span>
              {c.description ? <span className="mt-1 block text-sm text-ink-2">{c.description}</span> : null}
            </Link>
          </li>
        ))}
        {game.hasMap ? (
          <li>
            <Link href={mapHref(game)} className="group card block h-full border-l-4 border-accent p-5 hover:bg-paper-3">
              <span className="font-display text-2xl font-bold uppercase group-hover:text-accent-ink">Map</span>
              <span className="mt-1 block text-sm text-ink-2">Verified locations from our guides, listed by type and region.</span>
            </Link>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
