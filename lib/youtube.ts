import "server-only";
import { cacheLife, cacheTag } from "next/cache";

/** Our YouTube channels. Their public RSS feeds give the latest 15 uploads each, no API key needed. */
export const YOUTUBE_CHANNELS = [
  { id: "UCp5W3jCL2i58qex1ulmGq3Q", handle: "@GTAViceBoi" },
  { id: "UCmQivtJItBg7SS9KMQtoobg", handle: "@afterframe-ediits" },
] as const;

export type ChannelVideo = {
  videoId: string;
  title: string;
  channel: string;
  channelUrl: string;
  url: string;
  publishedAt: string;
  views?: number;
  isShort: boolean;
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

/** "Title  #gta6 #shorts" -> "Title" */
export const cleanTitle = (t: string) => t.replace(/(\s*#[\p{L}\p{N}_]+)+\s*$/u, "").trim();

function parseFeed(xml: string, handle: string): ChannelVideo[] {
  const channelUrl = `https://www.youtube.com/${handle}`;
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const pick = (re: RegExp) => e.match(re)?.[1];
    const videoId = pick(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const url = pick(/<link rel="alternate" href="([^"]+)"/);
    if (!videoId || !url) return [];
    const views = pick(/<media:statistics views="(\d+)"/);
    return [
      {
        videoId,
        title: cleanTitle(decode(pick(/<title>([^<]*)<\/title>/) ?? "")),
        channel: decode(pick(/<author>\s*<name>([^<]*)<\/name>/) ?? ""),
        channelUrl,
        url,
        publishedAt: pick(/<published>([^<]+)<\/published>/) ?? "",
        views: views ? Number(views) : undefined,
        isShort: url.includes("/shorts/"),
      },
    ];
  });
}

/** Latest uploads across our channels, newest first. Empty when YouTube is unreachable. */
export async function getChannelVideos(): Promise<ChannelVideo[]> {
  "use cache";
  cacheTag("youtube");
  cacheLife("hours");
  const feeds = await Promise.all(
    YOUTUBE_CHANNELS.map(async (c) => {
      try {
        const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${c.id}`, { signal: AbortSignal.timeout(5000) });
        return res.ok ? parseFeed(await res.text(), c.handle) : [];
      } catch {
        return [];
      }
    }),
  );
  return feeds.flat().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function formatViews(n?: number) {
  if (n === undefined) return null;
  if (n < 1000) return `${n} views`;
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, "")}K views`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M views`;
}
