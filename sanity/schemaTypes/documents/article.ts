import { defineArrayMember, defineField, defineType, getPublishedId } from "sanity";
import { generateShortId, SHORT_ID_RE } from "../../../lib/short-links";
import { nextRotationAuthor, ROTATION_AUTHORS, ROTATION_COUNTS_QUERY } from "../../../lib/authors";
import { ShortLinkInput } from "../../components/ShortLinkInput";

export const CONTENT_TYPES = [
  { title: "Guide", value: "guide" },
  { title: "Walkthrough", value: "walkthrough" },
  { title: "Mission", value: "mission" },
  { title: "List", value: "list" },
  { title: "Comparison", value: "comparison" },
  { title: "News", value: "news" },
  { title: "Explainer", value: "explainer" },
];

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    { name: "content", default: true },
    { name: "evidence", title: "Evidence" },
    { name: "relations" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "content", validation: (r) => r.required().max(110) }),
    defineField({ name: "slug", type: "slug", group: "content", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: "game", type: "reference", to: [{ type: "game" }], group: "content", validation: (r) => r.required() }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      options: { filter: ({ document }) => ({ filter: "game._ref == $game", params: { game: (document.game as { _ref?: string } | undefined)?._ref ?? "" } }) },
      validation: (r) => r.required(),
    }),
    defineField({ name: "contentType", type: "string", group: "content", options: { list: CONTENT_TYPES }, initialValue: "guide", validation: (r) => r.required() }),
    defineField({
      name: "quickAnswer",
      type: "text",
      rows: 3,
      group: "content",
      description: "The direct answer, in two or three sentences, shown at the top. Only state what has been verified.",
      validation: (r) => r.max(420),
    }),
    defineField({ name: "excerpt", type: "text", rows: 2, group: "content", description: "Used on listings and as the default meta description.", validation: (r) => r.required().max(200) }),
    defineField({ name: "mainImage", type: "imageWithAlt", group: "content" }),
    defineField({ name: "body", type: "portableText", group: "content" }),
    defineField({
      name: "authors",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "author" }] })],
      description: "New articles start with the next author in the rotation (lib/authors.ts).",
      initialValue: async (_params, { getClient }) => {
        const rows = await getClient({ apiVersion: "2025-02-19" }).fetch<{ _id: string; count: number }[]>(ROTATION_COUNTS_QUERY, {
          ids: ROTATION_AUTHORS.map((a) => a.id),
        });
        const id = nextRotationAuthor(Object.fromEntries(rows.map((r) => [r._id, r.count])));
        return [{ _type: "reference", _ref: id, _key: id }];
      },
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "publishedAt", type: "datetime", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "updatedAt",
      title: "Meaningfully updated at",
      type: "datetime",
      group: "content",
      description: "Set only when the guidance changed. Typos do not count. Add a changelog entry too.",
    }),
    defineField({
      name: "verification",
      type: "object",
      group: "evidence",
      description: "How and when this guide was tested.",
      fields: [
        defineField({ name: "platform", type: "string", description: "e.g. PS5, Xbox Series X" }),
        defineField({ name: "gameVersion", title: "Game version / patch", type: "string" }),
        defineField({ name: "testedAt", type: "date" }),
        defineField({ name: "notes", type: "text", rows: 2 }),
      ],
    }),
    defineField({
      name: "changelog",
      type: "array",
      group: "evidence",
      of: [defineArrayMember({ type: "object", name: "change", fields: [defineField({ name: "date", type: "date", validation: (r) => r.required() }), defineField({ name: "note", type: "string", validation: (r) => r.required() })] })],
    }),
    defineField({ name: "tags", type: "array", group: "relations", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({
      name: "related",
      title: "Related articles",
      type: "array",
      group: "relations",
      description: "Hand-picked first. The site fills the rest from the same category.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })],
      validation: (r) => r.max(6),
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
    defineField({
      name: "shortId",
      title: "Short link",
      type: "string",
      group: "seo",
      description: "Branded l.gamelucia.com links for social posts. Generated automatically; locked after the first publish.",
      initialValue: () => generateShortId(),
      components: { input: ShortLinkInput },
      validation: (r) =>
        r.required().custom(async (value, context) => {
          if (typeof value !== "string" || !SHORT_ID_RE.test(value)) return "Must be 7 characters from the short-link alphabet.";
          const id = getPublishedId(context.document?._id ?? "");
          const taken = await context
            .getClient({ apiVersion: "2025-02-19" })
            .fetch<number>(`count(*[_type == "article" && shortId == $value && !(_id in [$id, "drafts." + $id]) && !(_id in path("versions.*." + $id))])`, { value, id });
          return taken > 0 ? "Another article already uses this short link. Regenerate it." : true;
        }),
    }),
  ],
  orderings: [{ title: "Newest", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "category.title", media: "mainImage" } },
});
