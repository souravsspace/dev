import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import type { GlyphProps } from "./glyph-props";

const RADIUS = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Protein, carbs, fat, as fractions of the ring. */
const MACROS = [
  { className: "text-amber", fraction: 0.42 },
  { className: "text-ember", fraction: 0.31 },
  { className: "text-live", fraction: 0.17 },
];

/**
 * Sana: a day's macros closing, fast.
 *
 * The ring fills in one motion rather than three staggered ones, because the
 * product's whole claim is that logging a meal is over before you notice.
 */
export function GlyphSana({ active }: GlyphProps) {
  const state = active ? "active" : "rest";
  let offset = 0;

  return (
    <svg
      aria-hidden="true"
      className="size-full"
      fill="none"
      viewBox="0 0 96 96"
    >
      <title>A macro ring closing around a leaf</title>

      <circle
        cx="48"
        cy="48"
        r={RADIUS}
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="9"
      />

      <g transform="rotate(-90 48 48)">
        {MACROS.map((macro) => {
          const dash = CIRCUMFERENCE * macro.fraction;
          const rotation = offset * 360;
          offset += macro.fraction;

          return (
            <motion.circle
              animate={state}
              className={macro.className}
              cx="48"
              cy="48"
              initial="rest"
              key={macro.className}
              r={RADIUS}
              stroke="currentColor"
              strokeDasharray={`${dash} ${CIRCUMFERENCE}`}
              strokeLinecap="round"
              strokeWidth="9"
              transform={`rotate(${rotation} 48 48)`}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              variants={{ active: { pathLength: 1 }, rest: { pathLength: 0 } }}
            />
          );
        })}
      </g>

      <motion.path
        animate={state}
        d="M48 58c0-8 5-14 12-15-1 8-5 14-12 15Zm0 0c0-8-5-14-12-15 1 8 5 14 12 15Z"
        fill="currentColor"
        initial="rest"
        opacity="0.45"
        style={{ originX: "48px", originY: "52px" }}
        transition={SPRING_LAYOUT}
        variants={{
          active: { rotate: 8, scale: 1.1 },
          rest: { rotate: 0, scale: 1 },
        }}
      />
    </svg>
  );
}
