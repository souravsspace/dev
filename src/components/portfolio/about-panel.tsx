import { motion } from "motion/react";

import { stack } from "@/data/site";
import { STAGGER, sectionReveal, staggerParent, VIEWPORT } from "@/lib/motion";

/**
 * Who, and what with.
 *
 * Two columns rather than a heading stacked over a table: the narrative holds
 * the left, the spec sheet holds the right, and the eye can take either first.
 *
 * The spec sheet is a recessed panel with right-aligned labels and the values
 * broken into individual chips. Comma-joined strings read as one long run of
 * text and nobody parses them; chips are countable at a glance, which is the
 * only thing that list is for.
 */
export function AboutPanel() {
  return (
    <section
      aria-labelledby="who-heading"
      className="border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <motion.div
          className="lg:sticky lg:top-40 lg:self-start"
          initial="hidden"
          variants={sectionReveal}
          viewport={VIEWPORT}
          whileInView="visible"
        >
          <p className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
            Who
          </p>
          <h2
            className="mt-3 text-balance text-foreground text-title"
            id="who-heading"
          >
            I ship the whole thing
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.0625rem] text-muted-foreground leading-relaxed">
            No handoff. I draw the screens, write the API, provision the
            infrastructure it runs on and answer the support email. The things
            that usually fall through the gaps between people do not fall,
            because there are no gaps.
          </p>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] text-foreground leading-relaxed">
            It also means being wrong in public and fixing it myself. Four times
            so far. That is where most of what I actually know came from.
          </p>
        </motion.div>

        <motion.div
          className="overflow-hidden rounded-2xl bg-sunken shadow-inset"
          initial="hidden"
          variants={staggerParent(STAGGER.item)}
          viewport={VIEWPORT}
          whileInView="visible"
        >
          <div className="flex items-center gap-2 border-hairline border-b px-5 py-3">
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
            </span>
            <p className="font-medium text-meta text-muted-foreground">
              Toolchain
            </p>
          </div>

          <dl>
            {stack.map((group, index) => (
              <motion.div
                className={`flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6 ${
                  index > 0 ? "border-hairline border-t" : ""
                }`}
                key={group.label}
                variants={sectionReveal}
              >
                <dt className="shrink-0 font-medium text-meta text-muted-foreground sm:w-24 sm:text-right">
                  {group.label}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      className="rounded-md bg-window px-2 py-1 text-[0.8125rem] text-foreground ring-[0.5px] ring-hairline"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
