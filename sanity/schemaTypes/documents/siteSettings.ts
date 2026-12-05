import { defineArrayMember, defineField, defineType } from "sanity";

export const AD_SLOTS = ["header", "in-article-1", "in-article-2", "in-article-3", "in-feed", "sidebar-top", "sidebar-sticky", "footer"] as const;

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", initialValue: "GameLucia", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3, validation: (r) => r.required().max(200) }),
    defineField({
      name: "emails",
      type: "object",
      fields: [
        defineField({ name: "editorial", type: "email" }),
        defineField({ name: "corrections", type: "email" }),
        defineField({ name: "advertising", type: "email" }),
      ],
    }),
    defineField({
      name: "social",
      type: "array",
      of: [defineArrayMember({ type: "object", name: "socialLink", fields: [defineField({ name: "label", type: "string" }), defineField({ name: "url", type: "url" })] })],
    }),
    defineField({ name: "defaultOgImage", title: "Default social image", type: "imageWithAlt" }),
    defineField({
      name: "disabledAdSlots",
      title: "Disabled ad slots",
      description: "Ads are off site-wide until NEXT_PUBLIC_ADS_ENABLED=true. Use this to switch individual slots off.",
      type: "array",
      of: [{ type: "string" }],
      options: { list: AD_SLOTS.map((s) => ({ title: s, value: s })) },
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
