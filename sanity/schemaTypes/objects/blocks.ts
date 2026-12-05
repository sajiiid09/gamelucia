import { defineArrayMember, defineField, defineType } from "sanity";

export const callout = defineType({
  name: "callout",
  title: "Callout",
  type: "object",
  fields: [
    defineField({ name: "tone", type: "string", options: { list: ["tip", "warning", "note"], layout: "radio" }, initialValue: "tip" }),
    defineField({ name: "title", type: "string" }),
    defineField({ name: "text", type: "text", rows: 3, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "title", subtitle: "tone" } },
});

export const steps = defineType({
  name: "steps",
  title: "Steps",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "step",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "detail", type: "text", rows: 3 }),
          ],
        }),
      ],
      validation: (r) => r.min(1),
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Steps" }) },
});

export const dataTable = defineType({
  name: "dataTable",
  title: "Table",
  type: "object",
  fields: [
    defineField({ name: "caption", type: "string", validation: (r) => r.required() }),
    defineField({ name: "columns", type: "array", of: [{ type: "string" }], validation: (r) => r.min(1) }),
    defineField({
      name: "rows",
      type: "array",
      of: [defineArrayMember({ type: "object", name: "row", fields: [defineField({ name: "cells", type: "array", of: [{ type: "string" }] })] })],
    }),
  ],
  preview: { select: { title: "caption" } },
});

export const spoiler = defineType({
  name: "spoiler",
  title: "Spoiler",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", initialValue: "Show story spoiler" }),
    defineField({ name: "text", type: "text", rows: 4, validation: (r) => r.required() }),
  ],
});

/** Shared Portable Text definition for articles, pages and author bios. */
export const portableText = defineType({
  name: "portableText",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: {
        annotations: [
          defineArrayMember({
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              defineField({ name: "href", type: "string", description: "Full URL, or a site path such as /games/gta-6/missions", validation: (r) => r.required() }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: "imageWithAlt" }),
    defineArrayMember({ type: "youtube" }),
    defineArrayMember({ type: "callout" }),
    defineArrayMember({ type: "steps" }),
    defineArrayMember({ type: "dataTable" }),
    defineArrayMember({ type: "spoiler" }),
  ],
});
