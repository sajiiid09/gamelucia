import { socialHandle, socialPlatform, type SocialLink, type SocialPlatform } from "@/lib/social";

export const SOCIAL_PATHS: Record<SocialPlatform, string> = {
  youtube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  x: "M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z",
  facebook:
    "M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z",
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z",
  tiktok:
    "M12.5 0h4a6 6 0 0 0 1.7 4.1A6 6 0 0 0 22 5.8v4a10 10 0 0 1-5.5-1.7v7.6A7.7 7.7 0 1 1 9.4 8v4.1a3.6 3.6 0 1 0 3.1 3.6V0Z",
  other: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m2 5a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
};

export function SocialIcon({ url, className = "size-4" }: { url: string; className?: string }) {
  const p = socialPlatform(url);
  return (
    <svg className={className} viewBox="0 0 24 24" fill={p === "other" ? "none" : "currentColor"} stroke={p === "other" ? "currentColor" : "none"} strokeWidth="2" aria-hidden="true">
      <path d={SOCIAL_PATHS[p]} />
    </svg>
  );
}

/** Round icon buttons (header, footer brand panel). */
export function SocialIcons({ links, className = "" }: { links: SocialLink[]; className?: string }) {
  if (!links.length) return null;
  return (
    <ul className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {links.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            rel="me noopener"
            target="_blank"
            aria-label={`GameLucia on ${s.label} (opens in a new tab)`}
            title={s.label}
            className="grid size-9 place-items-center rounded-full border border-rule text-ink-2 transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent"
          >
            <SocialIcon url={s.url} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Labelled list with handles (footer column, sidebar card). */
export function SocialList({ links, className = "" }: { links: SocialLink[]; className?: string }) {
  if (!links.length) return null;
  return (
    <ul className={`space-y-2 text-sm ${className}`}>
      {links.map((s) => (
        <li key={s.url}>
          <a href={s.url} rel="me noopener" target="_blank" className="group inline-flex items-center gap-2.5 text-ink-2 hover:text-ink">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper-3 text-ink group-hover:bg-accent group-hover:text-on-accent">
              <SocialIcon url={s.url} className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span className="font-semibold">{s.label.replace(/^YouTube: /, "YouTube · ")}</span>{" "}
              <span className="text-muted">{socialHandle(s.url)}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
