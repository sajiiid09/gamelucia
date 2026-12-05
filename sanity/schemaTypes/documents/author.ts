import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", description: "e.g. Guides editor" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "shortBio", type: "text", rows: 2, description: "One or two sentences shown under articles.", validation: (r) => r.max(280) }),
    defineField({ name: "bio", type: "portableText" }),
    defineField({ name: "expertise", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "sameAs", title: "Profiles", description: "Public profiles (YouTube, X, Bluesky…) used for authorship structured data.", type: "array", of: [{ type: "url" }] }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "image" } },
});
