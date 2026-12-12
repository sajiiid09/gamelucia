"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_EVENT } from "@/lib/consent";

const DISMISS_KEY = "gl-adblock-dismissed";
const AD_SCRIPT = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

/** Bait element: ad blockers hide anything with these class names (cosmetic filters). */
function baitBlocked(): Promise<boolean> {
  return new Promise((resolve) => {
    const bait = document.createElement("div");
    bait.className = "adsbox ad-banner ad-placement textads banner-ads pub_300x250";
    bait.setAttribute("aria-hidden", "true");
    bait.style.cssText = "position:absolute;left:-10000px;top:-10000px;width:10px;height:10px;pointer-events:none;";
    bait.innerHTML = "&nbsp;";
    document.body.appendChild(bait);
    setTimeout(() => {
      const cs = getComputedStyle(bait);
      const hidden = bait.offsetHeight === 0 || cs.display === "none" || cs.visibility === "hidden" || !bait.isConnected;
      bait.remove();
      resolve(hidden);
    }, 200);
  });
}

/** Network check: blockers cancel requests to Google's ad script. */
async function requestBlocked(): Promise<boolean> {
  try {
    await fetch(AD_SCRIPT, { method: "HEAD", mode: "no-cors", cache: "no-store" });
    return false;
  } catch {
    return true;
  }
}

type Browser = "brave" | "safari" | "firefox" | "opera" | "other";
function detectBrowser(): Browser {
  const ua = navigator.userAgent;
  if ((navigator as Navigator & { brave?: unknown }).brave) return "brave";
  if (/OPR\//.test(ua)) return "opera";
  if (/Firefox\//.test(ua)) return "firefox";
  if (/Safari\//.test(ua) && !/Chrome|Chromium|Edg\//.test(ua)) return "safari";
  return "other";
}

const GUIDES: { id: string; name: string; open?: Browser; steps: string[] }[] = [
  {
    id: "adblock",
    name: "AdBlock",
    steps: [
      "Click the AdBlock icon (a red hand) in your browser toolbar. If you don't see it, click the puzzle-piece Extensions icon first.",
      'Choose "Pause on this site" or "Don\'t run on pages on this site".',
      "Confirm, then reload this page.",
    ],
  },
  {
    id: "abp",
    name: "Adblock Plus",
    steps: [
      "Click the Adblock Plus icon (the red ABP stop sign) in your toolbar.",
      'Switch off "Block ads on: This website" so the toggle turns grey.',
      "Click Refresh, or reload this page.",
    ],
  },
  {
    id: "ublock",
    name: "uBlock Origin",
    steps: [
      "Click the uBlock Origin icon (a red shield) in your toolbar.",
      "Click the large blue power button so it turns grey. This turns uBlock off for gamelucia.com only.",
      "Click the reload arrow that appears, or reload this page.",
    ],
  },
  {
    id: "brave",
    name: "Brave browser (Shields)",
    open: "brave",
    steps: [
      "Click the orange lion icon at the right of the address bar.",
      'Switch "Shields are UP" to "Shields are DOWN" for this site.',
      "The page reloads on its own.",
    ],
  },
  {
    id: "opera",
    name: "Opera (built-in ad blocker)",
    open: "opera",
    steps: ["Click the blue shield icon in the address bar.", 'Switch off "Ad blocking" for this site.', "Reload the page."],
  },
  {
    id: "safari",
    name: "Safari (Mac, iPhone, iPad)",
    open: "safari",
    steps: [
      'Mac: right-click the address bar\'s reload button (or open the View menu) and choose "Reload Without Content Blockers".',
      'To keep it off for us on Mac: Safari menu → Settings for gamelucia.com → untick "Enable content blockers".',
      'iPhone / iPad: tap the "aA" button in the address bar and choose "Turn off Content Blockers".',
    ],
  },
  {
    id: "firefox",
    name: "Firefox (Enhanced Tracking Protection)",
    open: "firefox",
    steps: [
      "Click the shield icon at the left of the address bar.",
      "Switch off Enhanced Tracking Protection for this site. If you also use an ad-block extension, pause it as shown above.",
      "The page reloads on its own.",
    ],
  },
  {
    id: "other",
    name: "Another ad blocker or VPN",
    open: "other",
    steps: [
      "Find the blocker's icon in your toolbar (in Chrome and Edge it may be under the puzzle-piece Extensions icon).",
      'Look for "Pause", "Disable on this site" or "Allowlist / Trust this site" and add gamelucia.com.',
      "Some VPNs and DNS services (for example NextDNS or AdGuard DNS) block ads too: allowlist gamelucia.com in their settings.",
      "Reload the page.",
    ],
  },
];

/**
 * Shown once per browser session to readers with an ad blocker. Fully dismissible:
 * closing it never blocks the page. Waits for the cookie banner (EEA/UK) to be answered first.
 * Dev/preview: add ?adblock=1 to the URL to see it.
 */
export function AdblockNotice() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);
  const [browser, setBrowser] = useState<Browser>("other");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {}
    let cancelled = false;

    const run = async () => {
      if (cancelled) return;
      const forced = process.env.NODE_ENV !== "production" && new URLSearchParams(location.search).has("adblock");
      const [a, b] = forced ? [true, true] : await Promise.all([baitBlocked(), requestBlocked()]);
      if (!cancelled && (a || b)) {
        setBrowser(detectBrowser());
        setShow(true);
      }
    };
    const start = () => setTimeout(run, 1200);

    if (window.__glConsentPending) window.addEventListener(CONSENT_EVENT, start, { once: true });
    else start();
    return () => {
      cancelled = true;
      window.removeEventListener(CONSENT_EVENT, start);
    };
  }, []);

  useEffect(() => {
    if (show && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [show]);

  function dismiss() {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
    dialog.current?.close();
    setShow(false);
  }

  if (!show) return null;
  return (
    <dialog
      ref={dialog}
      onClose={dismiss}
      onClick={(e) => e.target === e.currentTarget && dismiss()}
      aria-labelledby="adblock-title"
      className="m-auto max-h-[90dvh] w-[min(94vw,40rem)] overflow-y-auto rounded-[var(--radius)] border border-rule bg-paper-2 p-0 text-ink shadow-[0_30px_80px_-10px_rgb(0_0_0/0.7)] backdrop:bg-[oklch(10%_0.03_290/0.82)] backdrop:backdrop-blur-md"
    >
      <div className="sunset-bar h-1.5" aria-hidden="true" />
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={dismiss} aria-label="Close" className="absolute top-4 right-4 grid size-10 place-items-center rounded-full text-ink-2 hover:bg-paper-3 hover:text-ink">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <p className="chip">Ad blocker detected</p>
        <h2 id="adblock-title" className="mt-3 pr-10 font-display text-[2rem] leading-[1.05] font-bold uppercase sm:text-[2.5rem]">
          Keep <span className="sunset-text">GameLucia</span> free
        </h2>
        <p className="mt-3 text-[1.0625rem] text-ink-2">
          GameLucia is free and independent. Every guide, map and video is researched and tested by our small team, and ads are how we pay for it. We keep them to standard
          sizes, never pop-ups or autoplay sound.
        </p>
        <p className="mt-2 text-[1.0625rem] text-ink-2">
          If you find our guides useful, please <strong className="text-ink">turn off your ad blocker for gamelucia.com</strong>. It takes about 10 seconds:
        </p>

        <div className="mt-5 space-y-2">
          {GUIDES.map((g) => (
            <details key={g.id} open={g.open === browser} className="group rounded-[var(--radius)] border border-rule bg-paper open:border-accent">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {g.name}
                <svg className="size-4 shrink-0 text-accent-ink transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <ol className="space-y-2 px-4 pb-4">
                {g.steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 text-sm text-ink-2">
                    <span className="sunset-bar grid size-6 place-items-center rounded-full text-xs font-bold">{i + 1}</span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => location.reload()} className="sunset-bar rounded-full px-6 py-3 font-bold">
            I&apos;ve turned it off, reload
          </button>
          <button type="button" onClick={dismiss} className="rounded-full px-4 py-3 text-sm font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">
            Continue without turning it off
          </button>
        </div>
      </div>
    </dialog>
  );
}
