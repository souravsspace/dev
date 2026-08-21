import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import type { GlyphProps } from "./glyph-props";

const BARS = [
  { height: 20, x: 20 },
  { height: 34, x: 34 },
  { height: 26, x: 48 },
  { height: 44, x: 62 },
];

/**
 * trysonex.com: the numbers you need, and an eye that closes.
 *
 * The bars grow because the analytics still work. The eye shuts at the same
 * time because the constraint came first: you get the trend, nobody gets
 * followed.
 */
export function GlyphSonex({ active }: GlyphProps) {
  const state = active ? "active" : "rest";

  return (
    <svg
      aria-hidden="true"
      className="size-full"
      fill="none"
      viewBox="0 0 96 96"
    >
      <title>A rising chart beside a closing eye</title>

      <line
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.2"
        strokeWidth="3"
        x1="16"
        x2="80"
        y1="74"
        y2="74"
      />

      {BARS.map((bar, index) => (
        <motion.rect
          animate={state}
          className={index === BARS.length - 1 ? "text-amber" : undefined}
          fill="currentColor"
          height={bar.height}
          initial="rest"
          key={bar.x}
          opacity={index === BARS.length - 1 ? 1 : 0.32}
          rx="4"
          style={{ originX: `${bar.x + 7}px`, originY: "74px" }}
          transition={{ ...SPRING_LAYOUT, delay: index * 0.05 }}
          variants={{ active: { scaleY: 1 }, rest: { scaleY: 0.42 } }}
          width="14"
          x={bar.x}
          y={74 - bar.height}
        />
      ))}

      {/* The eye. Open at rest, shut when the tile is engaged. */}
      <motion.path
        animate={state}
        d="M60 26c7 0 13 4 16 8-3 4-9 8-16 8s-13-4-16-8c3-4 9-8 16-8Z"
        initial="rest"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.5"
        strokeWidth="3"
        transition={{ duration: 0.28, ease: EASE_OUT }}
        variants={{ active: { opacity: 0 }, rest: { opacity: 1 } }}
      />
      <motion.circle
        animate={state}
        cx="60"
        cy="34"
        fill="currentColor"
        initial="rest"
        opacity="0.5"
        r="4"
        transition={{ duration: 0.28, ease: EASE_OUT }}
        variants={{ active: { opacity: 0 }, rest: { opacity: 0.5 } }}
      />
      <motion.path
        animate={state}
        className="text-amber"
        d="M44 34c3 4 9 8 16 8s13-4 16-8"
        initial="rest"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
        transition={{ duration: 0.32, ease: EASE_OUT }}
        variants={{ active: { opacity: 1 }, rest: { opacity: 0 } }}
      />
    </svg>
  );
}
