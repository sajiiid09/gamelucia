# Design: GameLucia

The locked system. Pages share it. Change it on purpose and in this file first; `app/globals.css` is the source of truth for values.

## System
- Genre: editorial publication (game guides)
- Theme: custom. Idea: *every guide is a dated field report; the test record sits under the headline.*
- Vibe: night-drive editorial, tested, exact, unhurried
- Axes: light paper / condensed display / rose accent. Night chrome over cool paper.
- References studied (Inspo / Awwwards): Quanta, Smithsonian, Hypebeast, Eye magazine, plus the three owner references. Taken: rule-led listings, numbered rails, dark chrome with a single warm accent. Not taken: cards, gradients, pills, neon glow.

## Surfaces
- **Night** (`data-surface="night"`): masthead, homepage lead band, game hub header, map header, footer. Deep navy, warm off-white ink.
- **Paper** (default): everything people read for long. Cool off-white, not cream.
- One accent: sunset rose. Fills (buttons, quick-answer rule, step numbers on paper use `accent-ink`). Never more than one accent per view.

## Tokens (roles)
```css
--color-paper / -2 / -3     surfaces, insets, image placeholders
--color-ink / -2            text, secondary text
--color-muted               dates, captions, counts
--color-rule / -strong      hairlines between items / section heads (2px)
--color-accent              rose fill
--color-accent-ink          rose text on the current surface (AA contrast)
--color-on-accent           text on rose
--color-focus               focus ring (2px, offset 2px, instant)
--font-display  Antonio      headlines, numbers, ledger values
--font-body     Newsreader   long reading, deks, quick answers
--font-ui       Hanken Grotesk  nav, labels, meta, tables, steps
```
Night values are separate `--night-*` tokens remapped inside `[data-surface="night"]`. No colour or font literal outside the token block.

## Type
- Display sizes: `--text-display` (page H1), `--text-display-s` (lead story, section H1s), `--text-section` (H2), `--text-title` (story headlines).
- Headlines in sentence case. Labels, kickers, nav: UI face, sentence case, never tracked capitals.
- Reading measure 68ch, line-height 1.68.

## Layout
- Container 1320px + fluid gutter; 12-column grid (`.grid-12`), gap `--space-lg`. Wider screens grow gutters, not measure.
- Section rhythm `--section-gap`.
- Separation by rules, not boxes. Radius ≈ 0. No shadows.
- Images always in a fixed aspect box (`Picture`) to keep CLS at 0. Lead 2:1, cards 3:2, rows 4:3, hub 4:3.

## Components
- Listings: `StoryCard` (lead / md / sm), `StoryRow`, `NumberedList` (recency, never "most read" without data), `CategoryIndex` (real counts).
- Article: `Byline`, `VerificationLedger` (signature), `QuickAnswer`, `Toc` (`<details>` on mobile), `PortableBody` (callout, steps, table, spoiler, image, YouTube facade), `Changelog`, `Sources`, `AuthorBox`, `Related`.
- Controls: primary = rose fill, dark text, square; secondary = underline link in `accent-ink`.

## Motion
- Still. Only a headline underline on hover (background-size), 200ms. Everything ends at once under reduced motion.

## Ads
- Reserved boxes only (`components/ads/config.ts`), off by default, never between the quick answer and the first section, never mock creatives.

## Rules carried from Hallmark
Tokens only; `overflow-x: clip`; `minmax(0,1fr)` tracks; focus-visible everywhere; no invented metrics; no middle-dot meta strings; content visible without JavaScript. Run `node ~/.claude/skills/hallmark/scripts/sloplint.mjs app components --genre editorial` before shipping visual changes.
