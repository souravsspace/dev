import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import type { GlyphProps } from "./glyph-props";

/**
 * heybarakah.app: five prayers, kept.
 *
 * The arc is the day. The five marks fill in sequence because the product is
 * about consistency across the day, not a single moment.
 */
export function GlyphBarakah({ active }: GlyphProps) {
  const state = active ? "active" : "rest";

  return (
    <svg
      aria-hidden="true"
      className="size-full"
      fill="none"
      viewBox="0 0 96 96"
    >
      <title>A crescent over the arc of a day's prayers</title>

      {/* The day's arc */}
      <path
        d="M12 66a36 36 0 0 1 72 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.16"
        strokeWidth="3"
      />
      <motion.path
        animate={state}
        className="text-amber"
        d="M12 66a36 36 0 0 1 72 0"
        initial="rest"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
        transition={{ duration: 0.7, ease: EASE_OUT }}
        variants={{ active: { pathLength: 1 }, rest: { pathLength: 0.15 } }}
      />

      {/* Crescent: a filled disc with a second disc punched out of it */}
      <mask id="barakah-crescent">
        <rect fill="black" height="96" width="96" x="0" y="0" />
        <circle cx="48" cy="38" fill="white" r="15" />
        <circle cx="55" cy="33" fill="black" r="13" />
      </mask>
      <motion.circle
        animate={state}
        cx="48"
        cy="38"
        fill="currentColor"
        initial="rest"
        mask="url(#barakah-crescent)"
        opacity="0.5"
        r="15"
        transition={SPRING_LAYOUT}
        variants={{
          active: { rotate: -12, scale: 1.08 },
          rest: { rotate: 0, scale: 1 },
        }}
      />

      {/* Five prayers */}
      {[0, 1, 2, 3, 4].map((index) => {
        const angle = Math.PI - (index / 4) * Math.PI;
        return (
          <motion.circle
            animate={state}
            className="text-amber"
            cx={48 + Math.cos(angle) * 36}
            cy={66 - Math.sin(angle) * 36}
            fill="currentColor"
            initial="rest"
            key={index}
            r="3.5"
            transition={{ delay: index * 0.07, duration: 0.3, ease: EASE_OUT }}
            variants={{
              active: { opacity: 1, scale: 1 },
              rest: { opacity: 0.25, scale: 0.7 },
            }}
          />
        );
      })}
    </svg>
  );
}
