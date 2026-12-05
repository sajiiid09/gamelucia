import { defineField, defineType } from "sanity";

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe what the image shows for readers who cannot see it.",
      validation: (r) => r.required().min(5),
    }),
    defineField({ name: "caption", type: "string" }),
    defineField({ name: "credit", type: "string", description: "e.g. “GameLucia capture, PS5” or “Rockstar Games”." }),
    defineField({ name: "sourceUrl", title: "Source URL", type: "url" }),
  ],
});
