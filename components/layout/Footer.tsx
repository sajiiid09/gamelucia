import Link from "next/link";
import { getGame, getGames, getSiteSettings } from "@/lib/content";
import { categoryHref, gameHref, mapHref, PLAY_PATH } from "@/lib/urls";
import { CookieSettingsButton } from "@/components/consent/ConsentBanner";
import { Logo } from "./Masthead";
import { SocialIcons, SocialList } from "./SocialLinks";

function Column({ label, links }: { label: string; links: [string, string][] }) {
  if (!links.length) return null;
  return (
    <nav aria-label={label}>
      <h2 className="font-display text-lg font-bold tracking-wide text-ink uppercase">{label}</h2>
      <ul className="mt-3 space-y-2 text-sm text-ink-2">
        {links.map(([text, href]) => (
          <li key={href}>
            <Link href={href} className="hover:text-ink hover:underline">
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function Footer({ cookieSettings = false }: { cookieSettings?: boolean }) {
  const [settings, games] = await Promise.all([getSiteSettings(), getGames()]);
  const primary = games[0] ? await getGame(games[0].slug) : null;
  const sections: [string, string][] = primary
    ? [
        ...primary.categories.filter((c) => c.count > 0).map((c): [string, string] => [c.title, categoryHref(c)]),
        ...(primary.hasMap ? [["Map", mapHref(primary)] as [string, string]] : []),
      ]
    : [];

  return (
    <footer data-surface="night" className="chrome mt-auto">
      <div className="sunset-bar h-1" aria-hidden="true" />

      {/* Brand panel */}
      <section aria-label="About GameLucia" className="border-b border-rule">
        <div className="container-site flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <Logo />
            <p className="mt-3 text-ink-2">{settings.description}</p>
          </div>
          {settings.social.length ? (
            <div>
              <p className="font-display text-lg font-bold tracking-wide uppercase">
                <span className="sunset-text">Follow GameLucia</span>
              </p>
              <SocialIcons links={settings.social} className="mt-3" />
            </div>
          ) : null}
        </div>
      </section>

      {/* Link columns */}
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 lg:grid-cols-5">
        <Column label="Games" links={[...games.map((g): [string, string] => [g.title, gameHref(g)]), ["Free browser games", PLAY_PATH]]} />
        <Column label="Sections" links={sections} />
        <Column
          label="GameLucia"
          links={[
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Privacy", "/privacy"],
            ["Terms", "/terms"],
            ["RSS", "/feed.xml"],
          ]}
        />
        {settings.social.length ? (
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-display text-lg font-bold tracking-wide text-ink uppercase">Follow</h2>
            <SocialList links={settings.social} className="mt-3" />
          </div>
        ) : null}
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <h2 className="font-display text-lg font-bold tracking-wide text-ink uppercase">Spotted a mistake?</h2>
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
          {cookieSettings ? (
            <>
              {" "}
              <CookieSettingsButton className="underline underline-offset-2 hover:text-ink" />
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
