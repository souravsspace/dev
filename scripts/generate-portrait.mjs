import { readFileSync, writeFileSync } from "node:fs";

const PATH_RE = /<path\b([\s\S]*?)\/>/g;
const FILL_RE = /fill="(#[0-9a-fA-F]{3,6})"/;
const D_RE = /d="([\s\S]*?)"/;
const WHITESPACE_RE = /\s+/g;

const src = readFileSync("public/me.svg", "utf8");

// Every path in the file, with its fill.
const paths = [...src.matchAll(PATH_RE)].map(([, attrs]) => {
  const fill = FILL_RE.exec(attrs)?.[1] ?? "#000000";
  const d = D_RE.exec(attrs)?.[1] ?? "";
  return { d: d.replace(WHITESPACE_RE, " ").trim(), fill };
});

const luminance = (hex) => {
  const n =
    hex.length === 4
      ? hex
          .slice(1)
          .split("")
          .map((c) => Number.parseInt(c + c, 16))
      : [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return (0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]) / 255;
};

// Darkness becomes a mix of --portrait-ink into --portrait-plate. Those two
// are theme-independent on purpose: mapping onto --foreground/--window flipped
// the ramp in dark mode and rendered the hair white.
const toToken = (hex) => {
  const ink = Math.round((1 - luminance(hex)) * 100);
  return ink <= 1
    ? "var(--portrait-plate)"
    : `color-mix(in oklch, var(--portrait-ink) ${ink}%, var(--portrait-plate))`;
};

// One property per line, matching the formatter, so a regenerated file is
// already clean and `bun check` stays green without a follow-up fix pass.
const entries = paths
  .map((p, i) =>
    [
      "  {",
      `    d: "${p.d}",`,
      `    id: "p${i}",`,
      `    tone: "${toToken(p.fill)}",`,
      "  },",
    ].join("\n")
  )
  .join("\n");

writeFileSync(
  "src/components/portfolio/portrait-art.ts",
  `/**
 * Generated from public/me.svg.
 *
 * The source is a flat grayscale portrait on a white plate. Each path's
 * original grey becomes a mix of --portrait-ink into --portrait-plate.
 *
 * Those two tokens are deliberately theme-independent. Mapping them onto
 * --foreground/--window instead inverts the whole ramp in dark mode, which
 * turns the hair and beard white; the plate dims in dark mode instead.
 *
 * Regenerate rather than hand-edit if the source vector changes.
 */

export interface PortraitPath {
  d: string;
  /** Stable identity for React keys; the paths have no other one. */
  id: string;
  tone: string;
}

export const PORTRAIT_VIEWBOX = "0 0 1254 1254";

export const portraitPaths: PortraitPath[] = [
${entries}
];
`
);

console.log(`${paths.length} paths`);
