"use client";

import Image from "next/image";
import { useState } from "react";

export type VideoItem = { videoId: string; title: string; channel: string; url: string; views: string | null };

/** GameRant "Videos" block: one big player with arrows. Thumbnail only until played. */
export function VideoCarousel({ items }: { items: VideoItem[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = items[i];
  if (!v) return null;
  const go = (d: number) => {
    setPlaying(false);
    setI((n) => (n + d + items.length) % items.length);
  };

  return (
    <div data-surface="night" className="relative aspect-video overflow-hidden rounded-[var(--radius)] bg-black ring-1 ring-rule">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${v.videoId}?autoplay=1&rel=0`}
          title={v.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <a
            href={v.url}
            target="_blank"
            rel="noopener"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              setPlaying(true);
            }}
            aria-label={`Play video: ${v.title}`}
            className="group absolute inset-0 block"
          >
            <Image src={`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
            <span className="scrim absolute inset-0" aria-hidden="true" />
            <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-[2px] transition-transform group-hover:scale-110">
              <svg className="size-10 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 block p-4 pr-32 sm:p-5 sm:pr-36">
              <span className="block text-xs font-semibold text-white/80">
                {v.channel}
                {v.views ? ` · ${v.views}` : ""}
              </span>
              <span className="mt-1 line-clamp-2 block font-display text-xl leading-tight font-bold text-white sm:text-2xl">{v.title}</span>
            </span>
          </a>
          {items.length > 1 ? (
            <div className="absolute right-4 bottom-4 flex gap-2">
              {[
                [-1, "Previous video", "M20 12H5m6-6-6 6 6 6"],
                [1, "Next video", "M4 12h15m-6-6 6 6-6 6"],
              ].map(([d, label, path]) => (
                <button key={label as string} type="button" onClick={() => go(d as number)} aria-label={label as string} className="grid size-11 place-items-center rounded-[4px] bg-black/70 text-white ring-1 ring-white/20 hover:bg-accent hover:text-on-accent">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={path as string} />
                  </svg>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
