import { motion } from "motion/react";
import type { ReactNode } from "react";

import { EASE_OUT } from "@/lib/motion";

/**
 * The device shells the product glyphs are drawn inside.
 *
 * Every glyph is a miniature of the thing itself: a small Mac window for the
 * two web products, a small phone for the two apps. That ties the artwork to
 * the window the whole site lives in, and it reads as "product" instantly in a
 * way an abstract icon never does.
 *
 * Graphite bodies on white paper screens. The palette is monochrome, so shape
 * and motion have to carry the meaning rather than colour.
 */

export const STAGE = { height: 176, width: 240 } as const;

/** Screen rectangles, so each glyph's content can be laid out in real coords. */
export const WINDOW_SCREEN = { h: 92, w: 168, x: 36, y: 52 } as const;
/** Content-safe area: below the island, above the home indicator. */
export const PHONE_SCREEN = { h: 116, w: 64, x: 88, y: 30 } as const;

function Shadow({ rx, cy }: { cy: number; rx: number }) {
  return (
    <ellipse
      cx={STAGE.width / 2}
      cy={cy}
      fill="var(--graphite)"
      opacity="0.13"
      rx={rx}
      ry="5"
      style={{ filter: "blur(5px)" }}
    />
  );
}

export function WindowShell({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <motion.g
      animate={{ y: active ? -4 : 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <Shadow cy={166} rx={82} />
      <rect
        fill="var(--graphite)"
        height="140"
        rx="16"
        width="196"
        x="22"
        y="14"
      />
      {/* Titlebar dots */}
      {[42, 56, 70].map((cx) => (
        <circle
          cx={cx}
          cy="33"
          fill="var(--graphite-ink)"
          key={cx}
          opacity="0.3"
          r="4"
        />
      ))}
      <rect
        fill="var(--window)"
        height={WINDOW_SCREEN.h}
        rx="9"
        width={WINDOW_SCREEN.w}
        x={WINDOW_SCREEN.x}
        y={WINDOW_SCREEN.y}
      />
      {children}
    </motion.g>
  );
}

export function PhoneShell({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <motion.g
      animate={{ y: active ? -4 : 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <Shadow cy={172} rx={44} />

      {/* Side buttons, drawn first so the body sits over their inner edge */}
      <rect
        fill="var(--graphite)"
        height="11"
        rx="1.5"
        width="2.5"
        x="80"
        y="42"
      />
      <rect
        fill="var(--graphite)"
        height="18"
        rx="1.5"
        width="2.5"
        x="80"
        y="58"
      />
      <rect
        fill="var(--graphite)"
        height="18"
        rx="1.5"
        width="2.5"
        x="80"
        y="80"
      />
      <rect
        fill="var(--graphite)"
        height="26"
        rx="1.5"
        width="2.5"
        x="157.5"
        y="60"
      />

      {/* Body */}
      <rect
        fill="var(--graphite)"
        height="160"
        rx="23"
        width="76"
        x="82"
        y="6"
      />

      {/* Screen, inset by the bezel */}
      <rect
        fill="var(--window)"
        height="152"
        rx="19"
        width="68"
        x="86"
        y="10"
      />

      {/* Dynamic Island, inside the screen where it actually lives */}
      <rect
        fill="var(--graphite)"
        height="7"
        rx="3.5"
        width="22"
        x="109"
        y="16"
      />

      {children}

      {/* Home indicator */}
      <rect
        fill="var(--graphite)"
        height="3"
        opacity="0.35"
        rx="1.5"
        width="28"
        x="106"
        y="152"
      />
    </motion.g>
  );
}

/** Wraps a glyph's SVG so every one shares the same stage and sizing. */
export function GlyphStage({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="size-full"
      fill="none"
      viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
    >
      {children}
    </svg>
  );
}
