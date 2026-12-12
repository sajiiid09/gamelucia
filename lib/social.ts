/** GameLucia's official social accounts. Used when Sanity siteSettings.social is empty. */
export type SocialPlatform = "youtube" | "x" | "facebook" | "instagram" | "tiktok" | "other";

export type SocialLink = { label: string; url: string };

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "YouTube: GTA Vice Boi", url: "https://www.youtube.com/@GTAViceBoi" },
  { label: "YouTube: Afterframe Edits", url: "https://www.youtube.com/@afterframe-ediits" },
  { label: "X", url: "https://x.com/GameLuciaHQ" },
  { label: "Facebook", url: "https://www.facebook.com/gamelucia/" },
  { label: "Instagram", url: "https://www.instagram.com/gtaviceboi/" },
  { label: "TikTok", url: "https://www.tiktok.com/@gtaviceboi" },
];

const HOSTS: [RegExp, SocialPlatform][] = [
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/, "youtube"],
  [/(^|\.)x\.com$|(^|\.)twitter\.com$/, "x"],
  [/(^|\.)facebook\.com$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
];

export function socialPlatform(url: string): SocialPlatform {
  try {
    const host = new URL(url).hostname;
    return HOSTS.find(([re]) => re.test(host))?.[1] ?? "other";
  } catch {
    return "other";
  }
}

/** "@GTAViceBoi" style handle from a profile URL. */
export function socialHandle(url: string): string {
  try {
    const seg = new URL(url).pathname.split("/").filter(Boolean)[0] ?? "";
    return seg.startsWith("@") ? seg : `@${seg}`;
  } catch {
    return url;
  }
}
