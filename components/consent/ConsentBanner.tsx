"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, CONSENT_KEY, CONSENT_OPEN_EVENT, consentState, needsConsent } from "@/lib/consent";

type Choice = "granted" | "denied";
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __glConsentPending?: boolean;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function settle() {
  window.__glConsentPending = false;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/**
 * Cookie banner for the EEA, UK and Switzerland only. Everyone else is never asked:
 * Google tags run with consent granted by default (lib/consent.ts).
 * Dev/preview: add ?geo=GB to the URL to see it.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    window.__glConsentPending = true;
    const onOpen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);

    (async () => {
      if (readChoice()) return settle();
      const override = process.env.NODE_ENV !== "production" ? new URLSearchParams(location.search).get("geo") : null;
      let ask = needsConsent(override);
      if (!override) {
        try {
          const res = await fetch("/api/geo", { cache: "no-store" });
          ask = res.ok ? Boolean((await res.json()).ask) : false;
        } catch {
          ask = false;
        }
      }
      if (cancelled) return;
      if (ask) setOpen(true);
      else settle();
    })();

    return () => {
      cancelled = true;
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
    };
  }, []);

  function choose(choice: Choice) {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {}
    window.gtag?.("consent", "update", consentState(choice));
    setOpen(false);
    settle();
  }

  if (!open) return null;
  return (
    <section
      role="region"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[900] mx-auto max-w-3xl rounded-[var(--radius)] border border-rule bg-paper-2 p-5 shadow-[0_20px_60px_-10px_rgb(0_0_0/0.6)] sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="sunset-bar absolute inset-x-0 top-0 h-1 rounded-t-[var(--radius)]" aria-hidden="true" />
      <h2 id="consent-title" className="font-display text-2xl font-bold uppercase">
        Cookies on <span className="sunset-text">GameLucia</span>
      </h2>
      <p className="mt-2 text-sm text-ink-2">
        We use cookies from Google to measure which guides people read (Google Analytics) and to show and measure ads that keep the site free. Accept to allow them, or reject and only
        essential storage is used. You can change this any time from <strong>Cookie settings</strong> in the footer. Details in our{" "}
        <Link href="/privacy" className="link-accent">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("granted")} className="sunset-bar rounded-full px-6 py-2.5 text-sm font-bold">
          Accept all
        </button>
        <button type="button" onClick={() => choose("denied")} className="rounded-full border border-rule-strong px-6 py-2.5 text-sm font-bold text-ink hover:bg-paper-3">
          Reject all
        </button>
      </div>
    </section>
  );
}

/** Footer link that reopens the banner. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}
