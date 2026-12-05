import { defineArrayMember, defineField, defineType } from "sanity";

export const game = defineType({
  name: "game",
  title: "Game / topic",
  type: "document",
  groups: [{ name: "content", default: true }, { name: "seo" }],
  fields: [
    defineField({ name: "title", type: "string", group: "content", description: "Full title, e.g. Grand Theft Auto VI", validation: (r) => r.required() }),
    defineField({ name: "shortTitle", type: "string", group: "content", description: "Used in navigation, e.g. GTA VI", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "content", options: { source: "shortTitle" }, description: "URL segment, e.g. gta-6", validation: (r) => r.required() }),
    defineField({
      name: "kind",
      type: "string",
      group: "content",
      options: { list: [{ title: "Game", value: "game" }, { title: "Film", value: "film" }, { title: "Show", value: "show" }], layout: "radio" },
      initialValue: "game",
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3, group: "content", validation: (r) => r.required() }),
    defineField({ name: "platforms", type: "array", of: [{ type: "string" }], group: "content", options: { layout: "tags" } }),
    defineField({ name: "releaseDate", type: "date", group: "content" }),
    defineField({ name: "developer", type: "string", group: "content" }),
    defineField({ name: "heroImage", type: "imageWithAlt", group: "content" }),
    defineField({
      name: "categories",
      title: "Category order",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      description: "Controls the order of the hub navigation.",
    }),
    defineField({ name: "featuredArticles", type: "array", group: "content", of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })], validation: (r) => r.max(6) }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current", media: "heroImage" } },
});
