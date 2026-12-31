# Design: GameLucia

The locked system. Pages share it. Change it on purpose and in this file first; `app/globals.css` is the source of truth for values.

## System
- Genre: gaming news and guides portal. Homepage structure follows GameRant (layout only, our own theme); see Home order below.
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
- Socials: `SocialIcons` (round icon buttons: header 2xl+, mobile menu, footer brand panel) and `SocialList` (icon + label + handle: footer Follow column, Follow us sidebar cards). Accounts live in `lib/social.ts`; Sanity `siteSettings.social` overrides when filled. They also feed Organization `sameAs`.
- Home order (mirrors GameRant): hero (`StoryOverlay` lead + `LatestRail` with centred label and "More ↓"), four-up overlay band, **Shorts** (`ShortsRail`: 5 vertical 9:16 cards from our YouTube channels' RSS via `lib/youtube.ts`, cached hourly, plays in a `<dialog>`; links to YouTube without JS), **Videos** (`VideoCarousel`, long uploads, arrows) beside **Popular in GTA 6** (numbered section tiles), **Play free in your browser** (`PlayRow`, 4 games, links to `/play`), **Must-Read Guides** (1 big + 2 tall overlays), in-feed ad, **Latest** feed card (filter pills + large `StoryRow`) with sidebar (Trending now, Follow us, ads), map teaser. Shelf headings use `SectionHead` (title + "See more →"). Sections hide when YouTube returns nothing.
- Footer: brand panel (logo, description, social icons), then columns: Games, Sections, GameLucia, Follow, Spotted a mistake.
- Section headings: `.section-title`, uppercase display face with a sunset rule running to the edge.
- Article: chip + type, big display H1, dek, byline between rules, 16:9 hero, Quick answer card, "In this guide" (`<details>`, open), body with H2s flagged by a pink side bar, steps as a numbered card, tables with a sunset header row, changelog, author card, related cards. **No Sources section, citations or outlet credits** — articles are our own research. Right sidebar: "Keep reading" list, medium rectangle, Follow us card, half-page ad (sticky).
- Article stream (`StoryStream`): when a story ends the next one follows on the same page under an "Up next" rule, up to 8 stories, then Related and the footer. Order comes from `mixStories` (a different game or film each time, newest first). The URL and tab title follow the story on screen; "Keep reading" marks the current story and ticks the read ones. Stories load on scroll only; the next story is a plain link without JavaScript.
- Browser games (`/play`, `components/play/`): featured lead + 2 overlays, then a 4-up library with type filters, search and a Saved list (localStorage). Games come from `lib/browser-games.ts` and always open on the maker's own site in a new tab. First Play per session shows one prompt with "Play now" and an optional "Follow" on X; following never unlocks anything.
- Social banners (`scripts/social-banners.mts`): 1080x1350, picture over a colour panel, Antonio capitals, white GAMELUCIA tag on the seam, round logo badge inside the square-crop area. Panel colour: GTA 6 by section, everything else by title.

## Ads (portal standard units, all reserved to keep CLS at 0)
| Slot | Where | Size reserved |
| --- | --- | --- |
| `header` | above the header, every page | 320x100 mobile / 728x90 desktop |
| `sidebar-top` | top of sidebar (home), below "Keep reading" (article) | 300x250, desktop only |
| `sidebar-sticky` | sticky in sidebar | 300x600, desktop only |
| `in-article-1/2/3` | at section breaks only (before an H2, never between a heading and its text) | 336x280 |
| `in-feed` | between home shelves | 300x250 |
| `footer` | above the footer | 320x250 mobile / 728x90 desktop |

Off by default. `NEXT_PUBLIC_ADS_DEBUG=true` shows the reserved boxes. Never mock creatives.

Consent: banner (bottom card, Accept all / Reject all, equal size) only in the EEA, UK and Switzerland; everyone else is tracked without a prompt. Ad blockers get one dismissible modal per session (`AdblockNotice`): why ads matter, accordion steps per blocker (the reader's browser opens first), "reload" and "continue without" actions. It never blocks reading.

## Motion
- Card images zoom 4% on hover (500ms), headline turns accent. Nothing else moves. Reduced motion ends transitions at once.

## Imagery
- Use credited Rockstar imagery with a source link. Store article images in Sanity and keep shared application artwork in `public/`.
- Always inside a fixed aspect box (`Picture`). Hero 16:9; overlays 16:9, 4:3 or 21:9.

## Rules
Tokens only; `overflow-x: clip`; `minmax(0,1fr)` tracks; focus-visible everywhere; no invented metrics ("New guides" is recency, not popularity); content and navigation work without JavaScript (the theme toggle is the only enhancement in the chrome).
