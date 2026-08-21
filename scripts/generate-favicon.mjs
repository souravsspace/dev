import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * Writes the favicon set from public/me.svg.
 *
 * The portrait is drawn on a 1254 square with a lot of air around it, which
 * reads as a smudge at 16px. These icons crop to the artwork with a small
 * margin and round the plate, so the tab shows a face rather than a speck.
 *
 * public/favicon.svg      rounded, what modern browsers use
 * public/favicon.ico      rounded, for anything that still asks for .ico
 * public/apple-touch-icon.png  square, iOS masks its own corners
 *
 * The raster steps shell out to qlmanage, so they only run on macOS. The SVG
 * is written either way, and the committed rasters stay valid until the
 * portrait changes.
 */

/** Content bounds of the artwork, measured from a render of me.svg. */
const CONTENT = { height: 823, width: 776, x: 219, y: 206 };
/** Square viewBox around the content, with room to breathe. */
const SIDE = 940;
const BOX = {
  x: Math.round(CONTENT.x + CONTENT.width / 2 - SIDE / 2),
  y: Math.round(CONTENT.y + CONTENT.height / 2 - SIDE / 2),
};
/** 22% of the side, which is roughly the macOS icon curve. */
const RADIUS = Math.round(SIDE * 0.22);

const ICO_SIZES = [16, 24, 32, 48, 64];
const APPLE_SIZE = 180;

const source = readFileSync("public/me.svg", "utf8");
const body = source
  .slice(
    source.indexOf(">", source.indexOf("<svg")) + 1,
    source.lastIndexOf("</svg>")
  )
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .trim();

const svg = ({ rounded }) => {
  const view = `${BOX.x} ${BOX.y} ${SIDE} ${SIDE}`;
  const clip = rounded
    ? `  <defs>
    <clipPath id="round">
      <rect x="${BOX.x}" y="${BOX.y}" width="${SIDE}" height="${SIDE}" rx="${RADIUS}" ry="${RADIUS}" />
    </clipPath>
  </defs>
`
    : "";
  const open = rounded ? '  <g clip-path="url(#round)">' : "  <g>";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${SIDE}" height="${SIDE}">
  <title>Sourav Ukil</title>
${clip}${open}
${body}
  </g>
</svg>
`;
};

writeFileSync("public/favicon.svg", svg({ rounded: true }));

let qlmanage = true;
try {
  execFileSync("qlmanage", ["-h"], { stdio: "ignore" });
} catch {
  qlmanage = false;
}

if (!qlmanage) {
  process.stdout.write(
    "wrote public/favicon.svg (qlmanage missing, rasters unchanged)\n"
  );
  process.exit(0);
}

const work = mkdtempSync(join(tmpdir(), "favicon-"));

/** Renders an SVG at one size and hands back the PNG bytes. */
const render = (path, size) => {
  const out = join(work, `out-${size}`);
  mkdirSync(out, { recursive: true });
  execFileSync("qlmanage", ["-t", "-s", String(size), "-o", out, path], {
    stdio: "ignore",
  });
  return readFileSync(join(out, `${path.split("/").pop()}.png`));
};

/** Packs PNGs into an .ico. Every icon here is a PNG payload, which every
 * browser in use has read since Vista. */
const ico = (icons) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icons.length, 4);

  let offset = 6 + icons.length * 16;
  const directory = icons.map(({ png, size }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });

  return Buffer.concat([header, ...directory, ...icons.map((i) => i.png)]);
};

try {
  const roundedPath = join(work, "favicon.svg");
  const squarePath = join(work, "apple-touch-icon.svg");
  writeFileSync(roundedPath, svg({ rounded: true }));
  writeFileSync(squarePath, svg({ rounded: false }));

  writeFileSync(
    "public/favicon.ico",
    ico(ICO_SIZES.map((size) => ({ png: render(roundedPath, size), size })))
  );
  writeFileSync("public/apple-touch-icon.png", render(squarePath, APPLE_SIZE));

  process.stdout.write(
    "wrote public/favicon.svg, public/favicon.ico, public/apple-touch-icon.png\n"
  );
} finally {
  rmSync(work, { force: true, recursive: true });
}
