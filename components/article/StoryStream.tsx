"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Picture } from "@/components/ui/Picture";
import type { Img } from "@/lib/content/types";
import { loadStory } from "./load-story";

export type StreamStory = {
  href: string;
  game: string;
  category: string;
  slug: string;
  title: string;
  /** SEO title when it differs from the headline; only known for the page's own story. */
  tabTitle?: string;
  /** Game or film name, e.g. "GTA 6". */
  topic: string;
  section: string;
  image?: Img;
};

type Props = {
  first: StreamStory;
  /** Stories to append, in order. */
  queue: StreamStory[];
  sidebar: ReactNode;
  children: ReactNode;
};

/** Start loading the next story this far before the reader reaches it. */
const LOAD_AHEAD_PX = 1600;
/** A story becomes current once its top passes this share of the viewport. */
const ACTIVE_LINE = 0.4;

/**
 * Continuous reading: when a story ends the next one follows on the same page,
 * and the address bar and tab title track the story on screen. The next story is
 * always a plain link too, so it works without JavaScript or if loading fails.
 */
export function StoryStream({ first, queue, sidebar, children }: Props) {
  const [loaded, setLoaded] = useState<ReactNode[]>([]);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const nextRef = useRef<HTMLDivElement>(null);

  const stories = [first, ...queue];
  const next = queue[loaded.length];

  // Load on scroll only, so the first story stays the page's sole content until someone reads on.
  useEffect(() => {
    if (!next || failed) return;
    let cancelled = false;
    let started = false;
    const check = () => {
      const top = nextRef.current?.getBoundingClientRect().top;
      if (started || top === undefined || top > window.innerHeight + LOAD_AHEAD_PX) return;
      started = true;
      loadStory(next.game, next.category, next.slug).then(
        (node) => {
          if (cancelled) return;
          if (node) setLoaded((prev) => [...prev, node]);
          else setFailed(true);
        },
        () => {
          if (!cancelled) setFailed(true);
        },
      );
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", check);
    };
  }, [next, failed]);

  // Keep the URL, title and reading list in step with the story on screen.
  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      // Next keeps the page mounted but hidden after navigation; a late scroll event must not touch the new URL.
      if (!nodes.current[0]?.getClientRects().length) return;
      const line = window.innerHeight * ACTIVE_LINE;
      let index = 0;
      for (let i = 1; i <= loaded.length; i++) {
        const top = nodes.current[i]?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) index = i;
      }
      setActive(index);
      setFurthest((f) => Math.max(f, index));
      const story = index === 0 ? first : queue[index - 1];
      if (window.location.pathname !== story.href) {
        window.history.replaceState(null, "", story.href);
      }
      const title = `${story.tabTitle ?? story.title} | GameLucia`;
      if (document.title !== title) document.title = title;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(sync);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Back/forward restores the page without a scroll event
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [loaded.length, first, queue]);

  const jumpTo = (e: React.MouseEvent, i: number) => {
    const el = nodes.current[i];
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    el.scrollIntoView();
  };

  return (
    <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        <div ref={(el) => void (nodes.current[0] = el)}>{children}</div>
        {loaded.map((node, i) => (
          <Fragment key={queue[i].href}>
            <UpNextRule />
            <div ref={(el) => void (nodes.current[i + 1] = el)} className="scroll-mt-28">
              {node}
            </div>
          </Fragment>
        ))}
        {next ? (
          <div ref={nextRef}>
            <UpNextRule />
            <UpNextCard story={next} />
          </div>
        ) : null}
      </div>

      <aside aria-label="Sidebar" className="hidden lg:block">
        <div className="sticky top-28 space-y-8">
          {queue.length ? (
            <nav aria-label="Keep reading" className="card px-5 py-4">
              <p className="section-title text-2xl">Keep reading</p>
              <ol className="mt-2 divide-y divide-rule">
                {stories.map((s, i) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={(e) => jumpTo(e, i)}
                      aria-current={i === active ? "true" : undefined}
                      className="group grid grid-cols-[1rem_minmax(0,1fr)] gap-3 py-2.5"
                    >
                      <Marker state={i === active ? "current" : i <= furthest ? "read" : "unread"} />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-muted">{s.topic}</span>
                        <span className={`line-clamp-2 text-sm leading-snug font-bold group-hover:text-accent-ink ${i !== active && i <= furthest ? "text-muted" : ""}`}>{s.title}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {sidebar}
        </div>
      </aside>
    </div>
  );
}

function UpNextRule() {
  return (
    <p className="section-title mt-16 mb-8 text-2xl">
      <span className="size-3 rounded-full bg-accent" aria-hidden="true" />
      Up next
    </p>
  );
}

function UpNextCard({ story }: { story: StreamStory }) {
  return (
    <div className="group card relative grid grid-cols-1 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      {story.image ? (
        <div className="zoom overflow-hidden">
          <Picture img={story.image} sizes="(min-width: 640px) 18rem, 100vw" ratio="16/9" />
        </div>
      ) : null}
      <div className="p-4 sm:p-5">
        <p className="text-sm font-semibold text-muted">
          {story.topic} {story.section.toLowerCase()}
        </p>
        <p className="mt-1 font-display text-[length:var(--text-title)] leading-[1.1] font-bold">
          <Link href={story.href} className="after:absolute after:inset-0 group-hover:text-accent-ink">
            {story.title}
          </Link>
        </p>
      </div>
    </div>
  );
}

function Marker({ state }: { state: "current" | "read" | "unread" }) {
  if (state === "read")
    return (
      <svg className="mt-0.5 size-4 text-accent-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Read">
        <path d="m5 13 4 4L19 7" />
      </svg>
    );
  return <span aria-hidden="true" className={`mt-1 ml-0.5 size-3 rounded-full ${state === "current" ? "bg-accent" : "border-2 border-rule"}`} />;
}
