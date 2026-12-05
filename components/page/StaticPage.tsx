import { notFound } from "next/navigation";
import { PortableBody } from "@/components/article/PortableBody";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getPage, getSiteSettings } from "@/lib/content";
import { formatDate } from "@/lib/format";

/** About, contact, privacy and terms. CMS `page` documents override built-in copy. */
export async function StaticPage({ slug }: { slug: string }) {
  const [p, settings] = await Promise.all([getPage(slug), getSiteSettings()]);
  if (!p) notFound();
  const emails = [
    ["Editorial and guide suggestions", settings.emails.editorial],
    ["Corrections", settings.emails.corrections],
    ["Advertising", settings.emails.advertising],
  ].filter((e): e is [string, string] => Boolean(e[1]));

  return (
    <div className="container-site pt-6 pb-[var(--section-gap)]">
      <Breadcrumbs items={[{ name: p.title, path: `/${slug}` }]} />
      <div className="mt-8 max-w-[var(--measure)]">
        <h1 className="text-[length:var(--text-display-s)]">{p.title}</h1>
        {p.intro ? <p className="mt-4 font-body text-xl text-ink-2">{p.intro}</p> : null}
        {p.updatedAt ? (
          <p className="mt-4 text-sm text-muted">
            Last updated <time dateTime={p.updatedAt}>{formatDate(p.updatedAt)}</time>
          </p>
        ) : null}

        {slug === "contact" ? (
          emails.length ? (
            <dl className="mt-10 border-t-2 border-rule-strong">
              {emails.map(([label, email]) => (
                <div key={label} className="border-b border-rule py-5">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-1 font-display text-2xl">
                    <a href={`mailto:${email}`} className="link-accent">
                      {email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-10 border-t-2 border-rule-strong pt-5 text-ink-2">Contact addresses are being set up. Please check back shortly.</p>
          )
        ) : null}

        {p.body.length ? (
          <div className="mt-10">
            <PortableBody value={p.body} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
