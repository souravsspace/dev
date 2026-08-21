import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { posts, readingMinutes } from "@/data/writing";
import { EASE_OUT, sectionReveal, VIEWPORT } from "@/lib/motion";

/**
 * The writing.
 *
 * There is one essay. A list row for a single item looks like a placeholder
 * for three that never arrived, so the piece is given the whole width and its
 * opening line is shown: the strongest argument for reading it is the writing
 * itself, not its title.
 *
 * The paper stack on the right leans on hover. It is the only decorative
 * object on the page and it earns its place by being the thing the section is
 * about.
 */
export function WritingSection() {
  const [featured, ...rest] = posts;

  return (
    <section
      aria-labelledby="writing-heading"
      className="scroll-mt-32 border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      id="writing"
    >
      <motion.div
        className="flex flex-wrap items-end justify-between gap-4"
        initial="hidden"
        variants={sectionReveal}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        <div>
          <p className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
            Writing
          </p>
          <h2
            className="mt-3 text-balance text-foreground text-title"
            id="writing-heading"
          >
            Notes from the work
          </h2>
        </div>
        <Link
          className="pb-2 font-medium text-[0.9375rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          to="/writing"
        >
          All writing
          <span aria-hidden="true"> →</span>
        </Link>
      </motion.div>

      <motion.div
        className="mt-8"
        initial="hidden"
        variants={sectionReveal}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        <Link
          className="group block overflow-hidden rounded-2xl bg-sunken shadow-inset transition-shadow"
          params={{ slug: featured.slug }}
          to="/writing/$slug"
        >
          <motion.div
            className="flex flex-col gap-8 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8"
            initial="rest"
            whileHover="hover"
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2.5 text-meta text-muted-foreground">
                <time dateTime={featured.date}>
                  {new Date(featured.date).toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{readingMinutes(featured)} min read</span>
              </p>

              <h3 className="mt-3 max-w-[24ch] text-balance font-bold font-display text-[clamp(1.5rem,2.6vw,2.125rem)] text-foreground leading-[1.1] tracking-[-0.03em] underline-offset-[6px] group-hover:underline">
                {featured.title}
              </h3>

              {/* The opening line, not the dek. It is the better hook and it
                  is already written. */}
              <p className="mt-5 max-w-[62ch] border-hairline border-l-0 text-[1.0625rem] text-muted-foreground leading-relaxed">
                {featured.paragraphs[0]}
              </p>

              <p className="mt-6 font-medium text-[0.9375rem] text-foreground">
                Read it
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  {" →"}
                </span>
              </p>
            </div>

            <PaperStack />
          </motion.div>
        </Link>

        {rest.length > 0 ? (
          <ul className="mt-2 border-hairline border-t">
            {rest.map((post) => (
              <li className="border-hairline border-b" key={post.slug}>
                <Link
                  className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                  params={{ slug: post.slug }}
                  to="/writing/$slug"
                >
                  <time
                    className="w-28 shrink-0 text-meta text-muted-foreground tabular-nums"
                    dateTime={post.date}
                  >
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                  <span className="min-w-0 text-foreground text-subtitle underline-offset-4 group-hover:underline">
                    {post.title}
                  </span>
                  <span className="shrink-0 text-meta text-muted-foreground sm:ml-auto">
                    {readingMinutes(post)} min
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </motion.div>
    </section>
  );
}

/** Three sheets of paper, fanning slightly when the card is hovered. */
function PaperStack() {
  // Widths precomputed so each rule has an identity to key on.
  const sheets = [
    { rotate: -7, rules: [100, 89, 78], y: 8 },
    { rotate: 3, rules: [100, 89, 78, 67], y: 4 },
    { rotate: -1, rules: [100, 89, 78, 67, 56], y: 0 },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-40 w-36 shrink-0 sm:block"
    >
      {sheets.map((sheet, index) => (
        <motion.div
          className="absolute inset-x-0 top-0 h-36 rounded-lg bg-window p-4 shadow-tile ring-[0.5px] ring-hairline"
          initial={false}
          key={sheet.rotate}
          style={{ originX: 0.5, originY: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          variants={{
            hover: {
              rotate: sheet.rotate * 1.9,
              y: sheet.y - index * 3,
            },
            rest: { rotate: sheet.rotate, y: sheet.y },
          }}
        >
          <div className="flex flex-col gap-2">
            {sheet.rules.map((width) => (
              <span
                className="block h-1.5 rounded-full bg-foreground/10"
                key={`${sheet.rotate}-${width}`}
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
