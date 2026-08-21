# DESIGN.md

The system for souravsspace.dev. Tokens live in `src/styles.css`; this file is
the reasoning behind them.

## Color

Strategy: **restrained shell, committed accents.** Chrome and page are warm
neutrals so the work carries the color. Project tiles are drenched graphite.
Amber and ember appear only on status, marks and glyph accents.

The reference is tryclucky.com, warmed. Its palette is `#ededed / #000 /
#ffc014 / #cc3f02`; every neutral here is tinted toward the amber hue, and
nothing is pure black or pure white.

| Token | Light | Role |
|---|---|---|
| `--desktop` | `oklch(0.905 0.008 72)` | wallpaper behind the window |
| `--window` | `oklch(0.985 0.004 85)` | window surface |
| `--chrome` | `oklch(0.955 0.005 80)` | titlebar, toolbar, sidebar, status bar |
| `--ink` | `oklch(0.19 0.012 62)` | body text |
| `--ink-muted` | `oklch(0.52 0.014 68)` | secondary text |
| `--hairline` | `oklch(0.87 0.006 75)` | 1px separators |
| `--tile` | `oklch(0.22 0.012 60)` | project tiles |
| `--tile-ink` | `oklch(0.95 0.006 80)` | text on tiles |
| `--amber` | `oklch(0.83 0.16 78)` | primary accent, acquired status |
| `--ember` | `oklch(0.55 0.17 42)` | secondary accent, building status |
| `--live` | `oklch(0.62 0.13 152)` | live status |

Dark mode is a tonal remap, not an inversion: `--desktop` drops to
`oklch(0.16 0.008 62)`, `--window` to `oklch(0.21 0.010 62)`, and the accents
lose a little chroma so they do not glare.

Every foreground/background pair used for text clears 4.5:1.

## Typography

Two families, both variable.

- **Display: Gabarito.** Rounded geometric, warm, heavy at 700-800. Stands in
  for Runde, the commercial face tryclucky.com uses. Headline sizes only.
- **Body: Geist.** The same family tryclucky.com sets its body in. Excellent
  tabular figures, which the clock and status bar rely on.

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
| `micro` | `0.6875rem` | status bar, menubar |

Display type sets at `leading-[0.95]` and `tracking-[-0.035em]`. Body prose caps
at 68ch. On dark surfaces, line-height gains 0.05.

## Elevation

macOS window shadows are layered, not one blur. The window uses three stops
plus a hairline border and an inner top highlight:

```
0 0 0 0.5px var(--hairline),
0 1px 2px oklch(0 0 0 / 0.06),
0 12px 28px oklch(0 0 0 / 0.10),
0 40px 80px oklch(0 0 0 / 0.12)
```

Tiles use a single soft stop. Popovers use two. Nothing else is elevated.

## Radii

`--radius: 0.625rem` stays as the base. The window is `18px`, tiles are `20px`,
chrome controls are pills or `8px`. Nested radii always step down.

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

- **Window chrome** (`src/components/shell/`): backdrop, menubar, titlebar,
  toolbar, sidebar, status bar. Chrome is `sticky`, never a scroll container.
- **Traffic lights** are decorative and `aria-hidden`. Real window controls live
  in the toolbar with visible labels.
- **Tiles** vary in span on purpose. Never a uniform icon-heading-paragraph grid.
- **Spec sheet** replaces the usual skills grid: label/value rows on hairlines,
  in the shape of the About This Mac panel.

## Bans

Beyond the shared rules: no gradient text, no side-stripe accents, no hero
metric row, no decorative glass, no monospace-as-costume, no uniform card grid,
no fake controls.
