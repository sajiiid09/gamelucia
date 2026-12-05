import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content/types";
import { formatDate } from "@/lib/format";
import { authorHref } from "@/lib/urls";
import { StoryCard } from "@/components/listing/StoryCard";

/** Byline and dates. Updated only shows when it differs from publication. */
export function Byline({ a }: { a: Article }) {
  const updated = a.updatedAt && a.updatedAt > a.publishedAt;
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-sm text-ink-2">
      {a.authors.length ? (
        <p>
          By{" "}
          {a.authors.map((p, i) => (
            <span key={p.slug}>
              {i > 0 ? (i === a.authors.length - 1 ? " and " : ", ") : null}
              <Link href={authorHref(p.slug)} rel="author" className="font-semibold text-ink underline decoration-rule underline-offset-4 hover:decoration-ink">
                {p.name}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
      <p>
        Published <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
      </p>
      {updated ? (
        <p>
          Updated <time dateTime={a.updatedAt}>{formatDate(a.updatedAt)}</time>
        </p>
      ) : null}
    </div>
  );
}

/**
 * The signature element: how this guide was tested, set as a ledger under the
 * headline. Hidden when the editor recorded nothing.
 */
export function VerificationLedger({ a }: { a: Article }) {
  const v = a.verification;
  const rows = [
    ["Tested on", v?.platform],
    ["Game version", v?.gameVersion],
    ["Last tested", v?.testedAt ? formatDate(v.testedAt) : undefined],
  ].filter((r): r is [string, string] => Boolean(r[1]));
  if (!rows.length) return null;
  return (
    <section aria-label="How this guide was tested" className="border-y-2 border-rule-strong font-ui">
      <dl className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {rows.map(([k, val]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-2.5 sm:block sm:px-4 sm:py-3 sm:first:pl-0">
            <dt className="text-xs text-muted">{k}</dt>
            <dd className="text-right font-display text-lg font-medium text-ink sm:mt-0.5 sm:text-left sm:text-xl">{val}</dd>
          </div>
        ))}
      </dl>
      {v?.notes ? <p className="border-t border-rule py-2 text-sm text-ink-2">{v.notes}</p> : null}
    </section>
  );
}

export function QuickAnswer({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <section aria-labelledby="quick-answer" className="border-l-4 border-accent bg-paper-2 px-5 py-4">
      <h2 id="quick-answer" className="font-ui text-sm font-semibold tracking-normal text-ink">
        Quick answer
      </h2>
      <p className="mt-1 font-body text-[length:var(--text-reading)] leading-relaxed text-ink">{text}</p>
    </section>
  );
}

export function Sources({ a }: { a: Article }) {
  if (!a.sources.length) return null;
  return (
    <section aria-labelledby="sources" className="font-ui">
      <h2 id="sources" className="border-b-2 border-rule-strong pb-2 text-2xl">
        Sources
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-2 marker:text-muted">
        {a.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" className="underline decoration-rule underline-offset-4 hover:decoration-ink">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Changelog({ a }: { a: Article }) {
  if (!a.changelog.length) return null;
  return (
    <section aria-labelledby="changes" className="font-ui">
      <h2 id="changes" className="border-b-2 border-rule-strong pb-2 text-2xl">
        What changed
      </h2>
      <ul className="mt-1">
        {a.changelog.map((c) => (
          <li key={`${c.date}-${c.note}`} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-3 text-sm">
            <time dateTime={c.date} className="text-muted">
              {formatDate(c.date)}
            </time>
            <span className="text-ink-2">{c.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AuthorBox({ a }: { a: Article }) {
  if (!a.authors.length) return null;
  return (
    <section aria-label="About the author" className="font-ui">
      {a.authors.map((p) => (
        <div key={p.slug} className="flex gap-4 border-t-2 border-rule-strong pt-5">
          {p.image ? (
            <Image src={p.image.src} alt={p.image.alt || p.name} width={64} height={64} className="h-16 w-16 shrink-0 object-cover" />
          ) : null}
          <div>
            <p className="font-semibold text-ink">
              <Link href={authorHref(p.slug)} className="hover:underline">
                {p.name}
              </Link>
              {p.role ? <span className="font-normal text-muted">, {p.role}</span> : null}
            </p>
            {p.shortBio ? <p className="mt-1 text-sm text-ink-2">{p.shortBio}</p> : null}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Related({ a }: { a: Article }) {
  if (!a.related.length) return null;
  return (
    <section aria-labelledby="related" className="section-gap border-t border-rule">
      <div className="container-site">
        <h2 id="related" className="text-[length:var(--text-section)]">
          Related {a.game.shortTitle} guides
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {a.related.map((r) => (
            <StoryCard key={r.slug} a={r} size="sm" showExcerpt={false} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
