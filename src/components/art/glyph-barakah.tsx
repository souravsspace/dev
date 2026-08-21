import { motion } from "motion/react";

import { EASE_OUT, SPRING_LAYOUT } from "@/lib/motion";
import { GlyphStage, PHONE_SCREEN, PhoneShell } from "./glyph-frame";
import type { GlyphProps } from "./glyph-props";

const CX = PHONE_SCREEN.x + PHONE_SCREEN.w / 2;
const RING_CY = PHONE_SCREEN.y + 40;
const RING_R = 24;
const CIRCUMFERENCE = 2 * Math.PI * RING_R;

const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

/**
 * heybarakah.app: the day as a ring, with the five prayers on it.
 *
 * The earlier version was a crescent over a flat arc, which read as decoration.
 * A closed ring says "a day" far more directly, the five markers sit on it in
 * the order they arrive, and the list underneath fills in step so the object
 * shows a rhythm being kept rather than a count being taken.
 */
export function GlyphBarakah({ active }: GlyphProps) {
  const state = active ? "active" : "rest";

  return (
    <GlyphStage>
      <PhoneShell active={active}>
        <g transform={`rotate(-90 ${CX} ${RING_CY})`}>
          <circle
            cx={CX}
            cy={RING_CY}
            r={RING_R}
            stroke="var(--graphite)"
            strokeOpacity="0.12"
            strokeWidth="5"
          />
          <motion.circle
            animate={state}
            cx={CX}
            cy={RING_CY}
            initial="rest"
            r={RING_R}
            stroke="var(--graphite)"
            strokeDasharray={CIRCUMFERENCE}
            strokeLinecap="round"
            strokeOpacity="0.8"
            strokeWidth="5"
            transition={{ duration: 0.7, ease: EASE_OUT }}
            variants={{ active: { pathLength: 0.82 }, rest: { pathLength: 0 } }}
          />
        </g>

        {/* Crescent at the centre of the day */}
        <mask id="barakah-moon">
          <rect fill="black" height="176" width="240" x="0" y="0" />
          <circle cx={CX} cy={RING_CY} fill="white" r="11" />
          <circle cx={CX + 5} cy={RING_CY - 4} fill="black" r="9.5" />
        </mask>
        <motion.circle
          animate={state}
          cx={CX}
          cy={RING_CY}
          fill="var(--graphite)"
          initial="rest"
          mask="url(#barakah-moon)"
          opacity="0.85"
          r="11"
          style={{ originX: `${CX}px`, originY: `${RING_CY}px` }}
          transition={SPRING_LAYOUT}
          variants={{
            active: { rotate: -18, scale: 1.08 },
            rest: { rotate: 0, scale: 1 },
          }}
        />

        {/* The five, in the order they come */}
        {PRAYERS.map((prayer, index) => {
          const y = PHONE_SCREEN.y + 78 + index * 12;
          return (
            <motion.g animate={state} initial="rest" key={prayer}>
              <motion.circle
                cx={PHONE_SCREEN.x + 8}
                cy={y}
                r="3"
                transition={{
                  delay: index * 0.07,
                  duration: 0.24,
                  ease: EASE_OUT,
                }}
                variants={{
                  active: { fill: "var(--graphite)", opacity: 0.9 },
                  rest: { fill: "var(--graphite)", opacity: 0.16 },
                }}
              />
              <motion.rect
                fill="var(--graphite)"
                height="4"
                rx="2"
                transition={{
                  delay: index * 0.07,
                  duration: 0.24,
                  ease: EASE_OUT,
                }}
                variants={{
                  active: { opacity: 0.45 },
                  rest: { opacity: 0.14 },
                }}
                width={34 - (index % 3) * 6}
                x={PHONE_SCREEN.x + 16}
                y={y - 2}
              />
            </motion.g>
          );
        })}
      </PhoneShell>
    </GlyphStage>
  );
}
