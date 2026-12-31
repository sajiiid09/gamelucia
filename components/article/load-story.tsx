"use server";

import type { ReactNode } from "react";
import { ArticleStory } from "@/components/article/ArticleStory";
import { getArticle } from "@/lib/content";

/** Renders the next story for the stream. Public and read-only: it returns the same content as the article URL. */
export async function loadStory(game: string, category: string, slug: string): Promise<ReactNode> {
  if (![game, category, slug].every((s) => typeof s === "string" && /^[a-z0-9-]{1,200}$/i.test(s))) return null;
  const a = await getArticle(game, category, slug);
  return a ? <ArticleStory a={a} appended /> : null;
}
