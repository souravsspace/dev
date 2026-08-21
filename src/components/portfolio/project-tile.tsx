import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useCallback, useState } from "react";

import { Glyph } from "@/components/art/glyph";
import { Badge } from "@/components/ui/badge";
import { type Project, statusLabel } from "@/data/projects";
import { EASE_OUT, sectionReveal, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const spanClass: Record<Project["span"], string> = {
  full: "sm:col-span-2 lg:col-span-6",
  half: "sm:col-span-1 lg:col-span-3",
  wide: "sm:col-span-2 lg:col-span-6",
};

const glyphSize: Record<Project["span"], string> = {
  full: "size-20 sm:size-24",
  half: "size-16 sm:size-20",
  wide: "size-20 sm:size-24",
};

/**
 * One product, on a graphite tile.
 *
 * Sizes vary by design: a uniform icon-heading-paragraph grid is the exact
 * template look this site is trying not to be. The glyph animates from the
 * tile's hover and focus state, so keyboard users get the same signal a
 * pointer does.
 */
export function ProjectTile({ project }: { project: Project }) {
  const [active, setActive] = useState(false);

  const engage = useCallback(() => setActive(true), []);
  const disengage = useCallback(() => setActive(false), []);
  const isWideLayout = project.span !== "half";

  return (
    <motion.article
      className={cn("group relative", spanClass[project.span])}
      initial="hidden"
      variants={sectionReveal}
      viewport={VIEWPORT}
      whileInView="visible"
    >
      <motion.div
        animate={{ y: active ? -4 : 0 }}
        className="flex h-full flex-col gap-6 overflow-hidden rounded-tile bg-tile p-6 text-tile-ink shadow-tile sm:p-7"
        onBlur={disengage}
        onFocus={engage}
        onPointerEnter={engage}
        onPointerLeave={disengage}
        transition={{ duration: 0.28, ease: EASE_OUT }}
      >
        <div
          className={cn(
            "flex gap-6",
            isWideLayout
              ? "flex-col-reverse sm:flex-row sm:items-start sm:justify-between"
              : "flex-col-reverse"
          )}
        >
          <div className="min-w-0">
            <Badge dot tone={project.status} variant="onTile">
              {project.status === "acquired"
                ? project.statusNote
                : statusLabel[project.status]}
            </Badge>

            <h3 className="mt-4 text-subtitle text-tile-ink">{project.name}</h3>
            <p className="mt-1 text-meta text-tile-ink/55">{project.role}</p>
            <p
              className={cn(
                "mt-4 text-[0.9375rem] text-tile-ink/70 leading-relaxed",
                isWideLayout ? "max-w-[58ch]" : ""
              )}
            >
              {project.summary}
            </p>
          </div>

          <div
            className={cn(
              "relative shrink-0 text-tile-ink",
              glyphSize[project.span]
            )}
          >
            {/* A soft bloom behind the glyph, so the tile has a light source
                rather than a flat icon dropped onto it. */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-amber/12 blur-2xl transition-opacity duration-300 group-hover:bg-amber/20"
            />
            <div className="relative size-full">
              <Glyph active={active} name={project.glyph} />
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
          <Link
            className="rounded-sm font-medium text-[0.9375rem] text-tile-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
            params={{ slug: project.slug }}
            to="/work/$slug"
          >
            Read the story
            <span aria-hidden="true"> →</span>
          </Link>

          {project.url ? (
            <a
              className="rounded-sm font-medium text-[0.9375rem] text-tile-ink/60 underline-offset-4 transition-colors hover:text-tile-ink hover:underline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
              href={project.url}
              rel="noreferrer"
              target="_blank"
            >
              Visit {project.name}
              <span aria-hidden="true"> ↗</span>
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.article>
  );
}
