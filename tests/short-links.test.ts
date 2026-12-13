import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { getRewrittenUrl, isRewrite, unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { config, proxy } from "@/proxy";
import {
  buildDestination,
  generateShortId,
  isPlatform,
  isShortHost,
  isShortId,
  SHORT_ID_ALPHABET,
  SHORT_ID_RE,
  shortUrls,
} from "@/lib/short-links";

const SITE = "https://gamelucia.com";
const PATH = "/games/gta-6/guides/stash-bag-duplication-money-glitch";
const SLUG = "stash-bag-duplication-money-glitch";

describe("short ids", () => {
  it("generates 7 characters from the alphabet", () => {
    for (let i = 0; i < 500; i++) expect(generateShortId()).toMatch(SHORT_ID_RE);
  });

  it("does not repeat in a large sample", () => {
    const ids = new Set(Array.from({ length: 20_000 }, generateShortId));
    expect(ids.size).toBe(20_000);
  });

  it("uses every alphabet character", () => {
    const seen = new Set(Array.from({ length: 2_000 }, generateShortId).join(""));
    expect(seen.size).toBe(SHORT_ID_ALPHABET.length);
  });

  it("rejects malformed ids and unknown platforms", () => {
    for (const bad of ["", "abc", "abcdefgh", "abcdef0", "ABCDEFG", "abcdefl", "../etc", "abcd%2f"]) expect(isShortId(bad)).toBe(false);
    expect(isPlatform("x")).toBe(true);
    expect(isPlatform("tiktok")).toBe(false);
    expect(isPlatform("toString")).toBe(false);
  });
});

describe("buildDestination", () => {
  it("returns the canonical URL with no UTMs for the plain link", () => {
    expect(buildDestination(PATH, SLUG, null, undefined, SITE)?.toString()).toBe(`${SITE}${PATH}`);
  });

  it("adds platform UTMs", () => {
    const u = buildDestination(PATH, SLUG, "fb", undefined, SITE)!;
    expect(u.origin).toBe(SITE);
    expect(u.pathname).toBe(PATH);
    expect(Object.fromEntries(u.searchParams)).toEqual({ utm_source: "facebook", utm_medium: "social", utm_campaign: SLUG });
  });

  it("keeps incoming tracking params and lets them win", () => {
    const u = buildDestination(PATH, SLUG, "x", new URLSearchParams("fbclid=abc&utm_campaign=launch&gclid=g1"), SITE)!;
    expect(u.searchParams.get("fbclid")).toBe("abc");
    expect(u.searchParams.get("gclid")).toBe("g1");
    expect(u.searchParams.get("utm_campaign")).toBe("launch");
    expect(u.searchParams.get("utm_source")).toBe("x");
  });

  it("blocks open redirects and malformed paths", () => {
    for (const bad of ["//evil.com/games/a/b/c", "https://evil.com/games/a/b/c", "/games/a/b", "/games/a/b/c/d", "/games/a/../c", "/games/a/b/c?x=1", "/\\evil.com/a/b", ""])
      expect(buildDestination(bad, SLUG, "x", undefined, SITE)).toBeNull();
  });

  it("refuses to redirect to the short host (loop)", () => {
    expect(buildDestination(PATH, SLUG, null, undefined, "https://l.gamelucia.com")).toBeNull();
  });
});

describe("short hosts and links", () => {
  it("recognises only the short host", () => {
    expect(isShortHost("l.gamelucia.com")).toBe(true);
    expect(isShortHost("l.localhost:3000")).toBe(true);
    for (const h of ["gamelucia.com", "www.gamelucia.com", "l.gamelucia.com.evil.com", "xl.gamelucia.com", null]) expect(isShortHost(h)).toBe(false);
  });

  it("lists the plain link and one per platform", () => {
    expect(shortUrls("k7q2m9a").map((l) => l.url)).toEqual([
      "https://l.gamelucia.com/k7q2m9a",
      "https://l.gamelucia.com/k7q2m9a/x",
      "https://l.gamelucia.com/k7q2m9a/fb",
      "https://l.gamelucia.com/k7q2m9a/yt",
      "https://l.gamelucia.com/k7q2m9a/ig",
      "https://l.gamelucia.com/k7q2m9a/tt",
    ]);
  });
});

describe("proxy", () => {
  const match = (host: string, url = "/k7q2m9a/x") => unstable_doesMiddlewareMatch({ config, url, headers: { host } });

  it("runs only on the short host", () => {
    expect(match("l.gamelucia.com")).toBe(true);
    expect(match("l.gamelucia.com", "/")).toBe(true);
    expect(match("l.localhost:3000")).toBe(true);
    expect(match("gamelucia.com")).toBe(false);
    expect(match("www.gamelucia.com")).toBe(false);
    expect(match("l.gamelucia.com.evil.com")).toBe(false);
  });

  it("rewrites every path to the redirect handler", () => {
    const r = proxy(new NextRequest("https://l.gamelucia.com/k7q2m9a/x?fbclid=1"));
    expect(isRewrite(r)).toBe(true);
    expect(getRewrittenUrl(r)).toBe("https://l.gamelucia.com/api/s/k7q2m9a/x?fbclid=1");
    expect(getRewrittenUrl(proxy(new NextRequest("https://l.gamelucia.com/")))).toBe("https://l.gamelucia.com/api/s");
  });
});
