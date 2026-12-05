"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "./lib/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { SINGLETONS, structure } from "./sanity/structure";

export default defineConfig({
  name: "gamelucia",
  title: "GameLucia",
  basePath: "/studio",
  projectId: sanityProjectId || "unconfigured",
  dataset: sanityDataset,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : actions,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: sanityApiVersion })],
});
