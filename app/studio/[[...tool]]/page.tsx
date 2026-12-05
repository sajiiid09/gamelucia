import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { isSanityConfigured } from "@/lib/env";
import { Studio } from "./Studio";

export const metadata: Metadata = { title: "GameLucia Studio", robots: { index: false, follow: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

/** The studio is an editor tool: render it per request, never prerender it. */
async function RequestTime() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense>
        <RequestTime />
      </Suspense>
      {isSanityConfigured ? (
        <Studio />
      ) : (
        <div className="container-site py-16">
          <h1 className="text-[length:var(--text-display-s)]">Studio not connected</h1>
          <p className="mt-4 max-w-xl text-lg text-ink-2">
            Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> in <code>.env.local</code>, add this site&apos;s URL as a CORS origin in sanity.io/manage, then restart. See the README.
          </p>
        </div>
      )}
    </>
  );
}
