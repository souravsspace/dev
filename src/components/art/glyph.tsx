import type { GlyphName } from "@/data/projects";
import { GlyphBarakah } from "./glyph-barakah";
import type { GlyphProps } from "./glyph-props";
import { GlyphSana } from "./glyph-sana";
import { GlyphSonex } from "./glyph-sonex";
import { GlyphUnsent } from "./glyph-unsent";

const GLYPHS: Record<GlyphName, (props: GlyphProps) => React.ReactElement> = {
  barakah: GlyphBarakah,
  sana: GlyphSana,
  sonex: GlyphSonex,
  unsent: GlyphUnsent,
};

/** Resolves a project's glyph name to its component. */
export function Glyph({ active, name }: GlyphProps & { name: GlyphName }) {
  const Component = GLYPHS[name];
  return <Component active={active} />;
}
