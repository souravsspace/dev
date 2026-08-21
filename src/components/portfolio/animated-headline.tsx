import { motion, useReducedMotion } from "motion/react";
import { Fragment, useMemo } from "react";

import { riseIn, STAGGER, staggerParent } from "@/lib/motion";

export interface AnimatedHeadlineProps {
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  /** Lines of text. Words animate in sequence across all of them. */
  lines: string[];
}

/**
 * Headline whose words rise into place with the blur coming off, one after
 * the next.
 *
 * The stagger runs across lines rather than restarting per line, so the
 * headline reads as one sentence arriving rather than several.
 *
 * The text stays real characters in the DOM, split only for animation, so it
 * is still selectable and still reads correctly to a screen reader.
 */
export function AnimatedHeadline({
  as: Tag = "h1",
  className,
  delay = 0,
  lines,
}: AnimatedHeadlineProps) {
  const reduced = useReducedMotion();

  // Words repeat within a headline and carry no identity, so each slot gets a
  // stable key built up front rather than an array index at render time.
  const wordLines = useMemo(
    () =>
      lines.map((line, lineIndex) => ({
        key: `${lineIndex}:${line}`,
        words: line.split(" ").map((word, wordIndex) => ({
          id: `${lineIndex}:${wordIndex}:${word}`,
          word,
        })),
      })),
    [lines]
  );

  if (reduced) {
    return (
      <Tag className={className}>
        {wordLines.map((line, index) => (
          <Fragment key={line.key}>
            {index > 0 ? <br /> : null}
            {lines[index]}
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <motion.div
      animate="visible"
      initial="hidden"
      variants={staggerParent(STAGGER.word, delay)}
    >
      <Tag className={className}>
        {wordLines.map((line, index) => (
          <Fragment key={line.key}>
            {index > 0 ? <br /> : null}
            {line.words.map((entry) => (
              <motion.span
                className="inline-block will-change-transform"
                key={entry.id}
                variants={riseIn}
              >
                {`${entry.word} `}
              </motion.span>
            ))}
          </Fragment>
        ))}
      </Tag>
    </motion.div>
  );
}
