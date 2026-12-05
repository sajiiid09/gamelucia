import type { Metadata } from "next";
import { isIndexable } from "@/lib/env";
import type { Img, Seo } from "@/lib/content/types";
import { absoluteUrl } from "@/lib/urls";

const DEFAULT_OG: Img = { src: "/og-default.png", width: 1200, height: 630, alt: "GameLucia" };

type BuildArgs = {
  title: string;
  description?: string;
  path: string;
  seo?: Seo;
  image?: Img;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  /** Force noindex regardless of CMS settings (e.g. search results). */
  noindex?: boolean;
};

/** One place that turns CMS fields into Next metadata, so every route is consistent. */
export function buildMetadata(a: BuildArgs): Metadata {
  const title = a.seo?.title || a.title;
  const description = a.seo?.description || a.description;
  const canonical = a.seo?.canonical || absoluteUrl(a.path);
  const image = a.seo?.ogImage ?? a.image ?? DEFAULT_OG;
  const noindex = a.noindex || a.seo?.noindex || !isIndexable;
  const images = image ? [{ url: absoluteUrl(image.src), width: image.width, height: image.height, alt: image.alt }] : undefined;

  return {
    title,
    description,
    alternates: { canonical },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
      type: a.type ?? "website",
      url: canonical,
      title,
      description,
      siteName: "GameLucia",
      locale: "en_US",
      ...(images ? { images } : {}),
      ...(a.type === "article"
        ? { publishedTime: a.publishedTime, modifiedTime: a.modifiedTime ?? a.publishedTime, authors: a.authors, section: a.section }
        : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
  };
}
