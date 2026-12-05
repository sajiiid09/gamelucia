import type { StructureResolver } from "sanity/structure";

const SINGLETONS = ["siteSettings"];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("GameLucia")
    .items([
      S.listItem().title("Site settings").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("article").title("Articles"),
      S.documentTypeListItem("game").title("Games & topics"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("author").title("Authors"),
      S.documentTypeListItem("page").title("Pages"),
      S.divider(),
      S.listItem()
        .title("Maps")
        .child(
          S.list()
            .title("Maps")
            .items([
              S.documentTypeListItem("gameMap").title("Maps"),
              S.documentTypeListItem("markerCategory").title("Marker categories"),
              S.documentTypeListItem("mapMarker").title("Markers"),
            ]),
        ),
      ...S.documentTypeListItems().filter(
        (item) =>
          !SINGLETONS.includes(item.getId() ?? "") &&
          !["article", "game", "category", "author", "page", "gameMap", "markerCategory", "mapMarker"].includes(item.getId() ?? ""),
      ),
    ]);

export { SINGLETONS };
