"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type ShortItem = { videoId: string; title: string; channel: string; url: string; views: string | null };

function PlayIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

/**
 * GameRant-style Shorts row. Each card is a real link to YouTube; with JavaScript it opens
 * a vertical player in a dialog instead. Nothing from YouTube loads until a card is opened.
 */
export function ShortsRail({ items }: { items: ShortItem[] }) {
  const [open, setOpen] = useState<ShortItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <ul className="-mx-[var(--gutter,1rem)] flex snap-x snap-mandatory scroll-px-[var(--gutter,1rem)] gap-4 overflow-x-auto px-[var(--gutter,1rem)] pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {items.map((s, i) => (
          <li key={s.videoId} className="w-[62%] shrink-0 snap-start sm:w-[38%] md:w-[28%] lg:w-auto">
            <a
              href={s.url}
              target="_blank"
              rel="noopener"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                setOpen(s);
              }}
              className="group block"
              aria-label={`Play short: ${s.title}`}
            >
              <div data-surface="night" className="relative aspect-[9/16] overflow-hidden rounded-[var(--radius)] bg-paper-3 ring-1 ring-rule transition-shadow group-hover:ring-2 group-hover:ring-accent">
                <Image
                  src={`https://i.ytimg.com/vi/${s.videoId}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 28vw, 62vw"
                  priority={i < 2}
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(10%_0.03_290/0.92)_0%,oklch(10%_0.03_290/0.35)_45%,transparent_70%)]" aria-hidden="true" />
                <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white backdrop-blur-[2px] transition-transform group-hover:scale-110">
                  <PlayIcon className="size-9 translate-x-0.5" />
                </span>
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="sunset-bar grid size-7 shrink-0 place-items-center rounded-full font-display text-sm font-bold">{s.channel.charAt(0)}</span>
                    <span className="truncate">
                      By <strong>{s.channel}</strong>
                    </span>
                  </span>
                  {s.views ? <span className="shrink-0 rounded-md border border-white/30 bg-black/50 px-1.5 py-0.5 font-semibold">{s.views}</span> : null}
                </div>
              </div>
              <p className="mt-2 line-clamp-2 font-display text-[1.0625rem] leading-tight font-bold text-ink group-hover:text-accent-ink">{s.title}</p>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        aria-label={open ? `Short: ${open.title}` : "Short"}
        className="m-auto max-h-[92dvh] w-[min(92vw,calc(88dvh*9/16))] overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div className="relative">
            <div className="aspect-[9/16] w-full overflow-hidden rounded-[var(--radius)] bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${open.videoId}?autoplay=1&rel=0&playsinline=1`}
                title={open.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white">
              <a href={open.url} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
                Open on YouTube
              </a>
              <button type="button" onClick={() => setOpen(null)} className="sunset-bar rounded-full px-4 py-1.5 font-bold">
                Close
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
