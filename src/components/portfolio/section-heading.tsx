import { motion } from "motion/react";

import { sectionReveal, VIEWPORT } from "@/lib/motion";

/**
 * The small kicker plus large heading that opens every section.
 *
 * Kept as one component so the vertical rhythm between kicker, heading and
 * lead cannot drift from section to section.
 */
export function SectionHeading({
  heading,
  id,
  kicker,
  lead,
}: {
  heading: string;
  id?: string;
  kicker: string;
  lead?: string;
}) {
  return (
    <motion.div
      className="max-w-[52ch]"
      initial="hidden"
      variants={sectionReveal}
      viewport={VIEWPORT}
      whileInView="visible"
    >
      <p className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
        {kicker}
      </p>
      <h2 className="mt-3 text-balance text-foreground text-title" id={id}>
        {heading}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-[58ch] text-muted-foreground leading-relaxed">
          {lead}
        </p>
      ) : null}
    </motion.div>
  );
}
