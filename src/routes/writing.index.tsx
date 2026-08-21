import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { site } from "@/data/site";
import { posts } from "@/data/writing";
import { EASE_OUT } from "@/lib/motion";

export const Route = createFileRoute("/writing/")({
  component: WritingIndex,
  head: () => ({
    links: [{ href: `${site.url}/writing`, rel: "canonical" }],
    meta: [
      { title: `Writing · ${site.name}` },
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

      <h1 className="mt-8 text-balance text-foreground text-title">
        Notes from the work
      </h1>
      <p className="mt-4 max-w-[58ch] text-muted-foreground leading-relaxed">
        What I learned building and shipping these, written down while it was
        still fresh.
      </p>

      <ul className="mt-10 border-hairline border-t">
        {posts.map((post, index) => (
          <motion.li
            animate={{ opacity: 1, y: 0 }}
            className="border-hairline border-b"
            initial={{ opacity: 0, y: 10 }}
            key={post.slug}
            transition={{ delay: 0.05 * index, duration: 0.4, ease: EASE_OUT }}
          >
            <Link
              className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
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
                <h2 className="text-foreground text-subtitle underline-offset-4 group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[62ch] text-muted-foreground leading-relaxed">
                  {post.dek}
                </p>
              </div>
              <span className="shrink-0 text-meta text-muted-foreground sm:ml-auto">
                {post.readingMinutes} min
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
