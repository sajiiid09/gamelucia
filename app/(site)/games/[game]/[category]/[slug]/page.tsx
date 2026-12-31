import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { Related } from "@/components/article/ArticleParts";
import { ArticleStory } from "@/components/article/ArticleStory";
import { StoryStream, type StreamStory } from "@/components/article/StoryStream";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticle, getArticleParams, getArticles, getSiteSettings } from "@/lib/content";
import { SocialList } from "@/components/layout/SocialLinks";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { articleLd, videoLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ArticleCard } from "@/lib/content/types";
import { mixStories } from "@/lib/story-queue";
import { extractVideos } from "@/lib/toc";
import { articleHref, categoryHref, gameHref } from "@/lib/urls";

export const ensureStatic = "navigation";
// Fully static page per URL; params are read before render so unknown slugs return a real 404.
export const instant = false;

type Props = PageProps<"/games/[game]/[category]/[slug]">;

export async function generateStaticParams() {
  return orPlaceholder(await getArticleParams(), { game: PLACEHOLDER, category: PLACEHOLDER, slug: PLACEHOLDER });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { game, category, slug } = await params;
  const a = slug === PLACEHOLDER ? null : await getArticle(game, category, slug);
  if (!a) return {};
  return buildMetadata({
    title: a.title,
    description: a.excerpt,
    path: articleHref(a),
    seo: a.seo,
    image: a.mainImage,
    type: "article",
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
    authors: a.authors.map((p) => p.name),
    section: a.category.title,
  });
}

/** Only what the stream needs reaches the client. */
const toStreamStory = (a: ArticleCard): StreamStory => ({
  href: articleHref(a),
  game: a.game.slug,
  category: a.category.slug,
  slug: a.slug,
  title: a.title,
  topic: a.game.shortTitle,
  section: a.category.title,
  image: a.mainImage,
});

export default async function ArticlePage({ params }: Props) {
  const { game, category, slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const a = await getArticle(game, category, slug);
  if (!a) notFound();

  const [recent, settings] = await Promise.all([getArticles({ limit: 60 }), getSiteSettings()]);
  const queue = mixStories(a, recent).map(toStreamStory);
  const videos = extractVideos(a.body);

  return (
    <>
      <div className="container-site pt-5 pb-[var(--section-gap)]">
        <Breadcrumbs
          items={[
            { name: a.game.shortTitle, path: gameHref(a.game) },
            { name: a.category.title, path: categoryHref(a.category) },
            { name: a.title, path: articleHref(a) },
          ]}
        />
        <StoryStream
          key={a.slug}
          first={{ ...toStreamStory(a), tabTitle: a.seo?.title || undefined }}
          queue={queue}
          sidebar={
            <>
              <AdSlot slot="sidebar-top" />
              {settings.social.length ? (
                <div className="card px-5 py-4">
                  <h2 className="section-title text-2xl">Follow us</h2>
                  <SocialList links={settings.social} className="mt-4" />
                </div>
              ) : null}
              <AdSlot slot="sidebar-sticky" />
            </>
          }
        >
          <ArticleStory a={a} />
        </StoryStream>
      </div>

      <Related a={a} />

      <JsonLd data={[articleLd(a), ...videos.map(videoLd)]} />
    </>
  );
}
