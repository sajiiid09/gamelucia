/**
 * Free browser games linked from /play. GameLucia hosts none of them: each link
 * opens the page its maker runs. Only list games the maker (or rights holder)
 * publishes free in the browser themselves. No ROM, emulator or unofficial port sites.
 *
 * Order matters: the first three are featured on /play, the first four on the homepage.
 */
export const GAME_TYPES = ["Shooter", "Racing", "Classic", "Indie"] as const;
export type GameType = (typeof GAME_TYPES)[number];

export type BrowserGame = {
  slug: string;
  title: string;
  /** Who runs the page the link opens. */
  maker: string;
  type: GameType;
  blurb: string;
  url: string;
  /** CSS object-position, when the centre crop cuts something off. */
  focus?: string;
};

export const BROWSER_GAMES: BrowserGame[] = [
  { slug: "krunker", title: "Krunker", maker: "FRVR", type: "Shooter", blurb: "Fast, blocky multiplayer shooter. Pick a class and drop straight into a match.", url: "https://krunker.io/", focus: "72% 50%" },
  { slug: "minecraft-classic", title: "Minecraft Classic", maker: "Mojang", type: "Classic", blurb: "The early creative build of Minecraft, bugs included. Place blocks alone or with friends.", url: "https://classic.minecraft.net/" },
  { slug: "vampire-survivors", title: "Vampire Survivors", maker: "poncle", type: "Indie", blurb: "Walk, dodge and let your weapons fire themselves while the horde grows. This is the free web version.", url: "https://poncle.itch.io/vampire-survivors" },
  { slug: "smash-karts", title: "Smash Karts", maker: "Tall Team", type: "Racing", blurb: "Kart battles with rockets, mines and machine guns. Rounds are short and online.", url: "https://smashkarts.io/" },
  { slug: "polytrack", title: "PolyTrack", maker: "Kodub", type: "Racing", blurb: "Low-poly time trials with loops, jumps and a track editor. Shave seconds, then restart.", url: "https://www.kodub.com/apps/polytrack" },
  { slug: "shell-shockers", title: "Shell Shockers", maker: "Blue Wizard Digital", type: "Shooter", blurb: "A multiplayer shooter where everyone is an armed egg.", url: "https://shellshock.io/" },
  { slug: "friday-night-funkin", title: "Friday Night Funkin'", maker: "The Funkin' Crew", type: "Indie", blurb: "Rhythm battles on the arrow keys. Out-sing her dad to keep the girl.", url: "https://ninja-muffin24.itch.io/funkin" },
  { slug: "venge", title: "Venge.io", maker: "Venge.io", type: "Shooter", blurb: "Objective shooter with heroes and ability cards you pick mid-match.", url: "https://venge.io/" },
  { slug: "cookie-clicker", title: "Cookie Clicker", maker: "Orteil", type: "Indie", blurb: "Click a cookie, buy a grandma, lose an afternoon.", url: "https://orteil.dashnet.org/cookieclicker/" },
  { slug: "zombsroyale", title: "ZombsRoyale", maker: "End Game Interactive", type: "Shooter", blurb: "Top-down battle royale. Play solo, as a duo or in a squad.", url: "https://zombsroyale.io/" },
  { slug: "townscaper", title: "Townscaper", maker: "Oskar Stålberg", type: "Indie", blurb: "Click the sea and a little town grows. No goals, no timer.", url: "https://oskarstalberg.com/Townscaper/" },
  { slug: "celeste-classic", title: "Celeste Classic", maker: "Maddy Thorson and Noel Berry", type: "Classic", blurb: "The tiny PICO-8 platformer that became Celeste. Short, and hard.", url: "https://maddymakesgamesinc.itch.io/celesteclassic" },
  { slug: "hexgl", title: "HexGL", maker: "BKcore", type: "Racing", blurb: "Futuristic hover-ship time trial on one very fast track.", url: "https://hexgl.bkcore.com/play/" },
  { slug: "2048", title: "2048", maker: "Gabriele Cirulli", type: "Classic", blurb: "Slide matching tiles together until you reach 2048. The original.", url: "https://play2048.co/" },
];

export const gameCover = (g: BrowserGame) => `/media/play/${g.slug}.webp`;
export const gameHost = (g: BrowserGame) => new URL(g.url).hostname.replace(/^www\./, "");

/** Type filter plus a search over title, maker and type. */
export function filterGames(games: BrowserGame[], type: GameType | null, query: string): BrowserGame[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return games.filter((g) => {
    if (type && g.type !== type) return false;
    const text = `${g.title} ${g.maker} ${g.type}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
