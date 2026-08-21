import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import type { GlyphProps } from "./glyph-props";

/**
 * unsent.dev: a message leaving the envelope and being confirmed.
 *
 * The whole product is "send it, then tell me what happened to it", so the
 * motion is send then acknowledge: the flap lifts, the message flies, the
 * receipt ticks.
 */
export function GlyphUnsent({ active }: GlyphProps) {
  const state = active ? "active" : "rest";

  return (
    <svg
      aria-hidden="true"
      className="size-full"
      fill="none"
      viewBox="0 0 96 96"
    >
      <title>An envelope releasing a message</title>

      {/* Envelope body */}
      <rect
        fill="currentColor"
        height="42"
        opacity="0.14"
        rx="8"
        width="56"
        x="10"
        y="30"
      />

      {/* Flap, hinged at the top edge */}
      <motion.path
        animate={state}
        d="M10 38 38 55 66 38"
        initial="rest"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.45"
        strokeWidth="3"
        style={{ originX: "38px", originY: "38px" }}
        transition={SPRING_LAYOUT}
        variants={{ active: { scaleY: -0.55 }, rest: { scaleY: 1 } }}
      />

      {/* The message itself */}
      <motion.path
        animate={state}
        className="text-amber"
        d="M60 34 84 46 60 58 64 46Z"
        fill="currentColor"
        initial="rest"
        transition={SPRING_LAYOUT}
        variants={{
          active: { opacity: 1, x: 6, y: -6 },
          rest: { opacity: 0.85, x: 0, y: 0 },
        }}
      />

      {/* Trail, staggered so it reads as travel rather than decoration */}
      {[0, 1, 2].map((index) => (
        <motion.circle
          animate={state}
          className="text-amber"
          cx={50 - index * 9}
          cy={40 + index * 2}
          fill="currentColor"
          initial="rest"
          key={index}
          r="2"
          transition={{
            delay: index * 0.06,
            duration: 0.32,
            ease: EASE_OUT,
          }}
          variants={{
            active: { opacity: 0.55 - index * 0.15, x: 8 },
            rest: { opacity: 0, x: 0 },
          }}
        />
      ))}

      {/* Delivery receipt */}
      <motion.path
        animate={state}
        className="text-amber"
        d="M22 62 30 70 46 54"
        initial="rest"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        transition={{ delay: 0.14, duration: 0.4, ease: EASE_OUT }}
        variants={{
          active: { opacity: 1, pathLength: 1 },
          rest: { opacity: 0.35, pathLength: 0 },
        }}
      />
    </svg>
  );
}
