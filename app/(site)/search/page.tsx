import type { Metadata } from "next";
import { Suspense } from "react";
import { StoryRow } from "@/components/listing/StoryCard";
import { SEARCHABLE_TYPES, getGames, searchArticles, type ContentType } from "@/lib/content";
import { contentTypeLabel } from "@/lib/format";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ title: "Search", description: "Search GameLucia guides.", path: "/search", noindex: true });

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

async function SearchForm({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const sp = await searchParams;
  const q = one(sp.q);
  const game = one(sp.game);
  const type = one(sp.type);
  const games = await getGames();
  return (
    <form action="/search" method="get" role="search" className="mt-6 grid grid-cols-1 gap-3 border-y-2 border-rule-strong py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto] sm:items-end">
      <div>
        <label htmlFor="q" className="text-sm text-muted">
          Search for
        </label>
        <input id="q" name="q" type="search" defaultValue={q} required maxLength={100} className="mt-1 w-full border border-rule bg-paper px-3 py-2.5 text-lg" />
      </div>
      <div>
        <label htmlFor="game" className="text-sm text-muted">
          Game
        </label>
        <select id="game" name="game" defaultValue={game} className="mt-1 block w-full border border-rule bg-paper px-3 py-3 sm:w-40">
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g.slug} value={g.slug}>
              {g.shortTitle}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="type" className="text-sm text-muted">
          Type
        </label>
        <select id="type" name="type" defaultValue={type} className="mt-1 block w-full border border-rule bg-paper px-3 py-3 sm:w-40">
          <option value="">All types</option>
          {SEARCHABLE_TYPES.map((t) => (
            <option key={t} value={t}>
              {contentTypeLabel(t)}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-ink px-6 py-3 font-semibold text-paper hover:bg-accent hover:text-on-accent">
        Search
      </button>
    </form>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const sp = await searchParams;
  const q = one(sp.q).trim();
  const game = one(sp.game) || undefined;
  const rawType = one(sp.type);
  const type = SEARCHABLE_TYPES.includes(rawType as ContentType) ? (rawType as ContentType) : undefined;
  if (!q) return <p className="mt-8 text-ink-2">Type a mission, vehicle, place or question.</p>;
  const results = await searchArticles({ q, game, type });
  return (
    <section aria-live="polite" aria-label="Search results" className="mt-8">
      <p className="text-sm text-muted">
        {results.length === 0 ? "No guides match" : results.length === 1 ? "1 guide matches" : `${results.length} guides match`} “{q}”
      </p>
      {results.length ? (
        <div className="mt-2">
          {results.map((a) => (
            <StoryRow key={a.slug} a={a} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <p className="mt-4 text-ink-2">Try fewer words, or the name the game uses for the mission or place.</p>
      )}
    </section>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="container-site pt-10 pb-[var(--section-gap)]">
      <div className="max-w-[60rem]">
        <h1 className="text-[length:var(--text-display-s)]">Search guides</h1>
        <Suspense fallback={<div className="mt-6 h-[104px] border-y-2 border-rule-strong" aria-hidden="true" />}>
          <SearchForm searchParams={searchParams} />
        </Suspense>
        <Suspense fallback={<p className="mt-8 text-muted">Searching…</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
