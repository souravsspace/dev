import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { AnimatedHeadline } from "@/components/portfolio/animated-headline";
import { DialArcs } from "@/components/portfolio/dial-arcs";
import { MarkerUnderline } from "@/components/portfolio/marker-underline";
import { Portrait } from "@/components/portfolio/portrait";
import { StatusChip } from "@/components/portfolio/status-chip";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";

const HEADLINE = ["I build products end to end,", "and ship them."];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-14 pb-20 sm:px-10 sm:pt-20 sm:pb-28 lg:px-14">
      <DialArcs />

      <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="max-w-[36rem]">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <StatusChip />
          </motion.div>

          <AnimatedHeadline
            className="mt-6 text-balance text-display text-foreground"
            delay={0.12}
            lines={HEADLINE}
          />

          {/* Split from the headline so the one fact that matters can carry
              the marker, drawn after the words have landed. */}
          <motion.p
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            className="mt-2 text-display text-foreground"
            initial={{ filter: "blur(6px)", opacity: 0, y: "0.3em" }}
            transition={{ delay: 0.52, duration: 0.6, ease: EASE_OUT }}
          >
            One of them <MarkerUnderline delay={1.05}>sold.</MarkerUnderline>
          </motion.p>

          {/* A quip, not a claim, so it is set as a maker's stamp rather than
              as a paragraph of body copy. */}
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 font-medium text-meta text-muted-foreground/80 uppercase tracking-[0.16em]"
            initial={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.66, duration: 0.45, ease: EASE_OUT }}
          >
            Powered by caffeine &amp; bad ideas
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.76, duration: 0.45, ease: EASE_OUT }}
          >
            <Button
              className="h-11 rounded-full px-6 text-[0.9375rem]"
              render={<a href={`mailto:${site.email}`} />}
            >
              Hire me
            </Button>
            <Button
              className="h-11 rounded-full px-5 text-[0.9375rem]"
              render={<Link to="/writing" />}
              variant="ghost"
            >
              Read the writing
            </Button>
          </motion.div>
        </div>

        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
