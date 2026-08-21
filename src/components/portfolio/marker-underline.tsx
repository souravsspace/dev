import { motion, useReducedMotion } from "motion/react";

import { EASE_OUT } from "@/lib/motion";

/**
 * A hand-drawn ring around a word, drawn in after the headline lands.
 *
 * Two overlapping passes, deliberately not closed and slightly out of
 * register, so it reads as drawn rather than as a border-radius.
 */
export function MarkerUnderline({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        className="absolute -inset-x-[6%] -inset-y-[18%] -z-0 h-[136%] w-[112%] text-ember"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 220 90"
      >
        <motion.path
          animate={{ pathLength: 1 }}
          d="M203 30C186 12 140 5 104 6 62 7 22 17 12 38c-9 19 22 37 74 41 51 4 116-4 128-24 7-12-8-24-33-31"
          initial={{ pathLength: reduced ? 1 : 0 }}
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
          transition={{ delay, duration: 0.75, ease: EASE_OUT }}
        />
        <motion.path
          animate={{ pathLength: 1 }}
          d="M186 20C160 8 116 4 82 8 46 12 16 26 14 44"
          initial={{ pathLength: reduced ? 1 : 0 }}
          opacity="0.55"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
          transition={{ delay: delay + 0.18, duration: 0.6, ease: EASE_OUT }}
        />
      </svg>
    </span>
  );
}
