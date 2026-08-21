import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useMemo } from "react";

const YEARS = ["2021", "2022", "2023", "2024", "2025", "2026"];

/**
 * Two enormous, very faint year dials bleeding off either edge of the hero.
 *
 * The reference site parks a clock face out there and turns it on scroll.
 * Here the numbers are the years of work, which makes the same device carry
 * some meaning: the further you scroll, the further the record turns.
 *
 * Purely decorative, so aria-hidden, and static under reduced motion.
 */
export function DialArcs() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const left = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const right = useTransform(scrollYProgress, [0, 1], [0, -46]);

  const glyphs = useMemo(
    () =>
      YEARS.map((year, index) => ({
        angle: -70 + index * 28,
        year,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="absolute top-1/2 -left-[34vw] size-[62vw] -translate-y-1/2"
        style={reduced ? undefined : { rotate: left }}
      >
        <Dial glyphs={glyphs} />
      </motion.div>
      <motion.div
        className="absolute top-1/2 -right-[34vw] size-[62vw] -translate-y-1/2"
        style={reduced ? undefined : { rotate: right }}
      >
        <Dial glyphs={glyphs} />
      </motion.div>
    </div>
  );
}

function Dial({ glyphs }: { glyphs: { angle: number; year: string }[] }) {
  return (
    <svg className="size-full text-foreground/[0.055]" viewBox="0 0 400 400">
      <title>Years of work</title>
      <circle
        cx="200"
        cy="200"
        fill="none"
        r="164"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="200"
        cy="200"
        fill="none"
        r="140"
        stroke="currentColor"
        strokeWidth="1"
      />
      {glyphs.map((glyph) => (
        <text
          fill="currentColor"
          fontSize="38"
          fontWeight="700"
          key={glyph.year}
          textAnchor="middle"
          transform={`rotate(${glyph.angle} 200 200) translate(200 68) rotate(${-glyph.angle})`}
        >
          {glyph.year}
        </text>
      ))}
    </svg>
  );
}
