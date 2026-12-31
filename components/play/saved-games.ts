"use client";

import { useSyncExternalStore } from "react";

const KEY = "gl-saved-games";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: string[] } = { raw: null, value: EMPTY };

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache.value; // storage blocked: keep this visit's choices
  }
  if (raw !== cache.raw) {
    let value = EMPTY;
    try {
      const parsed: unknown = JSON.parse(raw ?? "[]");
      if (Array.isArray(parsed)) value = parsed.filter((s): s is string => typeof s === "string");
    } catch {
      // Unreadable value: start again from an empty list.
    }
    cache = { raw, value };
  }
  return cache.value;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

function toggle(slug: string) {
  const now = read();
  const value = now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug];
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(KEY, raw);
    cache = { raw, value };
  } catch {
    cache = { ...cache, value };
  }
  listeners.forEach((fn) => fn());
}

/** Saved game slugs, kept in this browser and in step across tabs. */
export function useSavedGames() {
  return { saved: useSyncExternalStore(subscribe, read, () => EMPTY), toggle };
}
