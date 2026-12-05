import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required().custom((s) => (s?.current === "map" ? "\"map\" is reserved for the map page" : true)),
    }),
    defineField({ name: "game", type: "reference", to: [{ type: "game" }], validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3, description: "Shown at the top of the category page. Write it for readers, not keywords." }),
    defineField({ name: "seo", type: "seo" }),
  ],
  preview: { select: { title: "title", subtitle: "game.shortTitle" } },
});
