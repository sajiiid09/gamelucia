import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getGames } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { gameHref } from "@/lib/urls";

export const metadata: Metadata = buildMetadata({ title: "Games", description: "Every game GameLucia covers, with guides, walkthroughs and maps.", path: "/games" });

export default async function GamesPage() {
  const games = await getGames();
  return (
    <div className="container-site section-gap">
      <Breadcrumbs items={[{ name: "Games", path: "/games" }]} />
      <h1 className="mt-6 text-[length:var(--text-display-s)]">Games we cover</h1>
      {games.length ? (
        <ul className="mt-8 border-t-2 border-rule-strong">
          {games.map((g) => (
            <li key={g.slug} className="border-b border-rule">
              <Link href={gameHref(g)} className="block py-5 font-display text-3xl font-semibold hover:text-accent-ink">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-lg text-ink-2">Game hubs appear here once they are published.</p>
      )}
    </div>
  );
}
