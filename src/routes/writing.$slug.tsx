import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";

import { site } from "@/data/site";
import { getPost, type Post } from "@/data/writing";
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
        { title: `${post.title} · ${site.name}` },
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

      <header className="mt-8 max-w-[42rem]">
        <p className="flex items-center gap-3 text-meta text-muted-foreground">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <h1 className="mt-4 text-balance text-foreground text-title">
          {post.title}
        </h1>
        <p className="mt-4 text-muted-foreground text-subtitle leading-snug">
          {post.dek}
        </p>
      </header>

      <div className="mt-10 flex max-w-[68ch] flex-col gap-6">
        {post.paragraphs.map((paragraph, index) => (
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="text-[1.0625rem] text-foreground leading-[1.75]"
            initial={{ opacity: 0, y: 10 }}
            key={paragraph.slice(0, 48)}
            transition={{ delay: 0.04 * index, duration: 0.4, ease: EASE_OUT }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </article>
  );
}
