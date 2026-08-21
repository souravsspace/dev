import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync("public/me.svg", "utf8");

// Every path in the file, with its fill.
const paths = [...src.matchAll(/<path\b([\s\S]*?)\/>/g)].map((m) => {
  const attrs = m[1];
  const fill = /fill="(#[0-9a-fA-F]{3,6})"/.exec(attrs)?.[1] ?? "#000000";
  const d = /d="([\s\S]*?)"/.exec(attrs)?.[1] ?? "";
  return { d: d.replace(/\s+/g, " ").trim(), fill };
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

// Darkness becomes a mix of --foreground into --window, so the portrait
// re-tones itself in dark mode instead of staying a white square.
const toToken = (hex) => {
  const ink = Math.round((1 - luminance(hex)) * 100);
  return ink <= 1
    ? "var(--window)"
    : `color-mix(in oklch, var(--foreground) ${ink}%, var(--window))`;
};

const entries = paths
  .map((p, i) => `  { d: "${p.d}", id: "p${i}", tone: "${toToken(p.fill)}" },`)
  .join("\n");

writeFileSync(
  "src/components/portfolio/portrait-art.ts",
  `/**
 * Generated from public/me.svg.
 *
 * The source is a flat grayscale portrait on a white plate. Each path's
 * original grey is converted to a mix of --foreground into --window, so the
 * artwork re-tones itself for dark mode rather than sitting there as a white
 * rectangle. The background plate itself is dropped; the portrait draws
 * straight onto the window surface.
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
