import { article } from "./documents/article";
import { author } from "./documents/author";
import { category } from "./documents/category";
import { game } from "./documents/game";
import { gameMap, mapMarker, markerCategory } from "./documents/map";
import { page } from "./documents/page";
import { siteSettings } from "./documents/siteSettings";
import { callout, dataTable, portableText, spoiler, steps } from "./objects/blocks";
import { imageWithAlt } from "./objects/imageWithAlt";
import { seo } from "./objects/seo";
import { youtube } from "./objects/youtube";

export const schemaTypes = [
  // documents
  siteSettings,
  game,
  category,
  article,
  author,
  page,
  gameMap,
  markerCategory,
  mapMarker,
  // objects
  seo,
  imageWithAlt,
  youtube,
  callout,
  steps,
  dataTable,
  spoiler,
  portableText,
];
