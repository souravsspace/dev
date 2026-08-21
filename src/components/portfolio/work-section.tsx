import { motion } from "motion/react";

import { ProjectTile } from "@/components/portfolio/project-tile";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { projects } from "@/data/projects";
import { STAGGER, staggerParent, VIEWPORT } from "@/lib/motion";

export function WorkSection() {
  return (
    <section
      aria-labelledby="work-heading"
      className="scroll-mt-32 border-hairline border-t bg-sunken px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      id="work"
    >
      <SectionHeading
        heading="Four products, shipped alone"
        id="work-heading"
        kicker="Work"
        lead="One was acquired, one is in acquisition, one is live, and one is being built. Each went from an empty repository to something people paid for."
      />

      <motion.div
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6"
        initial="hidden"
        variants={staggerParent(STAGGER.item)}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        {projects.map((project) => (
          <ProjectTile key={project.slug} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
