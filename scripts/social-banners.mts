/**
 * Renders a 4:5 social banner (1080x1350 JPEG) per published article into socials/.
 * Read-only against Sanity. Files are safe to delete once posted: a banner is only
 * drawn again when you name its slug.
 *
 *   npm run banners -- <slug> [<slug> …]
 *   npm run banners -- --all
 *
 * Optional per-article settings live in social-banners.json:
 *   headline  short hook; defaults to the article title
 *   image     original filename of a Sanity image (or two, set side by side); defaults to the cover
 *   focus     [x, y] point to keep in frame, 0 to 1; defaults to the centre
 *   zoom      1 or more; crops in on the focus point
 *   badge     "left" moves the logo off a face or detail on the right
 *   style     "split" (picture over a colour panel, default) or "poster" (full-bleed picture)
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "next-sanity";
import { ImageResponse } from "next/og.js";
import { createElement as h, type CSSProperties, type ReactNode } from "react";
import sharp from "sharp";

type Settings = { headline?: string; image?: string | string[]; focus?: [number, number]; zoom?: number; badge?: "left"; style?: "split" | "poster" };
type Row = { slug: string; title: string; date: string; game: string; category: string; cover?: string };

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "socials");
const W = 1080;
const H = 1350;
/** Picture height in the split style. */
const SPLIT = 760;

// Panel colours: films and other games by topic, GTA 6 by section.
const PANELS: Record<string, [string, string]> = {
  "avengers-doomsday": ["#0b5a3c", "#07382a"],
  "dune-part-three": ["#a8480f", "#6e2a08"],
  valorant: ["#c01f37", "#7d1024"],
  news: ["#94209c", "#5e1272"],
  vehicles: ["#2536c9", "#161f86"],
  comparisons: ["#c4401a", "#84260e"],
  secrets: ["#7a1238", "#430a22"],
  guides: ["#1b1730", "#0c0a17"],
};

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2026-12-01",
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});

const box = (style: CSSProperties, ...children: ReactNode[]) => h("div", { style: { display: "flex", ...style } }, ...children);

async function download(url: string): Promise<Buffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** The site's headline face. An unknown user agent gets TTF, which the renderer needs. */
async function loadFont(): Promise<Buffer> {
  const css = (await download("https://fonts.googleapis.com/css2?family=Antonio:wght@700")).toString();
  const url = css.match(/url\((https:[^)]+\.ttf)\)/)?.[1];
  if (!url) throw new Error("Antonio TTF not found in the Google Fonts response");
  return download(url);
}

/** Crops to w x h around the focus point and returns a data URI. */
async function crop(src: Buffer, w: number, hgt: number, [fx, fy]: [number, number], zoom: number): Promise<string> {
  const { width, height } = await sharp(src).metadata();
  const scale = Math.min(width / w, height / hgt) / Math.max(1, zoom);
  const cw = Math.floor(w * scale);
  const ch = Math.floor(hgt * scale);
  const at = (f: number, full: number, part: number) => Math.round(Math.min(Math.max(f * full - part / 2, 0), full - part));
  const out = await sharp(src).extract({ left: at(fx, width, cw), top: at(fy, height, ch), width: cw, height: ch }).resize(w, hgt, { kernel: "lanczos3" }).jpeg({ quality: 95 }).toBuffer();
  return `data:image/jpeg;base64,${out.toString("base64")}`;
}

/** Largest type size that keeps the headline within the panel. Antonio capitals average 0.45em wide. */
function fontSize(text: string, maxHeight: number): number {
  for (let size = 116; size > 60; size -= 2) {
    const perLine = Math.floor(920 / (size * 0.45));
    let lines = 1;
    let used = 0;
    for (const word of text.split(" ")) {
      if (used && used + 1 + word.length > perLine) {
        lines++;
        used = word.length;
      } else used += (used ? 1 : 0) + word.length;
    }
    if (lines * size * 1.16 <= maxHeight) return size;
  }
  return 60;
}

async function render(row: Row, s: Settings, fileUrls: Map<string, string>, font: Buffer, logo: string): Promise<Buffer> {
  const names = s.image ? [s.image].flat() : [];
  const urls = names.length ? names.map((n) => fileUrls.get(n) ?? fail(`${row.slug}: no Sanity image named ${n}`)) : [row.cover ?? fail(`${row.slug}: no cover image`)];
  const poster = s.style === "poster";
  const artHeight = poster ? H : SPLIT;
  const colWidth = Math.floor(W / urls.length);
  const art = await Promise.all(urls.map(async (u) => crop(await download(u), colWidth, artHeight, s.focus ?? [0.5, 0.5], s.zoom ?? 1)));
  const [light, dark] = PANELS[row.game] ?? PANELS[row.category] ?? PANELS.guides;
  const text = (s.headline ?? row.title).toUpperCase().replace(/'/g, "’").replace(/(GTA|DUNE|DEAD) (?=\d)/g, "$1\u00a0"); // keep "GTA 6" on one line
  const textHeight = 420;

  const headline = box(
    { justifyContent: "center", textAlign: "center", width: 940, fontSize: fontSize(text, textHeight), lineHeight: 1.16, color: "#fff", textWrap: "balance" },
    text,
  );
  const tag = box({ position: "absolute", left: 70, top: (poster ? 850 : SPLIT) - 34, height: 64, padding: "0 26px", alignItems: "center", borderRadius: 8, background: "#fff", color: "#120f22", fontSize: 34, letterSpacing: 3 }, "GAMELUCIA");
  // Low enough to survive the square crop Facebook and Instagram grids apply.
  const badge = h("img", { src: logo, width: 104, height: 104, style: { position: "absolute", [s.badge ?? "right"]: 60, top: 175, borderRadius: 52, border: "4px solid #fff" } });

  const image = new ImageResponse(
    box(
      { position: "relative", width: W, height: H, background: dark, fontFamily: "Antonio" },
      ...art.map((src, i) => h("img", { key: i, src, width: colWidth, height: artHeight, style: { position: "absolute", top: 0, left: i * colWidth } })),
      poster
        ? box({ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundImage: "linear-gradient(180deg, rgba(12,10,23,0) 45%, rgba(12,10,23,0.88) 72%, rgba(12,10,23,0.97) 100%)" })
        : box(
            { position: "absolute", left: 0, top: SPLIT, width: W, height: H - SPLIT, background: dark, overflow: "hidden" },
            box({ position: "absolute", left: -200, top: -520, width: 1100, height: 1000, borderRadius: 1000, background: light, opacity: 0.55 }),
            box({ position: "absolute", left: 300, top: -640, width: 1200, height: 1000, borderRadius: 1000, background: light, opacity: 0.55 }),
          ),
      box({ position: "absolute", left: 0, top: poster ? 900 : SPLIT + 40, width: W, height: poster ? 330 : 510, alignItems: "center", justifyContent: "center" }, headline),
      tag,
      badge,
    ),
    { width: W, height: H, fonts: [{ name: "Antonio", data: font, weight: 700, style: "normal" }] },
  );
  return sharp(Buffer.from(await image.arrayBuffer())).jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toBuffer();
}

function fail(message: string): never {
  throw new Error(message);
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes("--all");
  const slugs = args.filter((a) => !a.startsWith("--"));
  if (!all && !slugs.length) fail("Name at least one article slug, or pass --all to draw every banner.");

  const settings = JSON.parse(readFileSync(path.join(import.meta.dirname, "social-banners.json"), "utf8")) as Record<string, Settings>;
  const [rows, files, font] = await Promise.all([
    client.fetch<Row[]>(
      `*[_type == "article" && defined(slug.current) && publishedAt <= now() && ($all || slug.current in $slugs)] | order(publishedAt asc){
        "slug": slug.current, title, "date": publishedAt, "game": game->slug.current, "category": category->slug.current, "cover": mainImage.asset->url
      }`,
      { all, slugs },
    ),
    client.fetch<{ name: string; url: string }[]>(`*[_type == "sanity.imageAsset" && defined(originalFilename)]{ "name": originalFilename, url }`),
    loadFont(),
  ]);
  const missing = slugs.filter((s) => !rows.some((r) => r.slug === s));
  if (missing.length) fail(`No published article for: ${missing.join(", ")}`);

  const fileUrls = new Map(files.map((f) => [f.name, f.url]));
  // Trim the logo's margin so the mark fills the round badge.
  const mark = await sharp(path.join(ROOT, "public/logo.png")).extract({ left: 56, top: 46, width: 400, height: 400 }).png().toBuffer();
  const logo = `data:image/png;base64,${mark.toString("base64")}`;

  mkdirSync(OUT, { recursive: true });
  // Four at a time: image downloads dominate, and each render holds a full-size picture in memory.
  const draw = async (row: Row) => {
    const file = path.join(OUT, `${row.date.slice(0, 10)}-${row.slug}.jpg`);
    writeFileSync(file, await render(row, settings[row.slug] ?? {}, fileUrls, font, logo));
    console.log(path.relative(ROOT, file));
  };
  const pending = [...rows];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let row = pending.shift(); row; row = pending.shift()) await draw(row);
  }));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
