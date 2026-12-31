import type { Body, YouTubeVideo } from "@/lib/content/types";

export type TocItem = { id: string; text: string; level: 2 | 3 };

type Block = { _type: string; _key?: string; style?: string; children?: { text?: string }[] } & Record<string, unknown>;

export function blockText(block: Block): string {
  return (block.children ?? []).map((c) => c.text ?? "").join("").trim();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

/**
 * Stable, unique heading ids. Shared by the TOC and the body renderer. `prefix`
 * keeps ids unique when several stories share one page.
 */
export function headingIds(body: Body, prefix = ""): Map<string, TocItem> {
  const used = new Map<string, number>();
  const out = new Map<string, TocItem>();
  for (const raw of body as Block[]) {
    if (raw._type !== "block" || (raw.style !== "h2" && raw.style !== "h3")) continue;
    const text = blockText(raw);
    if (!text) continue;
    const base = slugify(text) || "section";
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    out.set(raw._key ?? base, { id: prefix + (n ? `${base}-${n + 1}` : base), text, level: raw.style === "h2" ? 2 : 3 });
  }
  return out;
}

export function extractToc(body: Body, prefix = ""): TocItem[] {
  return [...headingIds(body, prefix).values()];
}

export function extractVideos(body: Body): YouTubeVideo[] {
  return (body as Block[]).filter((b) => b._type === "youtube" && typeof b.videoId === "string") as unknown as YouTubeVideo[];
}
