import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "title", type: "string", description: "Overrides the page title in search results. Aim for under 60 characters.", validation: (r) => r.max(70) }),
    defineField({ name: "description", type: "text", rows: 3, description: "Meta description. Aim for 120–160 characters.", validation: (r) => r.max(180) }),
    defineField({ name: "canonical", type: "url", description: "Only set when this content is canonically published elsewhere." }),
    defineField({ name: "noindex", type: "boolean", initialValue: false }),
    defineField({ name: "ogImage", title: "Social image", type: "imageWithAlt" }),
  ],
});
