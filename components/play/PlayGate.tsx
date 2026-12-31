"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { SocialIcon } from "@/components/layout/SocialLinks";
import { gameCover, gameHost, type BrowserGame } from "@/lib/browser-games";
import { socialHandle } from "@/lib/social";

const FOLLOWED = "gl-x-followed";
const SEEN = "gl-play-prompt";

function get(store: "localStorage" | "sessionStorage", key: string) {
  try {
    return window[store].getItem(key);
  } catch {
    return null;
  }
}
function set(store: "localStorage" | "sessionStorage", key: string) {
  try {
    window[store].setItem(key, "1");
  } catch {
    // Storage blocked: the prompt simply shows again.
  }
}

/**
 * Follow prompt in front of a Play link. It shows once per browser session and
 * never again after a follow click. Playing never depends on following: X does
 * not allow rewarding follows, and we could not verify one anyway.
 */
export function usePlayGate(xUrl?: string) {
  const [game, setGame] = useState<BrowserGame | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const onPlay = (e: MouseEvent, g: BrowserGame) => {
    if (!xUrl || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (get("localStorage", FOLLOWED) || get("sessionStorage", SEEN)) return;
    e.preventDefault();
    set("sessionStorage", SEEN);
    flushSync(() => setGame(g)); // render first, so showModal() focuses "Play now"
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  const handle = xUrl ? socialHandle(xUrl) : "";
  const prompt = (
    <dialog
      ref={dialog}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="play-prompt-title"
      className="m-auto w-[min(92vw,26rem)] overflow-hidden rounded-[var(--radius)] border border-rule bg-paper-2 p-0 text-ink backdrop:bg-black/75"
    >
      {game ? (
        <>
          <div className="relative aspect-[2/1] bg-paper-3">
            <Image src={gameCover(game)} alt="" fill sizes="416px" className="object-cover" style={{ objectPosition: game.focus }} />
          </div>
          <div className="p-5">
            <h2 id="play-prompt-title" className="font-display text-[1.75rem] leading-none font-bold">
              {game.title} is ready
            </h2>
            <p className="mt-2 text-sm text-ink-2">It opens in a new tab on {gameHost(game)}.</p>
            <a href={game.url} target="_blank" rel="noopener" onClick={close} className="sunset-bar mt-4 block rounded-[4px] py-3 text-center font-bold">
              Play now
            </a>
            <div className="mt-5 border-t border-rule pt-4">
              <p className="text-sm text-ink-2">Enjoying GameLucia? We&rsquo;re on X too.</p>
              <a
                href={`https://x.com/intent/follow?screen_name=${encodeURIComponent(handle.slice(1))}`}
                target="_blank"
                rel="noopener"
                onClick={() => set("localStorage", FOLLOWED)}
                className="mt-3 flex items-center justify-center gap-2 rounded-[4px] border border-rule-strong py-2.5 text-sm font-bold hover:bg-paper-3"
              >
                <SocialIcon url={xUrl!} />
                Follow {handle}
              </a>
            </div>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/65 text-white hover:bg-black/85">
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </>
      ) : null}
    </dialog>
  );

  return { onPlay, prompt };
}
