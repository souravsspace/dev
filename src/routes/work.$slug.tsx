import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";

import { Glyph } from "@/components/art/glyph";
import { Badge } from "@/components/ui/badge";
import { getProject, type Project, statusLabel } from "@/data/projects";
import { site } from "@/data/site";
import { EASE_OUT, STAGGER, staggerParent } from "@/lib/motion";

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
        { title: `${project.name} · ${site.name}` },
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
        className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between"
        initial="hidden"
        variants={staggerParent(STAGGER.item)}
      >
        <div className="max-w-[38rem]">
          <Badge dot tone={project.status}>
            {project.status === "acquired"
              ? project.statusNote
              : statusLabel[project.status]}
          </Badge>
          <h1 className="mt-5 text-balance text-foreground text-title">
            {project.name}
          </h1>
          <p className="mt-2 text-muted-foreground text-subtitle">
            {project.role}
          </p>
        </div>

        <div className="relative size-24 shrink-0 rounded-tile bg-tile p-5 text-tile-ink shadow-tile sm:size-28">
          <Glyph active name={project.glyph} />
        </div>
      </motion.header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <div className="flex flex-col gap-10">
          {project.story.map((section, index) => (
            <motion.section
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 12 }}
              key={section.heading}
              transition={{
                delay: 0.06 * index,
                duration: 0.4,
                ease: EASE_OUT,
              }}
            >
              <h2 className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
                {section.heading}
              </h2>
              <p className="mt-3 max-w-[68ch] text-[1.0625rem] text-foreground leading-relaxed">
                {section.body}
              </p>
            </motion.section>
          ))}
        </div>

        <aside className="lg:sticky lg:top-40 lg:self-start">
          <dl className="overflow-hidden rounded-2xl bg-muted/50 ring-[0.5px] ring-hairline">
            <Meta label="Year" value={project.year} />
            <Meta label="Role" value="Design, build, operate" />
            <Meta label="Status" value={statusLabel[project.status]} />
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
