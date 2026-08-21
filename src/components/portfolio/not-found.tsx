import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { site } from "@/data/site";
import { EASE_OUT, STAGGER, sectionReveal, staggerParent } from "@/lib/motion";

const DESTINATIONS = [
  { description: "The hero, the work, everything", label: "Home", to: "/" },
  {
    description: "Notes from building and shipping",
    label: "Writing",
    to: "/writing",
  },
] as const;

/**
 * 404.
 *
 * Renders inside the window like every other page, because a not-found page
 * that drops the chrome tells the visitor the site broke rather than that one
 * address was wrong.
 *
 * The generic ErrorState was a decorated number on an empty field. This one
 * does the only useful thing a 404 can: name what happened in one line and put
 * the real destinations within reach.
 */
export function NotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <motion.div
        animate="visible"
        className="max-w-[46rem]"
        initial="hidden"
        variants={staggerParent(STAGGER.item)}
      >
        <motion.div variants={sectionReveal}>
          <EmptyWindow />
        </motion.div>

        <motion.p
          className="mt-9 font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]"
          variants={sectionReveal}
        >
          Error 404
        </motion.p>

        <motion.h1
          className="mt-3 text-balance text-display text-foreground"
          variants={sectionReveal}
        >
          Nothing at this address.
        </motion.h1>

        <motion.p
          className="mt-5 max-w-[52ch] text-[1.0625rem] text-muted-foreground leading-relaxed"
          variants={sectionReveal}
        >
          The page you asked for is not here. It may have moved, or the link may
          have been wrong to begin with. Everything that does exist is one row
          away.
        </motion.p>

        <motion.ul
          className="mt-9 max-w-md border-hairline border-t"
          variants={sectionReveal}
        >
          {DESTINATIONS.map((destination) => (
            <li className="border-hairline border-b" key={destination.to}>
              <Link
                className="group flex items-baseline gap-4 py-4 transition-colors"
                to={destination.to}
              >
                <span className="font-medium text-[0.9375rem] text-foreground underline-offset-4 group-hover:underline">
                  {destination.label}
                </span>
                <span className="min-w-0 flex-1 truncate text-meta text-muted-foreground">
                  {destination.description}
                </span>
                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
          <li className="border-hairline border-b">
            <a
              className="group flex items-baseline gap-4 py-4"
              href={`mailto:${site.email}`}
            >
              <span className="font-medium text-[0.9375rem] text-foreground underline-offset-4 group-hover:underline">
                Email
              </span>
              <span className="min-w-0 flex-1 truncate text-meta text-muted-foreground">
                {site.email}
              </span>
              <span
                aria-hidden="true"
                className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </li>
        </motion.ul>
      </motion.div>
    </div>
  );
}

/** A small empty window: the same object the site is built from, with nothing in it. */
function EmptyWindow() {
  return (
    <svg
      aria-hidden="true"
      className="h-24 w-32"
      fill="none"
      viewBox="0 0 128 96"
    >
      <rect
        height="80"
        rx="12"
        stroke="var(--graphite)"
        strokeDasharray="5 5"
        strokeOpacity="0.28"
        strokeWidth="2"
        width="112"
        x="8"
        y="8"
      />
      {[24, 36, 48].map((cx) => (
        <circle
          cx={cx}
          cy="24"
          fill="var(--graphite)"
          key={cx}
          opacity="0.18"
          r="3.5"
        />
      ))}
      <motion.g
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{
          duration: 2.6,
          ease: EASE_OUT,
          repeat: Number.POSITIVE_INFINITY,
        }}
      >
        <rect
          fill="var(--graphite)"
          height="4"
          rx="2"
          width="40"
          x="44"
          y="52"
        />
      </motion.g>
    </svg>
  );
}
