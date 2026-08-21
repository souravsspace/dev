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

/**
 * One product, on paper.
 *
 * The tiles used to be graphite slabs. With the site light-only that read as
 * four black holes punched through the page, so the ink moved inward: the tile
 * is paper, and the graphite is now the little device in the artwork. That
 * also lets the glyph be the darkest thing in the section, which is where the
 * eye should land.
 *
 * Spans vary on purpose. A uniform icon-heading-paragraph grid is the exact
 * template look this site is avoiding.
 */
export function ProjectTile({ project }: { project: Project }) {
  const [active, setActive] = useState(false);

  const engage = useCallback(() => setActive(true), []);
  const disengage = useCallback(() => setActive(false), []);
  const isWide = project.span !== "half";

  return (
    <motion.article
      className={cn("group relative", spanClass[project.span])}
      initial="hidden"
      variants={sectionReveal}
      viewport={VIEWPORT}
      whileInView="visible"
    >
      <motion.div
        animate={{ y: active ? -3 : 0 }}
        className={cn(
          "flex h-full flex-col gap-6 overflow-hidden rounded-tile bg-window p-6 ring-[0.5px] ring-hairline sm:p-7",
          active ? "shadow-tile-raised" : "shadow-tile"
        )}
        onBlur={disengage}
        onFocus={engage}
        onPointerEnter={engage}
        onPointerLeave={disengage}
        transition={{ duration: 0.3, ease: EASE_OUT }}
      >
        <div
          className={cn(
            "flex gap-7",
            isWide
              ? "flex-col-reverse sm:flex-row sm:items-center sm:justify-between"
              : "flex-col-reverse"
          )}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <Badge dot tone={project.status}>
                {statusLabel[project.status]}
              </Badge>
              {project.status === "acquired" ? (
                <span className="text-meta text-muted-foreground">
                  February 2026
                </span>
              ) : null}
            </div>

            <h3 className="mt-4 text-foreground text-subtitle">
              {project.name}
            </h3>
            <p className="mt-1 text-meta text-muted-foreground">
              {project.role}
            </p>
            <p
              className={cn(
                "mt-4 text-[0.9375rem] text-muted-foreground leading-relaxed",
                isWide ? "max-w-[54ch]" : ""
              )}
            >
              {project.summary}
            </p>
          </div>

          {/* The artwork sits in a recessed well, like a product shot on a
              tray rather than an icon dropped onto the card. */}
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-2xl bg-sunken shadow-inset",
              isWide ? "w-full p-4 sm:w-56 sm:p-5" : "w-full p-4"
            )}
          >
            <div className={cn(isWide ? "w-40" : "w-36")}>
              <Glyph active={active} name={project.glyph} />
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-hairline border-t pt-4">
          <Link
            className="rounded-sm font-medium text-[0.9375rem] text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
            params={{ slug: project.slug }}
            to="/work/$slug"
          >
            Read the story
            <span aria-hidden="true"> →</span>
          </Link>

          {project.url ? (
            <a
              className="rounded-sm font-medium text-[0.9375rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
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
