import Link from "next/link";
import type { Game } from "@/lib/content/types";
import { categoryHref, mapHref } from "@/lib/urls";

/** The hub's table of contents: every section with its real article count. */
export function CategoryIndex({ game, headingId }: { game: Game; headingId: string }) {
  if (!game.categories.length) return null;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="text-[length:var(--text-section)]">
        {game.shortTitle} by section
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-x-8 border-t-2 border-rule-strong sm:grid-cols-2 lg:grid-cols-3">
        {game.categories.map((c) => (
          <li key={c.slug} className="border-b border-rule">
            <Link href={categoryHref(c)} className="group block py-5">
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display text-2xl font-semibold group-hover:text-accent-ink">{c.title}</span>
                <span className="text-sm text-muted">{c.count === 1 ? "1 guide" : `${c.count} guides`}</span>
              </span>
              {c.description ? <span className="mt-1 block text-sm text-ink-2">{c.description}</span> : null}
            </Link>
          </li>
        ))}
        {game.hasMap ? (
          <li className="border-b border-rule">
            <Link href={mapHref(game)} className="group block py-5">
              <span className="font-display text-2xl font-semibold group-hover:text-accent-ink">Map</span>
              <span className="mt-1 block text-sm text-ink-2">Verified locations from our guides, listed by type and region.</span>
            </Link>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
