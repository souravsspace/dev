import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { posts } from "@/data/writing";
import { sectionReveal, VIEWPORT } from "@/lib/motion";

/**
 * The writing.
 *
 * Rendered as rows on hairlines rather than cards. The work section already
 * uses tiles, and one post in a card looks like a placeholder for three.
 */
export function WritingSection() {
  return (
    <section
      aria-labelledby="writing-heading"
      className="scroll-mt-32 border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      id="writing"
    >
      <SectionHeading
        heading="Notes from the work"
        id="writing-heading"
        kicker="Writing"
        lead="What I learned building and shipping these, written down while it was still fresh."
      />

      <motion.ul
        className="mt-10 border-hairline border-t"
        initial="hidden"
        variants={sectionReveal}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        {posts.map((post) => (
          <li className="border-hairline border-b" key={post.slug}>
            <Link
              className="group flex flex-col gap-2 py-6 transition-colors sm:flex-row sm:items-baseline sm:gap-8"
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
              <div className="min-w-0">
                <h3 className="text-foreground text-subtitle underline-offset-4 group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-muted-foreground leading-relaxed">
                  {post.dek}
                </p>
              </div>
              <span className="shrink-0 text-meta text-muted-foreground sm:ml-auto">
                {post.readingMinutes} min
              </span>
            </Link>
          </li>
        ))}
      </motion.ul>

      <Link
        className="mt-8 inline-block font-medium text-[0.9375rem] text-foreground underline-offset-4 hover:underline"
        to="/writing"
      >
        All writing
        <span aria-hidden="true"> →</span>
      </Link>
    </section>
  );
}
