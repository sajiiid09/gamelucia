import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BROWSER_GAMES, filterGames, gameCover, gameHost } from "@/lib/browser-games";

describe("browser games", () => {
  it("has unique slugs, https links and a cover for every game", () => {
    expect(new Set(BROWSER_GAMES.map((g) => g.slug)).size).toBe(BROWSER_GAMES.length);
    for (const g of BROWSER_GAMES) {
      expect(new URL(g.url).protocol, g.slug).toBe("https:");
      expect(existsSync(path.join(process.cwd(), "public", gameCover(g))), g.slug).toBe(true);
    }
  });

  it("filters by type and by every search word", () => {
    expect(filterGames(BROWSER_GAMES, "Racing", "").map((g) => g.slug)).toEqual(["smash-karts", "polytrack", "hexgl"]);
    expect(filterGames(BROWSER_GAMES, null, " mojang  MINE ").map((g) => g.slug)).toEqual(["minecraft-classic"]);
    expect(filterGames(BROWSER_GAMES, "Shooter", "minecraft")).toEqual([]);
  });

  it("shows the host without www", () => {
    expect(gameHost(BROWSER_GAMES.find((g) => g.slug === "polytrack")!)).toBe("kodub.com");
  });
});
