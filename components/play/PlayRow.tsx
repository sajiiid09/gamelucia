"use client";

import type { BrowserGame } from "@/lib/browser-games";
import { GameCard } from "./GameCard";
import { usePlayGate } from "./PlayGate";

/** Homepage shelf of browser games. */
export function PlayRow({ games, xUrl }: { games: BrowserGame[]; xUrl?: string }) {
  const { onPlay, prompt } = usePlayGate(xUrl);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {games.map((g) => (
          <GameCard key={g.slug} g={g} onPlay={onPlay} />
        ))}
      </div>
      {prompt}
    </>
  );
}
