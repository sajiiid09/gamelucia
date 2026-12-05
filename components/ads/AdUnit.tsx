"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdUnit({ client, unit }: { client: string; unit: string }) {
  const pushed = useRef(false);
  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense not loaded (blocked or consent denied): the reserved box stays empty.
    }
  }, []);
  return <ins className="adsbygoogle block h-full w-full" data-ad-client={client} data-ad-slot={unit} data-ad-format="auto" data-full-width-responsive="true" />;
}
