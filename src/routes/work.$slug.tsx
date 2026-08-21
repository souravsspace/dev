import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Fragment } from "react";

import { Glyph } from "@/components/art/glyph";
import { Badge } from "@/components/ui/badge";
import { getProject, type Project, statusLabel } from "@/data/projects";
import { site } from "@/data/site";
import {
  EASE_OUT,
  STAGGER,
  sectionReveal,
  staggerParent,
  VIEWPORT,
} from "@/lib/motion";

export const Route = createFileRoute("/work/$slug")({
  component: ProjectStory,
  // Derived from params, not loaderData: head and loader infer circularly
  // when both sit in this object, and the project data is a static module
  // so there is nothing to wait for.
  // params is annotated rather than inferred: leaving head's argument to
  // inference makes it circular with the route being defined, and the whole
  // route collapses to `undefined` loader data.
  head: ({ params }: { params: { slug: string } }) => {
    const project = getProject(params.slug);
    if (!project) {
      return {};
    }
    return {
      links: [{ href: `${site.url}/work/${project.slug}`, rel: "canonical" }],
      meta: [
        { title: `${project.name} · ${site.shortName}` },
        { content: project.summary, name: "description" },
        {
          content: `${project.name} · ${project.role}`,
          property: "og:title",
        },
        { content: project.summary, property: "og:description" },
      ],
    };
  },
  loader: ({ params }): Project => {
    const project = getProject(params.slug);
    if (!project) {
      throw notFound();
    }
    return project;
  },
});

function ProjectStory() {
  const project = Route.useLoaderData();

  return (
    <article className="px-6 py-14 sm:px-10 sm:py-18 lg:px-14">
      <Link
        className="inline-flex items-center gap-1.5 text-meta text-muted-foreground transition-colors hover:text-foreground"
        hash="work"
        to="/"
      >
        <span aria-hidden="true">←</span>
        All work
      </Link>

      <motion.header
        animate="visible"
        className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between"
        initial="hidden"
        variants={staggerParent(STAGGER.item)}
      >
        <motion.div className="max-w-[36rem]" variants={sectionReveal}>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge dot tone={project.status}>
              {statusLabel[project.status]}
            </Badge>
            <span className="text-meta text-muted-foreground">
              {project.year}
            </span>
          </div>

          <h1 className="mt-5 text-balance text-display text-foreground">
            {project.name}
          </h1>
          <p className="mt-3 max-w-[34ch] text-[1.0625rem] text-muted-foreground leading-relaxed">
            {project.role}
          </p>
        </motion.div>

        {/* The artwork gets a real showing here, not a thumbnail. */}
        <motion.div
          className="flex w-full shrink-0 items-center justify-center rounded-2xl bg-sunken p-6 shadow-inset lg:w-72"
          variants={sectionReveal}
        >
          <div className="w-48">
            <Glyph active name={project.glyph} />
          </div>
        </motion.div>
      </motion.header>

      {/* Facts pulled out of the prose, so the page can be skimmed. */}
      <motion.dl
        animate="visible"
        className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-hairline sm:grid-cols-3"
        initial="hidden"
        variants={staggerParent(STAGGER.item)}
      >
        {project.facts.map((fact) => (
          <motion.div
            className="bg-window px-5 py-4"
            key={fact.label}
            variants={sectionReveal}
          >
            <dt className="text-micro text-muted-foreground uppercase tracking-wider">
              {fact.label}
            </dt>
            <dd className="mt-1.5 font-medium text-[0.9375rem] text-foreground">
              {fact.value}
            </dd>
          </motion.div>
        ))}
      </motion.dl>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div className="flex flex-col gap-12">
          {project.story.map((section, index) => (
            <Fragment key={section.heading}>
              <motion.section
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 12 }}
                transition={{
                  delay: 0.05 * index,
                  duration: 0.4,
                  ease: EASE_OUT,
                }}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-medium text-meta text-muted-foreground/60 tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
                    {section.heading}
                  </h2>
                </div>
                <p className="mt-4 max-w-[66ch] text-[1.125rem] text-foreground leading-[1.7]">
                  {section.body}
                </p>
              </motion.section>

              {/* Dropped after the second section, where the argument has been
                  set up and the reader is deciding whether to keep going. */}
              {index === 1 ? (
                <motion.blockquote
                  className="max-w-[46ch] border-graphite border-l-2 py-1 pl-6"
                  initial="hidden"
                  variants={sectionReveal}
                  viewport={VIEWPORT}
                  whileInView="visible"
                >
                  <p className="text-balance font-display font-semibold text-[clamp(1.375rem,2.4vw,1.875rem)] text-foreground leading-[1.25] tracking-[-0.02em]">
                    {project.pullQuote}
                  </p>
                </motion.blockquote>
              ) : null}
            </Fragment>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <dl className="overflow-hidden rounded-2xl bg-sunken shadow-inset">
            <Meta label="Role" value="Design, build, operate" />
            <Meta label="Stack" value={project.stack.join(", ")} />
          </dl>

          {project.url ? (
            <a
              className="mt-4 inline-block font-medium text-[0.9375rem] text-foreground underline-offset-4 hover:underline"
              href={project.url}
              rel="noreferrer"
              target="_blank"
            >
              Visit {project.name}
              <span aria-hidden="true"> ↗</span>
            </a>
          ) : null}
        </aside>
      </div>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-hairline border-b px-5 py-3.5 last:border-b-0">
      <dt className="text-micro text-muted-foreground uppercase tracking-wider">
        {label}
      </dt>
      <dd className="text-[0.9375rem] text-foreground">{value}</dd>
    </div>
  );
}
