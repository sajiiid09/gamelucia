import Link from "next/link";
import { getGame, getGames } from "@/lib/content";
import { categoryHref, gameHref, mapHref } from "@/lib/urls";
import { AdSlot } from "@/components/ads/AdSlot";

function SearchForm({ id }: { id: string }) {
  return (
    <form action="/search" method="get" role="search" className="flex items-stretch">
      <label htmlFor={id} className="sr-only">
        Search guides
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="Search guides"
        autoComplete="off"
        className="w-full min-w-0 border border-rule bg-paper-2 px-3 py-2 text-sm text-ink placeholder:text-muted md:w-52"
      />
      <button type="submit" className="border border-l-0 border-rule bg-paper-3 px-3 text-sm font-medium text-ink hover:bg-accent hover:text-on-accent">
        Search
      </button>
    </form>
  );
}

export async function Masthead() {
  const games = await getGames();
  const primary = games[0] ? await getGame(games[0].slug) : null;
  const sections = primary
    ? [
        ...primary.categories.map((c) => ({ label: c.title, href: categoryHref(c) })),
        ...(primary.hasMap ? [{ label: "Map", href: mapHref(primary) }] : []),
      ]
    : [];

  return (
    <header data-surface="night" className="border-b border-rule">
      <div className="container-site flex items-center justify-between gap-6 py-4">
        <Link href="/" className="font-display text-[1.75rem] leading-none font-bold tracking-tight text-ink" aria-label="GameLucia home">
          GameLucia
        </Link>

        <div className="hidden md:block">
          <SearchForm id="search-desktop" />
        </div>

        <details className="group relative md:hidden">
          <summary className="border border-rule px-3 py-2 text-sm font-medium text-ink">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <div className="absolute top-full right-0 z-50 mt-2 w-[min(88vw,360px)] border border-rule bg-paper-2 p-4 shadow-none">
            <SearchForm id="search-mobile" />
            <nav aria-label="Sections" className="mt-4">
              <ul className="divide-y divide-rule">
                {games.map((g) => (
                  <li key={g.slug}>
                    <Link href={gameHref(g)} className="block py-3 font-display text-xl text-ink">
                      {g.shortTitle} hub
                    </Link>
                  </li>
                ))}
                {sections.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="block py-3 text-ink-2 hover:text-ink">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </details>
      </div>

      {primary ? (
        <nav aria-label="Primary" className="hidden border-t border-rule md:block">
          <ul className="container-site flex items-center gap-x-7 overflow-x-auto py-3 text-sm whitespace-nowrap">
            <li>
              <Link href={gameHref(primary)} className="font-semibold text-ink hover:text-accent-ink">
                {primary.shortTitle}
              </Link>
            </li>
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-ink-2 hover:text-ink">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <AdSlot slot="header" surface="night" />
    </header>
  );
}
