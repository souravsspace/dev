# DESIGN.md

The system for souravsspace.dev. Tokens live in `src/styles.css`; this file is
the reasoning behind them.

## Theme

**Light only.** The scene is a founder skimming this on a bright office monitor
at 11am, and the site commits to it rather than hedging.

There is no dark mode and no appearance toggle. A segmented control offering a
single option is a fake control, and this site's whole argument is that its
controls are real. `color-scheme: light` is declared so form controls and
scrollbars follow.

## Color

Strategy: **monochrome, with two functional exceptions.**

The reference is tryclucky.com, warmed and then drained. Every neutral carries
a trace of warmth so the greys read as paper; nothing is pure white or pure
black.

| Token | Value | Role |
|---|---|---|
| `--window` | `oklch(0.992 0.003 86)` | window surface, tiles, chips |
| `--chrome` | `oklch(0.968 0.004 82)` | titlebar, toolbar, sidebar, status bar |
| `--sunken` | `oklch(0.951 0.005 80)` | recessed panels, work section ground |
| `--desktop` | `oklch(0.898 0.008 76)` | the desk the window sits on |
| `--hairline` | `oklch(0.883 0.005 78)` | 1px separators |
| `--graphite` | `oklch(0.235 0.012 62)` | type, buttons, the devices in the artwork |
| `--graphite-ink` | `oklch(0.955 0.005 82)` | type on graphite |
| `--live` | `oklch(0.58 0.13 152)` | something is running |
| `--ember` | `oklch(0.52 0.17 40)` | the marker pen, and mid-acquisition |

Only two colours survive, and both mean something. `--live` marks a product
that is up. `--ember` is the hand-drawn ring under "sold" and the in-acquisition
status; it stays a colour because a black ring around black type is invisible.

There is no gold. An amber accent ran through the badges, the glyphs and the
backdrop, and it read as decoration rather than emphasis. Black carries
emphasis now.

Every foreground/background pair used for text clears 4.5:1.

## Typography

Two families, both variable.

- **Display: Gabarito.** Rounded geometric, warm, heavy at 700-800. Stands in
  for Runde, the commercial face tryclucky.com uses. Headline sizes only.
- **Body: Geist.** The same family tryclucky.com sets its body in. Excellent
  tabular figures, which the status bar and post dates rely on.

Inter was removed. It is a training-data default and the site now has a voice
that does not need it.

Scale, fluid, ratio ≥ 1.25:

| Step | Size | Use |
|---|---|---|
| `display` | `clamp(2.75rem, 7vw, 5.5rem)` | hero headline |
| `title` | `clamp(1.75rem, 3.5vw, 2.75rem)` | section headings |
| `subtitle` | `clamp(1.125rem, 1.6vw, 1.375rem)` | tile names, lead paragraphs |
| `body` | `1rem` | prose |
| `meta` | `0.8125rem` | labels, status, chrome |
| `micro` | `0.6875rem` | status bar, sidebar group labels |

Display type sets at `leading-[0.95]` and `tracking-[-0.035em]`. Body prose caps
at 68ch.

## Elevation

macOS window shadows are layered, not one blur. The window uses four stops plus
a hairline:

```
0 0 0 0.5px var(--hairline),
0 1px 2px oklch(0 0 0 / 0.05),
0 12px 28px oklch(0 0 0 / 0.08),
0 40px 80px oklch(0 0 0 / 0.10)
```

Tiles use `--shadow-tile`, and `--shadow-tile-raised` on hover. Recessed panels
(the toolchain sheet, the glyph wells, the featured essay) use `--shadow-inset`,
which puts the light on the bottom lip so the panel reads as cut into the page
rather than sitting on it. Nothing else is elevated.

## Radii

`--radius: 0.625rem` stays as the base. The window is `18px`, tiles are `20px`,
chrome controls are pills or `8px`. Nested radii always step down.

## Width

The window caps at `1180px`. Wider than that and it stops reading as an
application window and starts reading as a page that happens to have a titlebar
on it. Below `sm` it goes full-bleed with square corners, which is what a Mac
app does when it fills the screen.

## Motion

Tokens live in `src/lib/motion.ts` so every surface shares one rhythm.

- **Ease:** `cubic-bezier(0.23, 1, 0.32, 1)`, lifted from tryclucky.com. Used
  for everything that is not spring-driven.
- **Springs:** `{ type: "spring", stiffness: 260, damping: 30 }` for layout,
  `{ stiffness: 420, damping: 32 }` for controls.
- **Durations:** 180ms for control states, 320ms for reveals, 600ms for the
  headline sequence. Exits run at ~65% of entry.
- **Stagger:** 40ms between headline words, 60ms between tiles.
- Only `transform`, `opacity` and `filter` are animated.
- Every motion path has a `prefers-reduced-motion` branch that lands on the
  final state immediately.

## Components

- **Window chrome** (`src/components/shell/`): backdrop, titlebar, toolbar,
  sidebar, status bar. Chrome is `sticky` and docks flush to the viewport top.
  Nothing in the window may carry `overflow` other than `visible`; it makes the
  window a scrollport and every `sticky` descendant stops sticking.
- **Traffic lights** are decorative and `aria-hidden`. Real window controls live
  in the toolbar with visible labels.
- **Tiles** vary in span on purpose. Never a uniform icon-heading-paragraph grid.
  They are paper, not graphite: with the site light-only, four dark slabs read
  as holes punched through the page.
- **Glyphs** (`src/components/art/`) are miniature products, not icons. A small
  Mac window for the web products, an iPhone for the apps, both in graphite on
  a recessed well. That ties the artwork to the window the site lives in and
  reads as "product" instantly. Each animates from the tile's hover *and* focus,
  so keyboard users get the same signal.
- **Spec sheet** replaces the usual skills grid: right-aligned labels and chip
  values in a recessed panel, in the shape of the About This Mac window.
- **404** renders inside the window like any other page, and lists real
  destinations. A 404 that drops the chrome says the site broke rather than
  that one address was wrong.

## The desk

The backdrop is a flat warm ground, one wide overhead light above where the
window sits, a 56px ruled grid at the threshold of visible, a vignette closing
the edges, and grain to stop the fills banding. No colour, nothing animated.

It used to be two enormous blurred colour blobs. That is the default look of
every generated landing page and it fought the window for attention.

## SEO

- `Person` and `WebSite` JSON-LD in the root, built from `src/data` so it cannot
  drift from what is rendered. `sameAs` carries the social profiles.
- Canonical URL on every route; `article:published_time` on posts.
- `public/sitemap.xml` generated by `scripts/generate-sitemap.mjs` from the same
  data. Re-run it after adding a project or a post.
- The portrait doubles as the favicon, SVG first with the `.ico` behind it.
- **Known gap:** there is no `og:image`. Open Graph will not render SVG, and
  there is no raster asset to point at yet.

## Bans

Beyond the shared rules: no gradient text, no side-stripe accents, no hero
metric row, no decorative glass, no monospace-as-costume, no uniform card grid,
no fake controls, no colour that does not mean something.
