import { getArticles, getSiteSettings } from "@/lib/content";
import { absoluteUrl, articleHref } from "@/lib/urls";

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

export async function GET() {
  const [settings, articles] = await Promise.all([getSiteSettings(), getArticles({ limit: 30 })]);
  const items = articles
    .map(
      (a) => `<item><title>${esc(a.title)}</title><link>${absoluteUrl(articleHref(a))}</link><guid isPermaLink="true">${absoluteUrl(articleHref(a))}</guid><pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate><category>${esc(a.category.title)}</category>${a.excerpt ? `<description>${esc(a.excerpt)}</description>` : ""}</item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(settings.name)}</title><link>${absoluteUrl("/")}</link><description>${esc(settings.description)}</description><language>en-us</language><atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
