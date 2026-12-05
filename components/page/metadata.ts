import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export async function staticPageMetadata(slug: string): Promise<Metadata> {
  const p = await getPage(slug);
  if (!p) return {};
  return buildMetadata({ title: p.title, description: p.seo.description ?? p.intro, path: `/${slug}`, seo: p.seo });
}
