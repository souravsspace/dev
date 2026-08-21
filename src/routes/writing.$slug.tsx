import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";

import { site } from "@/data/site";
import { getPost, type Post, readingMinutes } from "@/data/writing";
import { EASE_OUT } from "@/lib/motion";

export const Route = createFileRoute("/writing/$slug")({
  component: PostPage,
  // Derived from params, not loaderData: head and loader infer circularly
  // when both sit in this object, and posts are a static module.
  // params is annotated rather than inferred: leaving head's argument to
  // inference makes it circular with the route being defined, and the whole
  // route collapses to `undefined` loader data.
  head: ({ params }: { params: { slug: string } }) => {
    const post = getPost(params.slug);
    if (!post) {
      return {};
    }
    return {
      links: [{ href: `${site.url}/writing/${post.slug}`, rel: "canonical" }],
      meta: [
        { title: `${post.title} · ${site.shortName}` },
        { content: post.dek, name: "description" },
        { content: post.title, property: "og:title" },
        { content: post.dek, property: "og:description" },
        { content: "article", property: "og:type" },
        { content: post.date, property: "article:published_time" },
        { content: site.name, property: "article:author" },
      ],
    };
  },
  loader: ({ params }): Post => {
    const post = getPost(params.slug);
    if (!post) {
      throw notFound();
    }
    return post;
  },
});

function PostPage() {
  const post = Route.useLoaderData();

  return (
    <article className="px-6 py-14 sm:px-10 sm:py-18 lg:px-14">
      <Link
        className="inline-flex items-center gap-1.5 text-meta text-muted-foreground transition-colors hover:text-foreground"
        to="/writing"
      >
        <span aria-hidden="true">←</span>
        All writing
      </Link>

      {/* Measure is set once on the wrapper so the header, the rule and the
          prose all share one column edge. */}
      <div className="mx-auto max-w-[38rem]">
        <header className="mt-10">
          <h1 className="text-balance font-bold font-display text-[clamp(2rem,4.4vw,3.25rem)] text-foreground leading-[1.05] tracking-[-0.035em]">
            {post.title}
          </h1>

          {/* The dek carries the argument, so it is set as a lead rather than
              as another line of metadata. */}
          <p className="mt-6 text-balance text-[1.1875rem] text-muted-foreground leading-[1.5]">
            {post.dek}
          </p>

          <div className="mt-8 flex items-center gap-3 border-hairline border-t pt-4 text-meta text-muted-foreground">
            <img
              alt=""
              className="size-6 rounded-full bg-portrait-plate object-cover object-top ring-[0.5px] ring-hairline"
              height={24}
              src="/me.svg"
              width={24}
            />
            <span className="text-foreground">{site.name}</span>
            <span aria-hidden="true">·</span>
            <time className="tabular-nums" dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{readingMinutes(post)} min</span>
          </div>
        </header>

        <div className="mt-10 flex flex-col gap-7">
          {post.paragraphs.map((paragraph, index) => (
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className={
                index === 0
                  ? "text-[1.1875rem] text-foreground leading-[1.65] first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-bold first-letter:font-display first-letter:text-[3.25rem] first-letter:leading-[0.82]"
                  : "text-[1.0625rem] text-foreground leading-[1.75]"
              }
              initial={{ opacity: 0, y: 10 }}
              key={paragraph.slice(0, 48)}
              transition={{
                delay: Math.min(0.03 * index, 0.24),
                duration: 0.4,
                ease: EASE_OUT,
              }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <footer className="mt-14 border-hairline border-t pt-6">
          <p className="text-meta text-muted-foreground">
            Written by {site.name} in {site.location}.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              className="font-medium text-[0.9375rem] text-foreground underline-offset-4 hover:underline"
              to="/writing"
            >
              More writing
              <span aria-hidden="true"> →</span>
            </Link>
            <a
              className="font-medium text-[0.9375rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              href={`mailto:${site.email}?subject=${encodeURIComponent(post.title)}`}
            >
              Reply by email
              <span aria-hidden="true"> ↗</span>
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
