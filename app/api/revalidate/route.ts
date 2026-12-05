import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { revalidateSecret } from "@/lib/env";

type WebhookPayload = { _type?: string; slug?: { current?: string } };

/**
 * Sanity GROQ webhook target. Configure in sanity.io/manage → API → Webhooks:
 * URL https://<site>/api/revalidate, trigger on create/update/delete,
 * projection {_type, slug}, secret = SANITY_REVALIDATE_SECRET.
 */
export async function POST(req: NextRequest) {
  if (!revalidateSecret) return NextResponse.json({ message: "Revalidation secret not configured" }, { status: 500 });
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(req, revalidateSecret, true);
    if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    if (!body?._type) return NextResponse.json({ message: "Missing _type" }, { status: 400 });

    // Every cached query carries "sanity"; type tags allow narrower refreshes later.
    revalidateTag("sanity", "max");
    revalidateTag(body._type, "max");
    if (body._type === "article" && body.slug?.current) revalidateTag(`article:${body.slug.current}`, "max");

    return NextResponse.json({ revalidated: true, type: body._type });
  } catch (err) {
    console.error("[revalidate]", err);
    return NextResponse.json({ message: "Error revalidating" }, { status: 500 });
  }
}
