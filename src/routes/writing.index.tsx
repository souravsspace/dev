import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { site } from "@/data/site";
import { posts, readingMinutes } from "@/data/writing";
import { EASE_OUT } from "@/lib/motion";

export const Route = createFileRoute("/writing/")({
  component: WritingIndex,
  head: () => ({
    links: [{ href: `${site.url}/writing`, rel: "canonical" }],
    meta: [
      { title: `Writing · ${site.shortName}` },
      {
        content: "Notes from building and shipping four products alone.",
        name: "description",
      },
    ],
  }),
});

function WritingIndex() {
  return (
    <div className="px-6 py-14 sm:px-10 sm:py-18 lg:px-14">
      <Link
        className="inline-flex items-center gap-1.5 text-meta text-muted-foreground transition-colors hover:text-foreground"
        to="/"
      >
        <span aria-hidden="true">←</span>
        Home
      </Link>

      <header className="mt-10 max-w-[36rem]">
        <p className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
          Writing
        </p>
        <h1 className="mt-3 text-balance font-bold font-display text-[clamp(2rem,4.4vw,3.25rem)] text-foreground leading-[1.05] tracking-[-0.035em]">
          Notes from the work
        </h1>
        <p className="mt-5 text-[1.1875rem] text-muted-foreground leading-[1.5]">
          What I learned building and shipping four products alone, written down
          while it was still fresh.
        </p>
      </header>

      <ul className="mt-14 border-hairline border-t">
        {posts.map((post, index) => (
          <motion.li
            animate={{ opacity: 1, y: 0 }}
            className="border-hairline border-b"
            initial={{ opacity: 0, y: 10 }}
            key={post.slug}
            transition={{ delay: 0.05 * index, duration: 0.4, ease: EASE_OUT }}
          >
            <Link
              className="group grid gap-x-8 gap-y-3 py-8 sm:grid-cols-[7rem_minmax(0,1fr)_4rem]"
              params={{ slug: post.slug }}
              to="/writing/$slug"
            >
              {/* Index and date sit in their own column so the titles form a
                  single left edge down the page. */}
              <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                <span
                  aria-hidden="true"
                  className="font-medium text-meta text-muted-foreground/50 tabular-nums"
                >
                  {String(posts.length - index).padStart(2, "0")}
                </span>
                <time
                  className="text-meta text-muted-foreground tabular-nums"
                  dateTime={post.date}
                >
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>

              <div className="min-w-0">
                <h2 className="text-balance font-bold font-display text-[clamp(1.25rem,2.2vw,1.75rem)] text-foreground leading-[1.15] tracking-[-0.025em] underline-offset-[6px] group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-[58ch] text-[1.0625rem] text-muted-foreground leading-relaxed">
                  {post.dek}
                </p>
              </div>

              <span className="text-meta text-muted-foreground tabular-nums sm:text-right">
                {readingMinutes(post)} min
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
