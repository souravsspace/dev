import { motion } from "motion/react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { stack } from "@/data/site";
import { sectionReveal, VIEWPORT } from "@/lib/motion";

/**
 * Who, and what with.
 *
 * The stack is a spec sheet on hairlines, in the shape of the About This Mac
 * panel, rather than the usual grid of skill cards. It is denser, it scans
 * faster, and it does not repeat the card pattern the work section already
 * owns.
 */
export function AboutPanel() {
  return (
    <section className="border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <SectionHeading
        heading="Full-stack product engineer"
        kicker="Who"
        lead="I work alone, from the first sketch to the thing people pay for. That means the interface, the backend, the infrastructure it runs on, and the decisions in between. Four products so far. One of them was acquired, two are live, and one is being built now."
      />

      <motion.dl
        className="mt-10 overflow-hidden rounded-2xl bg-muted/50 ring-[0.5px] ring-hairline"
        initial="hidden"
        variants={sectionReveal}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        {stack.map((group, index) => (
          <div
            className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-8 sm:px-6 ${
              index > 0 ? "border-hairline border-t" : ""
            }`}
            key={group.label}
          >
            <dt className="w-32 shrink-0 font-medium text-meta text-muted-foreground">
              {group.label}
            </dt>
            <dd className="text-[0.9375rem] text-foreground">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
