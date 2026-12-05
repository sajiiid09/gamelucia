import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Map content model. The public site currently lists markers as crawlable HTML;
 * an interactive viewer can render the same documents later without a migration.
 */
export const gameMap = defineType({
  name: "gameMap",
  title: "Map",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "game", type: "reference", to: [{ type: "game" }], validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Base map image", type: "imageWithAlt", description: "Only upload artwork you have the rights to use." }),
    defineField({ name: "regions", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
  ],
});

export const markerCategory = defineType({
  name: "markerCategory",
  title: "Marker category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "game", type: "reference", to: [{ type: "game" }], validation: (r) => r.required() }),
    defineField({ name: "iconKey", type: "string", description: "Reserved for the map viewer, e.g. mission, vehicle, collectible." }),
  ],
});

export const mapMarker = defineType({
  name: "mapMarker",
  title: "Map marker",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "map", type: "reference", to: [{ type: "gameMap" }], validation: (r) => r.required() }),
    defineField({ name: "category", type: "reference", to: [{ type: "markerCategory" }], validation: (r) => r.required() }),
    defineField({ name: "x", type: "number", description: "0–1 from the left edge of the base map.", validation: (r) => r.required().min(0).max(1) }),
    defineField({ name: "y", type: "number", description: "0–1 from the top edge of the base map.", validation: (r) => r.required().min(0).max(1) }),
    defineField({ name: "region", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "verified", type: "boolean", initialValue: false, description: "Only verified markers are published on the site." }),
    defineField({ name: "verifiedAt", type: "date" }),
    defineField({ name: "related", title: "Related articles", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })] }),
  ],
  preview: { select: { title: "title", subtitle: "category.title" } },
});
