"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { gameCover, type BrowserGame } from "@/lib/browser-games";

type Play = (e: MouseEvent, g: BrowserGame) => void;

function PlayLink({ g, onPlay, className }: { g: BrowserGame; onPlay: Play; className: string }) {
  return (
    <a href={g.url} target="_blank" rel="noopener" onClick={(e) => onPlay(e, g)} className={`after:absolute after:inset-0 ${className}`}>
      {g.title}
      <span className="sr-only"> (play free, opens in a new tab)</span>
    </a>
  );
}

function PlayTag() {
  return (
    <span className="sunset-bar inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-sm font-bold" aria-hidden="true">
      <svg className="size-3" viewBox="0 0 12 14" fill="currentColor">
        <path d="M0 0l12 7-12 7z" />
      </svg>
      Play
    </span>
  );
}

/** Library card. The whole card is the play link; Save sits above it. */
export function GameCard({ g, onPlay, saved, onSave, id }: { g: BrowserGame; onPlay: Play; saved?: boolean; onSave?: (slug: string) => void; id?: string }) {
  return (
    <article id={id} className="group card relative flex min-w-0 scroll-mt-28 flex-col">
      <div className="zoom relative aspect-[4/3] overflow-hidden bg-paper-3">
        <Image src={gameCover(g)} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" style={{ objectPosition: g.focus }} />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="chip">{g.type}</p>
        <h3 className="mt-2 text-xl leading-[1.08]">
          <PlayLink g={g} onPlay={onPlay} className="group-hover:text-accent-ink" />
        </h3>
        <p className="text-xs font-medium text-muted">By {g.maker}</p>
        <p className="mt-2 hidden text-[0.9375rem] leading-snug text-ink-2 sm:block">{g.blurb}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <PlayTag />
          {onSave ? (
            <button
              type="button"
              aria-pressed={saved}
              aria-label={`Save ${g.title}`}
              onClick={() => onSave(g.slug)}
              className={`relative z-10 grid size-10 place-items-center rounded-full hover:bg-paper-3 ${saved ? "text-accent-ink" : "text-muted hover:text-ink"}`}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3h12v18l-6-4.5L6 21z" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Featured game: title over the picture, like the site's lead stories. */
export function GameOverlay({ g, onPlay, lead = false }: { g: BrowserGame; onPlay: Play; lead?: boolean }) {
  return (
    <article data-surface="night" className={`group relative isolate aspect-[16/10] min-w-0 overflow-hidden rounded-[var(--radius)] ${lead ? "lg:row-span-2 lg:aspect-auto" : ""}`}>
      <div className="zoom absolute inset-0">
        <Image
          src={gameCover(g)}
          alt=""
          fill
          sizes={lead ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          {...(lead ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
          className="object-cover"
        />
      </div>
      <div className="scrim absolute inset-0" aria-hidden="true" />
      <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 ${lead ? "p-5 sm:p-8" : "p-4 sm:p-5"}`}>
        <div className="min-w-0">
          <p className="chip">{g.type}</p>
          <h3 className={`mt-2 uppercase ${lead ? "text-[length:var(--text-display-s)]" : "text-2xl"}`}>
            <PlayLink g={g} onPlay={onPlay} className="group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4" />
          </h3>
          {lead ? <p className="mt-2 hidden max-w-[48ch] text-ink-2 sm:block">{g.blurb}</p> : null}
        </div>
        <PlayTag />
      </div>
    </article>
  );
}
