import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { AuthorBox, Byline, Changelog, QuickAnswer, Related, VerificationLedger } from "@/components/article/ArticleParts";
import { PortableBody } from "@/components/article/PortableBody";
import { ShareLinks } from "@/components/article/ShareLinks";
import { Toc } from "@/components/article/Toc";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Credit, Picture } from "@/components/ui/Picture";
import { getArticle, getArticleParams, getArticles, getSiteSettings } from "@/lib/content";
import { StoryMini } from "@/components/listing/StoryCard";
import { SocialList } from "@/components/layout/SocialLinks";
import { contentTypeLabel } from "@/lib/format";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { articleLd, videoLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { extractToc, extractVideos } from "@/lib/toc";
import { articleHref, categoryHref, gameHref } from "@/lib/urls";
import { siteUrl } from "@/lib/env";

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

/** Top-level block indexes after which in-article ad slots may appear (never before the first section). */
const AD_AFTER = [3, 9, 16];
const IN_ARTICLE = ["in-article-1", "in-article-2", "in-article-3"] as const;

/** Ads go only at section breaks: after the block that precedes an H2, at or past each target index. */
function adPositions(body: { _type: string; style?: unknown }[]): number[] {
  const isH2 = (i: number) => body[i]?._type === "block" && body[i]?.style === "h2";
  const out: number[] = [];
  for (const target of AD_AFTER) {
    const from = Math.max(target, (out.at(-1) ?? -1) + 3);
    for (let i = from; i < body.length - 3; i++) {
      if (isH2(i + 1)) {
        out.push(i);
        break;
      }
    }
  }
  return out.slice(0, IN_ARTICLE.length);
}

export default async function ArticlePage({ params }: Props) {
  const { game, category, slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const a = await getArticle(game, category, slug);
  if (!a) notFound();

  const [moreRaw, settings] = await Promise.all([getArticles({ game, limit: 7 }), getSiteSettings()]);
  const more = moreRaw.filter((x) => x.slug !== a.slug).slice(0, 5);
  const toc = extractToc(a.body);
  const videos = extractVideos(a.body);
  const canonical = `${siteUrl}${articleHref(a)}`;
  const slots = Object.fromEntries(adPositions(a.body).map((i, n) => [i, <AdSlot key={i} slot={IN_ARTICLE[n]} />]));

  return (
    <>
      <article className="container-site pt-5 pb-[var(--section-gap)]">
        <Breadcrumbs
          items={[
            { name: a.game.shortTitle, path: gameHref(a.game) },
            { name: a.category.title, path: categoryHref(a.category) },
            { name: a.title, path: articleHref(a) },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <header className="max-w-[52rem]">
              <p className="flex flex-wrap items-center gap-3">
                <span className="chip">{a.category.title}</span>
                <span className="text-sm font-semibold text-muted">{contentTypeLabel(a.contentType)}</span>
              </p>
              <h1 className="mt-3 font-display text-[length:var(--text-display)] leading-[1.02] font-bold">{a.title}</h1>
              {a.excerpt ? <p className="mt-4 text-xl leading-snug text-ink-2">{a.excerpt}</p> : null}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-rule py-3">
                <Byline a={a} />
                <ShareLinks variant="compact" shortId={a.shortId} url={canonical} title={a.title} />
              </div>
            </header>

            {a.mainImage ? (
              <figure className="mt-6">
                <Picture img={a.mainImage} priority ratio="16/9" className="rounded-[var(--radius)]" sizes="(min-width: 1280px) 900px, 100vw" />
                <Credit img={a.mainImage} />
              </figure>
            ) : null}

            <div className="mt-8 max-w-[var(--measure)] space-y-8">
              <VerificationLedger a={a} />
              <QuickAnswer text={a.quickAnswer} />
              <Toc items={toc} />
            </div>

            <div className="mt-8 max-w-[var(--measure)]">
              <PortableBody value={a.body} slots={slots} />
              <div className="mt-14 space-y-12">
                <ShareLinks variant="panel" shortId={a.shortId} url={canonical} title={a.title} />
                <Changelog a={a} />
                <AuthorBox a={a} />
              </div>
            </div>
          </div>

          <aside aria-label="Sidebar" className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <AdSlot slot="sidebar-top" />
              {more.length ? (
                <div className="card px-5 py-4">
                  <h2 className="section-title text-2xl">More {a.game.shortTitle}</h2>
                  <div className="divide-y divide-rule">
                    {more.map((m) => (
                      <StoryMini key={m.slug} a={m} />
                    ))}
                  </div>
                </div>
              ) : null}
              {settings.social.length ? (
                <div className="card px-5 py-4">
                  <h2 className="section-title text-2xl">Follow us</h2>
                  <SocialList links={settings.social} className="mt-4" />
                </div>
              ) : null}
              <AdSlot slot="sidebar-sticky" />
            </div>
          </aside>
        </div>
      </article>

      <Related a={a} />

      <JsonLd data={[articleLd(a), ...videos.map(videoLd)]} />
    </>
  );
}
