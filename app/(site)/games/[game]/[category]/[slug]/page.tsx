import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { AuthorBox, Byline, Changelog, QuickAnswer, Related, Sources, VerificationLedger } from "@/components/article/ArticleParts";
import { PortableBody } from "@/components/article/PortableBody";
import { Toc } from "@/components/article/Toc";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Credit, Picture } from "@/components/ui/Picture";
import { getArticle, getArticleParams } from "@/lib/content";
import { contentTypeLabel } from "@/lib/format";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { articleLd, videoLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { extractToc, extractVideos } from "@/lib/toc";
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

/** Top-level block indexes after which in-article ad slots may appear. */
const AD_AFTER = [3, 7];

export default async function ArticlePage({ params }: Props) {
  const { game, category, slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const a = await getArticle(game, category, slug);
  if (!a) notFound();

  const toc = extractToc(a.body);
  const videos = extractVideos(a.body);
  const slots = Object.fromEntries(
    AD_AFTER.filter((i) => a.body.length > i + 2).map((i, n) => [i, <AdSlot key={i} slot={n === 0 ? "in-article-1" : "in-article-2"} />]),
  );

  return (
    <>
      <article className="pt-6">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { name: a.game.shortTitle, path: gameHref(a.game) },
              { name: a.category.title, path: categoryHref(a.category) },
              { name: a.title, path: articleHref(a) },
            ]}
          />

          <header className="mt-8 max-w-[58rem]">
            <p className="font-ui text-sm font-semibold text-accent-ink">
              {contentTypeLabel(a.contentType)} in {a.category.title}
            </p>
            <h1 className="mt-2 text-[length:var(--text-display)]">{a.title}</h1>
            {a.excerpt ? <p className="mt-4 max-w-[60ch] font-body text-xl leading-snug text-ink-2 md:text-2xl">{a.excerpt}</p> : null}
            <div className="mt-6">
              <Byline a={a} />
            </div>
          </header>

          <div className="mt-6 max-w-[58rem]">
            <VerificationLedger a={a} />
          </div>

          {a.mainImage ? (
            <figure className="mt-8 max-w-[72rem]">
              <Picture img={a.mainImage} priority ratio="16/9" sizes="(min-width: 1280px) 1152px, 100vw" />
              <Credit img={a.mainImage} />
            </figure>
          ) : null}

          <div className="grid-12 mt-10 gap-y-8 pb-[var(--section-gap)]">
            <aside className="col-span-12 lg:col-span-3 lg:row-span-2">
              <div className="lg:sticky lg:top-6">
                <Toc items={toc} />
                <div className="mt-8">
                  <AdSlot slot="sidebar-sticky" />
                </div>
              </div>
            </aside>

            <div className="col-span-12 max-w-[var(--measure)] lg:col-span-8 lg:col-start-4 xl:col-start-5">
              <QuickAnswer text={a.quickAnswer} />
              <div className={a.quickAnswer ? "mt-8" : ""}>
                <PortableBody value={a.body} slots={slots} />
              </div>

              <div className="mt-16 space-y-12">
                <Changelog a={a} />
                <Sources a={a} />
                <AuthorBox a={a} />
              </div>
            </div>
          </div>
        </div>
      </article>

      <Related a={a} />

      <JsonLd data={[articleLd(a), ...videos.map(videoLd)]} />
    </>
  );
}
