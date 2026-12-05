"use client";

import Image from "next/image";
import { useState } from "react";
import type { YouTubeVideo } from "@/lib/content/types";

/**
 * Lightweight embed: a thumbnail and a real button until the reader asks for
 * the player. Nothing from YouTube loads before the click (performance and privacy).
 */
export function YouTubeFacade({ video }: { video: YouTubeVideo }) {
  const [active, setActive] = useState(false);
  return (
    <figure className="not-prose my-8">
      <div className="relative bg-paper-3" style={{ aspectRatio: "16/9" }}>
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setActive(true)} className="group absolute inset-0 block h-full w-full text-left" aria-label={`Play video: ${video.title}`}>
            <Image src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-accent px-4 py-2 font-ui text-sm font-semibold text-on-accent group-hover:bg-ink group-hover:text-paper">
              <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                <path d="M0 0l12 7-12 7z" />
              </svg>
              Play video
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 font-ui text-sm text-muted">
        {video.title}{" "}
        <a href={`https://www.youtube.com/watch?v=${video.videoId}`} rel="noopener" className="underline">
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
