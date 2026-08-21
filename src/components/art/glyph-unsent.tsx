import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import { GlyphStage } from "./glyph-frame";
import type { GlyphProps } from "./glyph-props";

const RECEIPT_LINES = [
  { width: 56, y: 46 },
  { width: 44, y: 56 },
  { width: 50, y: 66 },
];

/**
 * unsent.dev: an envelope, and the receipt that comes back with it.
 *
 * The other web product uses the little Mac window, so this one is a physical
 * object instead: mail plus proof. The receipt slides up out of the envelope
 * and the delivery stamp lands on it, which is the entire product in one
 * gesture. Nothing here is a device, because unsent is infrastructure rather
 * than an interface.
 */
export function GlyphUnsent({ active }: GlyphProps) {
  return (
    <GlyphStage>
      <ellipse
        cx="120"
        cy="166"
        fill="var(--graphite)"
        opacity="0.13"
        rx="76"
        ry="5"
        style={{ filter: "blur(5px)" }}
      />

      {/* The receipt, tucked in at rest and drawn out when engaged */}
      <motion.g
        animate={active ? { y: -12 } : { y: 16 }}
        transition={SPRING_LAYOUT}
      >
        <rect
          fill="var(--window)"
          height="86"
          rx="6"
          stroke="var(--hairline)"
          strokeWidth="1"
          width="92"
          x="74"
          y="26"
        />
        {RECEIPT_LINES.map((line) => (
          <rect
            fill="var(--graphite)"
            height="4"
            key={line.y}
            opacity="0.18"
            rx="2"
            width={line.width}
            x="86"
            y={line.y}
          />
        ))}
        {/* Delivered stamp */}
        <motion.g
          animate={
            active
              ? { opacity: 1, rotate: -8, scale: 1 }
              : { opacity: 0, rotate: 12, scale: 0.5 }
          }
          style={{ originX: "120px", originY: "84px" }}
          transition={{ ...SPRING_LAYOUT, delay: 0.12 }}
        >
          <circle cx="120" cy="84" fill="var(--live)" r="15" />
          <path
            d="M113 84.5 117.5 89 127 79"
            stroke="var(--window)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </motion.g>
      </motion.g>

      {/* The envelope itself */}
      <motion.g
        animate={active ? { y: 2 } : { y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <rect
          fill="var(--graphite)"
          height="86"
          rx="12"
          width="152"
          x="44"
          y="74"
        />
        {/* Flap, folded down over the front */}
        <path
          d="M44 84 120 134 196 84"
          stroke="var(--window)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
          strokeWidth="3"
        />
        <path
          d="M44 152 92 116M196 152 148 116"
          stroke="var(--window)"
          strokeLinecap="round"
          strokeOpacity="0.18"
          strokeWidth="2.5"
        />
      </motion.g>

      {/* Motion marks, so the send reads as a send */}
      {[0, 1].map((index) => (
        <motion.rect
          animate={
            active
              ? { opacity: 0.28 - index * 0.1, x: -10 }
              : { opacity: 0, x: 0 }
          }
          fill="var(--graphite)"
          height="3"
          key={index}
          rx="1.5"
          transition={{ delay: index * 0.05, duration: 0.3, ease: EASE_OUT }}
          width={20 - index * 7}
          x="14"
          y={100 + index * 12}
        />
      ))}
    </GlyphStage>
  );
}
