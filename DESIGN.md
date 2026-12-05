# Design: GameLucia

The locked system. Pages share it. Change it on purpose and in this file first; `app/globals.css` is the source of truth for values.

## System
- Genre: gaming news and guides portal. Structure follows the big portals (IGN, GameRant, GameSpot): dense listings, a hero with a latest rail, a trending strip, a sidebar and standard ad units.
- Theme: **Vice City sunset.** GTA VI's pink → orange → violet sky is the only accent family, on a near-black violet chrome.
- Modes: light and dark. Dark follows the OS until the reader picks a mode with the header toggle. The choice is stored in `localStorage.theme` and applied before first paint by an inline script in `app/layout.tsx`.

## Surfaces
- **Chrome** (`.chrome` + `data-surface="night"`): header and footer. Always dark, one step darker than any page surface.
- **Page** (`--color-paper`): faint violet-white in light mode, deep violet-navy in dark mode.
- **Card** (`.card`, `--color-paper-2`): white in light mode with a soft shadow; lifted navy in dark mode. Rounded `--radius` (6px).
- **Sunset bar** (`.sunset-bar`): trending strip, table headers, primary buttons. Dark text on the pink→orange gradient (AA).

## Tokens (roles)
```css
--color-paper / -2 / -3     page, card, placeholder/hover
--color-ink / -2            text, secondary text
--color-muted               dates, captions, counts
--color-rule / -strong      hairlines / strong rules
--color-accent              sunset pink (fills, rules)
--color-accent-ink          pink text that passes AA on the current mode
--sun-pink / -orange / -violet, --sunset, --scrim
--font-display  Antonio          headlines, section titles (often uppercase)
--font-body/ui  Hanken Grotesk   everything else
```
Light and dark values live in `--light-*` and `--dark-*`; `[data-theme="dark"]`, the OS media query and `[data-surface="night"]` remap them.

## Components
- Listings: `StoryOverlay` (headline over image on a scrim, hero and top row), `StoryCard` (image + body card), `StoryRow` (thumb left), `StoryMini` (rail item, thumb right), `NumberedList` (sunset numerals, recency only), `CategoryIndex` (tiles with real counts).
- Labels: `.chip`, a slanted HUD-style tag in the sunset gradient. Category name only.
- Section headings: `.section-title`, uppercase display face with a sunset rule running to the edge.
- Article: chip + type, big display H1, dek, byline between rules, 16:9 hero, Quick answer card, "In this guide" (`<details>`, open), body with H2s flagged by a pink side bar, steps as a numbered card, tables with a sunset header row, sources, author card, related cards. Right sidebar: medium rectangle, "More GTA 6" rail, half-page ad (sticky).

## Ads (portal standard units, all reserved to keep CLS at 0)
| Slot | Where | Size reserved |
| --- | --- | --- |
| `header` | above the header, every page | 320x100 mobile / 728x90 desktop |
| `sidebar-top` | top of sidebar (home, article) | 300x250, desktop only |
| `sidebar-sticky` | sticky in sidebar | 300x600, desktop only |
| `in-article-1/2/3` | at section breaks only (before an H2, never between a heading and its text) | 336x280 |
| `in-feed` | between home shelves | 300x250 |
| `footer` | above the footer | 320x250 mobile / 728x90 desktop |

Off by default. `NEXT_PUBLIC_ADS_DEBUG=true` shows the reserved boxes. Never mock creatives.

## Motion
- Card images zoom 4% on hover (500ms), headline turns accent. Nothing else moves. Reduced motion ends transitions at once.

## Imagery
- Official Rockstar material only: stills cut from the official trailers (`public/media/gta6`) and press key art, credited with a source link on every use (`lib/content/seed/media.ts`).
- Always inside a fixed aspect box (`Picture`). Hero 16:9; overlays 16:9, 4:3 or 21:9.

## Rules
Tokens only; `overflow-x: clip`; `minmax(0,1fr)` tracks; focus-visible everywhere; no invented metrics ("New guides" is recency, not popularity); content and navigation work without JavaScript (the theme toggle is the only enhancement in the chrome).
