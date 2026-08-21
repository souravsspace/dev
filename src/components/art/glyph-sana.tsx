import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import { GlyphStage, PHONE_SCREEN, PhoneShell } from "./glyph-frame";
import type { GlyphProps } from "./glyph-props";

const CX = PHONE_SCREEN.x + PHONE_SCREEN.w / 2;
const CY = PHONE_SCREEN.y + 30;
const R = 19;
const CIRCUMFERENCE = 2 * Math.PI * R;

/** Protein, carbs, fat, as three weights of the same ink. */
const MACROS = [
  { fraction: 0.44, id: "protein", opacity: 0.9 },
  { fraction: 0.3, id: "carbs", opacity: 0.5 },
  { fraction: 0.16, id: "fat", opacity: 0.24 },
];

const MEALS = [
  { id: "breakfast", width: 30 },
  { id: "lunch", width: 22 },
  { id: "dinner", width: 26 },
];

/**
 * sana: three meals in, in one motion.
 *
 * The earlier version filled the ring and some bars at the same slow pace,
 * which argued against the product. The ring now closes in a single sweep and
 * the meals land almost together, because the only claim sana makes is that
 * logging is finished before you notice you started.
 */
export function GlyphSana({ active }: GlyphProps) {
  const state = active ? "active" : "rest";
  let offset = 0;

  return (
    <GlyphStage>
      <PhoneShell active={active}>
        <circle
          cx={CX}
          cy={CY}
          r={R}
          stroke="var(--graphite)"
          strokeOpacity="0.12"
          strokeWidth="6"
        />

        <g transform={`rotate(-90 ${CX} ${CY})`}>
          {MACROS.map((macro) => {
            const dash = CIRCUMFERENCE * macro.fraction;
            const rotation = offset * 360;
            offset += macro.fraction;

            return (
              <motion.circle
                animate={state}
                cx={CX}
                cy={CY}
                initial="rest"
                key={macro.id}
                opacity={macro.opacity}
                r={R}
                stroke="var(--graphite)"
                strokeDasharray={`${dash} ${CIRCUMFERENCE}`}
                strokeLinecap="round"
                strokeWidth="6"
                transform={`rotate(${rotation} ${CX} ${CY})`}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                variants={{
                  active: { pathLength: 1 },
                  rest: { pathLength: 0 },
                }}
              />
            );
          })}
        </g>

        {/* Calories left, in the middle of the ring */}
        <motion.rect
          animate={state}
          fill="var(--graphite)"
          height="5"
          initial="rest"
          rx="2.5"
          style={{ originX: `${CX}px` }}
          transition={{ ...SPRING_LAYOUT, delay: 0.1 }}
          variants={{ active: { scaleX: 1 }, rest: { scaleX: 0.4 } }}
          width="20"
          x={CX - 10}
          y={CY - 2.5}
        />

        {/* The log: a thumbnail and a line per meal */}
        {MEALS.map((meal, index) => {
          const y = PHONE_SCREEN.y + 66 + index * 18;
          return (
            <motion.g
              animate={state}
              initial="rest"
              key={meal.id}
              transition={{ ...SPRING_LAYOUT, delay: 0.06 + index * 0.04 }}
              variants={{
                active: { opacity: 1, x: 0 },
                rest: { opacity: 0.22, x: -5 },
              }}
            >
              <rect
                fill="var(--graphite)"
                height="13"
                opacity="0.28"
                rx="4"
                width="13"
                x={PHONE_SCREEN.x + 5}
                y={y}
              />
              <rect
                fill="var(--graphite)"
                height="4"
                opacity="0.45"
                rx="2"
                width={meal.width}
                x={PHONE_SCREEN.x + 23}
                y={y + 1}
              />
              <rect
                fill="var(--graphite)"
                height="3"
                opacity="0.2"
                rx="1.5"
                width={meal.width - 10}
                x={PHONE_SCREEN.x + 23}
                y={y + 8}
              />
            </motion.g>
          );
        })}
      </PhoneShell>
    </GlyphStage>
  );
}
