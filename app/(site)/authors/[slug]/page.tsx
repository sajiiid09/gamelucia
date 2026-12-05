import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableBody } from "@/components/article/PortableBody";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { StoryRow } from "@/components/listing/StoryCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticles, getAuthor, getAuthorSlugs } from "@/lib/content";
import { PLACEHOLDER, orPlaceholder } from "@/lib/params";
import { personLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { authorHref } from "@/lib/urls";

export const ensureStatic = "navigation";
// Fully static page per URL; params are read before render so unknown slugs return a real 404.
export const instant = false;

export async function generateStaticParams() {
  return orPlaceholder((await getAuthorSlugs()).map((slug) => ({ slug })), { slug: PLACEHOLDER });
}

export async function generateMetadata({ params }: PageProps<"/authors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = slug === PLACEHOLDER ? null : await getAuthor(slug);
  if (!a) return {};
  return buildMetadata({ title: `${a.name}${a.role ? `, ${a.role}` : ""}`, description: a.shortBio, path: authorHref(a.slug), image: a.image, type: "profile" });
}

export default async function AuthorPage({ params }: PageProps<"/authors/[slug]">) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const author = await getAuthor(slug);
  if (!author) notFound();
  const articles = await getArticles({ author: slug, limit: 30 });

  return (
    <div className="container-site pt-6 pb-[var(--section-gap)]">
      <Breadcrumbs items={[{ name: author.name, path: authorHref(author.slug) }]} />
      <div className="grid-12 mt-8 gap-y-10">
        <header className="col-span-12 lg:col-span-4">
          {author.image ? <Image src={author.image.src} alt={author.image.alt || author.name} width={160} height={160} className="mb-6 h-40 w-40 object-cover" priority /> : null}
          <h1 className="text-[length:var(--text-display-s)]">{author.name}</h1>
          {author.role ? <p className="mt-2 text-lg text-ink-2">{author.role}</p> : null}
          {author.expertise.length ? (
            <div className="mt-6">
              <h2 className="font-ui text-sm font-semibold tracking-normal">Covers</h2>
              <p className="mt-1 text-ink-2">{author.expertise.join(", ")}</p>
            </div>
          ) : null}
          {author.sameAs.length ? (
            <ul className="mt-6 space-y-1 text-sm">
              {author.sameAs.map((u) => (
                <li key={u}>
                  <a href={u} rel="me noopener" className="link-accent">
                    {new URL(u).hostname.replace(/^www\./, "")}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </header>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          {author.bio?.length ? <PortableBody value={author.bio} /> : author.shortBio ? <p className="font-body text-xl text-ink-2">{author.shortBio}</p> : null}
          <h2 className="mt-12 border-b-2 border-rule-strong pb-2 text-[length:var(--text-section)]">Guides by {author.name}</h2>
          {articles.length ? articles.map((a) => <StoryRow key={a.slug} a={a} />) : <p className="mt-4 text-ink-2">No published guides yet.</p>}
        </div>
      </div>
      <JsonLd data={personLd(author)} />
    </div>
  );
}
