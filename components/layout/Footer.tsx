import Link from "next/link";
import { getGames, getSiteSettings } from "@/lib/content";
import { gameHref } from "@/lib/urls";
import { Logo } from "./Masthead";

export async function Footer() {
  const [settings, games] = await Promise.all([getSiteSettings(), getGames()]);
  return (
    <footer data-surface="night" className="chrome mt-auto">
      <div className="sunset-bar h-1" aria-hidden="true" />
      <div className="container-site grid-12 gap-y-10 py-14">
        <div className="col-span-12 md:col-span-5">
          <Logo />
          <p className="mt-3 max-w-sm text-ink-2">{settings.description}</p>
        </div>
        <nav aria-label="Games" className="col-span-6 md:col-span-2">
          <h2 className="font-ui text-sm font-semibold text-ink">Games</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            {games.map((g) => (
              <li key={g.slug}>
                <Link href={gameHref(g)} className="hover:text-ink hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Publication" className="col-span-6 md:col-span-2">
          <h2 className="font-ui text-sm font-semibold text-ink">GameLucia</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            {[
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
              ["RSS", "/feed.xml"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-ink hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-12 md:col-span-3">
          <h2 className="font-ui text-sm font-semibold text-ink">Spotted a mistake?</h2>
          <p className="mt-3 text-sm text-ink-2">
            {settings.emails.corrections ? (
              <>
                Email{" "}
                <a href={`mailto:${settings.emails.corrections}`} className="link-accent">
                  {settings.emails.corrections}
                </a>{" "}
                with your platform and game version.
              </>
            ) : (
              <>
                See the{" "}
                <Link href="/contact" className="link-accent">
                  contact page
                </Link>{" "}
                for how to report a correction.
              </>
            )}
          </p>
        </div>
      </div>
      <div className="border-t border-rule">
        <p className="container-site py-5 text-xs text-muted">
          GameLucia is an independent publication and is not affiliated with Rockstar Games or Take-Two Interactive. Game names and artwork belong to their owners.
        </p>
      </div>
    </footer>
  );
}
