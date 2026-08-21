import type { Transition, Variants } from "motion/react";

/**
 * One rhythm for the whole site. Every surface pulls its easing, springs and
 * stagger from here so nothing drifts out of step. See DESIGN.md > Motion.
 */

/** Lifted from the reference site. Matches --ease-out in styles.css. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const DURATION = {
  /** Hover, focus and press states. */
  control: 0.18,
  /** Scroll and presence reveals. */
  reveal: 0.32,
  /** The hero headline sequence. */
  sequence: 0.6,
} as const;

/** Exits run at ~65% of their entry so dismissal feels responsive. */
export const EXIT_RATIO = 0.65;

/** Layout and presence changes: soft, settles without overshoot. */
export const SPRING_LAYOUT: Transition = {
  damping: 30,
  mass: 1,
  stiffness: 260,
  type: "spring",
};

/** Controls: tighter, so a click feels immediate. */
export const SPRING_CONTROL: Transition = {
  damping: 32,
  mass: 0.8,
  stiffness: 420,
  type: "spring",
};

export const EASE_REVEAL: Transition = {
  duration: DURATION.reveal,
  ease: EASE_OUT,
};

export const STAGGER = {
  /** Between tiles and list rows. */
  item: 0.06,
  /** Between headline words. */
  word: 0.04,
} as const;

/**
 * Rises into place from below with the blur coming off. Used for headline
 * words and section reveals.
 */
export const riseIn: Variants = {
  hidden: { filter: "blur(6px)", opacity: 0, y: "0.35em" },
  visible: {
    filter: "blur(0px)",
    opacity: 1,
    transition: { duration: DURATION.sequence, ease: EASE_OUT },
    y: 0,
  },
};

/** Container for staggered children. Pass `custom` to delay the whole group. */
export function staggerParent(stagger: number, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  };
}

/** Section content entering as it scrolls into view. */
export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, transition: EASE_REVEAL, y: 0 },
};

/** Shared viewport config so every section triggers at the same point. */
export const VIEWPORT = { amount: 0.25, once: true } as const;
