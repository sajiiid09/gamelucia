"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SOCIAL_PATHS } from "@/components/layout/SocialLinks";
import { SHORT_HOST, shortUrls, type Platform } from "@/lib/short-links";
import type { SocialPlatform } from "@/lib/social";

type Props = {
  /** Permanent short id; without one we fall back to the canonical URL. */
  shortId?: string;
  /** Canonical article URL. */
  url: string;
  title: string;
  variant: "compact" | "panel";
};

const ICON: Record<Platform, SocialPlatform> = { x: "x", fb: "facebook", yt: "youtube", ig: "instagram", tt: "tiktok" };

function Icon({ platform, className = "size-4" }: { platform: Platform | "link"; className?: string }) {
  const p: SocialPlatform = platform === "link" ? "other" : ICON[platform];
  const line = p === "other";
  return (
    <svg className={className} viewBox="0 0 24 24" fill={line ? "none" : "currentColor"} stroke={line ? "currentColor" : "none"} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={SOCIAL_PATHS[p]} />
    </svg>
  );
}

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API blocked (old browser / insecure context): select-and-copy fallback.
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(key);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1800);
  };
  return { copied, copy };
}

function links(shortId: string | undefined, url: string) {
  if (shortId) return shortUrls(shortId);
  return [{ key: "link", label: "Plain link", url }];
}

const noop = () => () => {};
const display = (u: string) => u.replace(/^https?:\/\//, "");

/** Every short link with its own copy button, plus direct posting where the platform supports it. */
function LinkList({ shortId, url, title }: Omit<Props, "variant">) {
  const { copied, copy } = useCopy();
  const all = links(shortId, url);
  const byKey = Object.fromEntries(all.map((l) => [l.key, l.url]));
  const xUrl = byKey.x ?? byKey.link;
  const fbUrl = byKey.fb ?? byKey.link;
  const canShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);

  return (
    <div className="space-y-4">
      <ul className="divide-y divide-rule overflow-hidden rounded-[var(--radius)] border border-rule bg-paper">
        {all.map((l) => {
          const done = copied === l.key;
          return (
            <li key={l.key} className="flex items-center gap-3 px-3 py-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-3 text-ink">
                <Icon platform={l.key as Platform | "link"} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-ui text-xs font-semibold tracking-wide text-muted uppercase">{l.key === "link" ? "Short link" : l.label}</span>
                <span className="block truncate font-mono text-sm text-ink">{display(l.url)}</span>
              </span>
              <button
                type="button"
                onClick={() => copy(l.key, l.url)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 font-ui text-sm font-semibold transition-colors ${done ? "bg-accent text-on-accent" : "border border-rule-strong text-ink hover:bg-paper-3"}`}
                aria-label={`Copy ${l.key === "link" ? "short link" : `${l.label} link`}`}
              >
                {done ? "Copied" : "Copy"}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-2">
        <a
          href={`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(xUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-3.5 py-1.5 font-ui text-sm font-semibold hover:bg-paper-3"
        >
          <Icon platform="x" /> Post on X
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fbUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-3.5 py-1.5 font-ui text-sm font-semibold hover:bg-paper-3"
        >
          <Icon platform="fb" /> Share on Facebook
        </a>
        {canShare ? (
          <button
            type="button"
            onClick={() => navigator.share({ title, url: byKey.link }).catch(() => {})}
            className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-3.5 py-1.5 font-ui text-sm font-semibold hover:bg-paper-3"
          >
            <ShareGlyph /> More apps
          </button>
        ) : null}
      </div>
      {shortId ? (
        <p className="font-ui text-xs text-muted">
          Platform links open the same article and tag the visit with where it came from, so you can see in Analytics which post worked.
        </p>
      ) : null}
    </div>
  );
}

function ShareGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
    </svg>
  );
}

/** Top of article: one-tap copy of the short link, plus a popover with every platform link. */
function Compact({ shortId, url, title }: Omit<Props, "variant">) {
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopy();
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const main = shortId ? `https://${SHORT_HOST}/${shortId}` : url;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-ui text-sm font-semibold text-paper hover:opacity-90"
      >
        <ShareGlyph /> Share
      </button>
      <button
        type="button"
        onClick={() => copy("main", main)}
        className="inline-flex max-w-full items-center gap-2 rounded-full border border-rule-strong px-3.5 py-1.5 font-mono text-sm text-ink hover:bg-paper-3"
        aria-label="Copy short link"
      >
        <Icon platform="link" className="size-3.5 shrink-0" />
        <span className="truncate">{copied === "main" ? "Copied!" : display(main)}</span>
      </button>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Share this article"
          className="absolute top-full left-0 z-40 mt-2 w-[min(26rem,calc(100vw-2rem))] rounded-[var(--radius)] border border-rule bg-paper-2 p-4 shadow-2xl"
        >
          <div className="sunset-bar -mx-4 -mt-4 mb-4 h-1 rounded-t-[var(--radius)]" aria-hidden="true" />
          <LinkList shortId={shortId} url={url} title={title} />
        </div>
      ) : null}
    </div>
  );
}

export function ShareLinks(props: Props) {
  const headingId = useId();
  if (props.variant === "compact") return <Compact {...props} />;
  return (
    <section aria-labelledby={headingId} className="card overflow-hidden">
      <div className="sunset-bar h-1" aria-hidden="true" />
      <div className="p-5">
        <h2 id={headingId} className="section-title text-2xl">
          Share this story
        </h2>
        <p className="mt-1 mb-4 text-sm text-ink-2">Copy a short link for each platform, or post it directly.</p>
        <LinkList shortId={props.shortId} url={props.url} title={props.title} />
      </div>
    </section>
  );
}
