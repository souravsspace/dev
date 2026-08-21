import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import { GlyphStage, WINDOW_SCREEN, WindowShell } from "./glyph-frame";
import type { GlyphProps } from "./glyph-props";

const BASELINE = WINDOW_SCREEN.y + WINDOW_SCREEN.h - 16;
const BARS = [0.42, 0.66, 0.5, 0.82, 0.62];

/**
 * trysonex.com: the chart fills while the eye shuts.
 *
 * Both motions run on the same beat because that pairing is the product. The
 * numbers arrive; nobody gets followed to produce them.
 */
export function GlyphSonex({ active }: GlyphProps) {
  const state = active ? "active" : "rest";
  const maxHeight = 46;

  return (
    <GlyphStage>
      <WindowShell active={active}>
        {/* Baseline */}
        <rect
          fill="var(--graphite)"
          height="1.5"
          opacity="0.15"
          rx="0.75"
          width={WINDOW_SCREEN.w - 28}
          x={WINDOW_SCREEN.x + 14}
          y={BASELINE}
        />

        {BARS.map((ratio, index) => {
          const height = maxHeight * ratio;
          const x = WINDOW_SCREEN.x + 18 + index * 27;
          return (
            <motion.rect
              animate={state}
              fill="var(--graphite)"
              height={height}
              initial="rest"
              key={x}
              opacity={index === 3 ? 0.9 : 0.3}
              rx="4"
              style={{ originX: `${x + 9}px`, originY: `${BASELINE}px` }}
              transition={{ ...SPRING_LAYOUT, delay: index * 0.045 }}
              variants={{ active: { scaleY: 1 }, rest: { scaleY: 0.3 } }}
              width="18"
              x={x}
              y={BASELINE - height}
            />
          );
        })}

        {/* Open eye at rest, closed once engaged */}
        <g
          transform={`translate(${WINDOW_SCREEN.x + WINDOW_SCREEN.w - 40} ${WINDOW_SCREEN.y + 22})`}
        >
          <motion.g
            animate={state}
            initial="rest"
            transition={{ duration: 0.24, ease: EASE_OUT }}
            variants={{ active: { opacity: 0 }, rest: { opacity: 1 } }}
          >
            <path
              d="M-14 0c4-6 10-9 14-9s10 3 14 9c-4 6-10 9-14 9S-10 6-14 0Z"
              stroke="var(--graphite)"
              strokeOpacity="0.4"
              strokeWidth="2.5"
            />
            <circle
              cx="0"
              cy="0"
              fill="var(--graphite)"
              opacity="0.4"
              r="3.5"
            />
          </motion.g>
          <motion.path
            animate={state}
            d="M-14 0c4 6 10 9 14 9s10-3 14-9"
            initial="rest"
            stroke="var(--graphite)"
            strokeLinecap="round"
            strokeWidth="2.5"
            transition={{ duration: 0.3, ease: EASE_OUT }}
            variants={{ active: { opacity: 0.85 }, rest: { opacity: 0 } }}
          />
        </g>
      </WindowShell>
    </GlyphStage>
  );
}
