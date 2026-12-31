import Link from "next/link";
import { getArticles, getGame, getGames, getSiteSettings } from "@/lib/content";
import { articleHref, categoryHref, gameHref, mapHref, PLAY_PATH } from "@/lib/urls";
import { AdSlot } from "@/components/ads/AdSlot";
import { SocialIcons } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";

function SearchIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function SearchForm({ id }: { id: string }) {
  return (
    <form action="/search" method="get" role="search" className="relative flex items-center">
      <label htmlFor={id} className="sr-only">
        Search GameLucia
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="Search guides"
        autoComplete="off"
        className="h-10 w-full min-w-0 rounded-full border border-rule bg-paper-2 pr-10 pl-4 text-sm text-ink placeholder:text-muted lg:w-56"
      />
      <button type="submit" aria-label="Search" className="absolute right-1 grid size-8 place-items-center rounded-full text-ink-2 hover:bg-accent hover:text-on-accent">
        <SearchIcon />
      </button>
    </form>
  );
}

export function Logo() {
  return (
    <Link href="/" aria-label="GameLucia home" className="font-display text-[1.75rem] leading-none font-bold tracking-tight uppercase">
      <span className="text-ink">Game</span>
      <span className="sunset-text">Lucia</span>
    </Link>
  );
}

const PRIMARY_GAME = "gta-6";

export async function Masthead() {
  const [games, trending, settings] = await Promise.all([getGames(), getArticles({ limit: 5 }), getSiteSettings()]);
  // GTA 6 is the site's main game; games sort by title, so pick it by slug.
  const primarySummary = games.find((g) => g.slug === PRIMARY_GAME) ?? games[0];
  const primary = primarySummary ? await getGame(primarySummary.slug) : null;
  const sections = primary
    ? [
        ...primary.categories.filter((c) => c.count > 0).map((c) => ({ label: c.title, href: categoryHref(c) })),
        ...(primary.hasMap ? [{ label: "Map", href: mapHref(primary) }] : []),
      ]
    : [];
  const otherGames = games.filter((g) => g.slug !== primarySummary?.slug);
  const topics = otherGames.map((g) => ({ label: g.shortTitle, href: gameHref(g) }));
  const hubs = primarySummary ? [primarySummary, ...otherGames] : games;

  return (
    <>
      <AdSlot slot="header" className="container-site" />
      <header data-surface="night" className="chrome sticky top-0 z-40 border-b border-rule">
        <div className="container-site flex h-16 items-center gap-6">
          <Logo />

          {primary ? (
            <nav aria-label="Primary" className="hidden min-w-0 flex-1 items-center gap-x-1 text-[0.9375rem] font-semibold whitespace-nowrap xl:flex">
              {/* Never scrolls and never wraps a label: items that don't fit drop to a hidden second row. */}
              <ul className="flex h-10 min-w-0 flex-wrap items-center gap-x-1 overflow-hidden">
                {[{ label: primary.shortTitle, href: gameHref(primary), main: true }, ...sections].map((s) => (
                  <li key={s.href} className="flex h-10 shrink-0 items-center">
                    <Link
                      href={s.href}
                      className={`rounded-full px-3 py-2 whitespace-nowrap hover:bg-paper-3 ${"main" in s ? "text-ink" : "text-ink-2 hover:text-ink"}`}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={PLAY_PATH} className="shrink-0 rounded-full px-3 py-2 hover:bg-paper-3">
                <span className="sunset-text">Free games</span>
              </Link>
              {topics.length ? (
                <details className="group relative shrink-0">
                  <summary className="flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-ink hover:bg-paper-3 [&::-webkit-details-marker]:hidden">
                    More
                    <svg className="size-4 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <ul className="absolute top-full left-0 z-50 mt-2 min-w-48 rounded-[var(--radius)] border border-rule bg-paper-2 p-2">
                    {topics.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block rounded-full px-3 py-2 whitespace-nowrap text-ink hover:bg-paper-3">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </nav>
          ) : (
            <div className="flex-1" />
          )}

          <div className="ml-auto flex items-center gap-2">
            <SocialIcons links={settings.social} className="hidden 2xl:flex" />
            <div className="hidden md:block">
              <SearchForm id="search-desktop" />
            </div>
            <ThemeToggle />
            <details className="group relative xl:hidden">
              <summary aria-label="Menu" className="grid size-10 place-items-center rounded-full text-ink hover:bg-paper-3">
                <svg className="size-5 group-open:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                <svg className="hidden size-5 group-open:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </summary>
              <div className="absolute top-full right-0 z-50 mt-3 w-[min(90vw,360px)] rounded-[var(--radius)] border border-rule bg-paper-2 p-4">
                <div className="md:hidden">
                  <SearchForm id="search-mobile" />
                </div>
                <nav aria-label="Sections" className="mt-3 md:mt-0">
                  <ul className="divide-y divide-rule">
                    {hubs.map((g) => (
                      <li key={g.slug}>
                        <Link href={gameHref(g)} className="block py-3 font-display text-xl font-bold text-ink uppercase">
                          {g.shortTitle} hub
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={PLAY_PATH} className="block py-3 font-display text-xl font-bold uppercase">
                        <span className="sunset-text">Free browser games</span>
                      </Link>
                    </li>
                    {sections.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block py-3 font-semibold text-ink-2 hover:text-ink">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-4 border-t border-rule pt-4">
                  <p className="text-xs font-semibold tracking-wide text-muted uppercase">Follow GameLucia</p>
                  <SocialIcons links={settings.social} className="mt-2" />
                </div>
              </div>
            </details>
          </div>
        </div>

        {trending.length ? (
          <div className="sunset-bar">
            <div className="container-site flex h-9 items-center gap-4 overflow-hidden text-[0.8125rem] font-semibold">
              <span className="shrink-0 font-display text-base font-bold uppercase">Trending</span>
              <ul className="no-scrollbar flex min-w-0 items-center gap-x-5 overflow-x-auto whitespace-nowrap">
                {[...sections, ...topics].map((s) => (
                  <li key={s.href} className="shrink-0 xl:hidden">
                    <Link href={s.href} className="font-bold uppercase hover:underline">
                      {s.label}
                    </Link>
                  </li>
                ))}
                {trending.map((a) => (
                  <li key={a.slug} className="shrink-0">
                    <Link href={articleHref(a)} className="hover:underline">
                      {a.title.split(":")[0]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
