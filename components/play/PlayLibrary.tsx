"use client";

import { useState } from "react";
import { filterGames, GAME_TYPES, type BrowserGame, type GameType } from "@/lib/browser-games";
import { GameCard, GameOverlay } from "./GameCard";
import { usePlayGate } from "./PlayGate";
import { useSavedGames } from "./saved-games";

type Shelf = GameType | "All" | "Saved";
const SHELVES: Shelf[] = ["All", ...GAME_TYPES, "Saved"];

/** Featured games plus the searchable library on /play. */
export function PlayLibrary({ games, xUrl }: { games: BrowserGame[]; xUrl?: string }) {
  const [shelf, setShelf] = useState<Shelf>("All");
  const [query, setQuery] = useState("");
  const { saved, toggle } = useSavedGames();
  const { onPlay, prompt } = usePlayGate(xUrl);

  const pool = shelf === "Saved" ? games.filter((g) => saved.includes(g.slug)) : games;
  const shown = filterGames(pool, shelf === "All" || shelf === "Saved" ? null : shelf, query);
  const nothingSaved = shelf === "Saved" && !pool.length;

  return (
    <>
      <section aria-labelledby="featured-games" className="mt-8">
        <h2 id="featured-games" className="section-title">
          Featured
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {games.slice(0, 3).map((g, i) => (
            <div key={g.slug} className={i === 0 ? "grid sm:col-span-2 lg:col-span-1 lg:row-span-2" : "grid"}>
              <GameOverlay g={g} onPlay={onPlay} lead={i === 0} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="all-games" className="mt-12">
        <h2 id="all-games" className="section-title">
          All games
        </h2>
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter games" className="flex flex-wrap gap-2">
            {SHELVES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === shelf}
                onClick={() => setShelf(s)}
                className={`rounded-[4px] px-3.5 py-2 text-sm font-bold ${s === shelf ? "sunset-bar" : "bg-paper-3 text-ink-2 hover:text-ink"}`}
              >
                {s}
                {s === "Saved" && saved.length ? ` (${saved.length})` : ""}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a game"
            aria-label="Find a game"
            className="h-11 w-full rounded-full border border-rule bg-paper-2 px-5 text-base text-ink placeholder:text-muted md:w-64"
          />
        </div>
        <p role="status" className="sr-only">
          {shown.length} {shown.length === 1 ? "game" : "games"} shown
        </p>

        {shown.length ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {shown.map((g) => (
              <GameCard key={g.slug} id={g.slug} g={g} onPlay={onPlay} saved={saved.includes(g.slug)} onSave={toggle} />
            ))}
          </div>
        ) : (
          <div className="card mt-6 px-5 py-12 text-center">
            <p className="font-display text-2xl font-bold">{nothingSaved ? "No saved games yet" : "No game matches that"}</p>
            <p className="mt-2 text-ink-2">{nothingSaved ? "Use the bookmark on any game to keep it here, in this browser." : "Try another name, or clear the search and filters."}</p>
            <button
              type="button"
              onClick={() => {
                setShelf("All");
                setQuery("");
              }}
              className="sunset-bar mt-5 rounded-[4px] px-5 py-2.5 font-bold"
            >
              Show all games
            </button>
          </div>
        )}
      </section>
      {prompt}
    </>
  );
}
