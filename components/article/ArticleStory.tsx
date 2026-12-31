import { AdSlot } from "@/components/ads/AdSlot";
import { AuthorBox, Byline, Changelog, QuickAnswer, VerificationLedger } from "@/components/article/ArticleParts";
import { PortableBody } from "@/components/article/PortableBody";
import { ShareLinks } from "@/components/article/ShareLinks";
import { Toc } from "@/components/article/Toc";
import { Credit, Picture } from "@/components/ui/Picture";
import type { Article } from "@/lib/content/types";
import { siteUrl } from "@/lib/env";
import { contentTypeLabel } from "@/lib/format";
import { extractToc } from "@/lib/toc";
import { articleHref } from "@/lib/urls";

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

/**
 * One complete story, headline to author card. The page renders the first one;
 * stories the stream appends pass `appended`, which prefixes ids and lazy-loads the hero.
 */
export function ArticleStory({ a, appended = false }: { a: Article; appended?: boolean }) {
  const idPrefix = appended ? `${a.slug}--` : "";
  const toc = extractToc(a.body, idPrefix);
  const canonical = `${siteUrl}${articleHref(a)}`;
  const slots = Object.fromEntries(adPositions(a.body).map((i, n) => [i, <AdSlot key={i} slot={IN_ARTICLE[n]} />]));

  return (
    <article>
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
          <Picture img={a.mainImage} priority={!appended} ratio="16/9" className="rounded-[var(--radius)]" sizes="(min-width: 1280px) 900px, 100vw" />
          <Credit img={a.mainImage} />
        </figure>
      ) : null}

      <div className="mt-8 max-w-[var(--measure)] space-y-8">
        <VerificationLedger a={a} />
        <QuickAnswer text={a.quickAnswer} idPrefix={idPrefix} />
        <Toc items={toc} />
      </div>

      <div className="mt-8 max-w-[var(--measure)]">
        <PortableBody value={a.body} slots={slots} idPrefix={idPrefix} />
        <div className="mt-14 space-y-12">
          <ShareLinks variant="panel" shortId={a.shortId} url={canonical} title={a.title} />
          <Changelog a={a} idPrefix={idPrefix} />
          <AuthorBox a={a} />
        </div>
      </div>
    </article>
  );
}
