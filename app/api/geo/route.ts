import { type NextRequest, NextResponse } from "next/server";
import { needsConsent } from "@/lib/consent";

/**
 * Tells the consent banner whether this reader must be asked. Country comes from the
 * hosting edge (Vercel sets x-vercel-ip-country); nothing is stored or logged.
 */
export async function GET(req: NextRequest) {
  const country = req.headers.get("x-vercel-ip-country") ?? req.headers.get("cf-ipcountry") ?? "";
  return NextResponse.json({ country, ask: needsConsent(country) }, { headers: { "Cache-Control": "private, no-store" } });
}
