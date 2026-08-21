import { motion } from "motion/react";

import { CopyEmail } from "@/components/portfolio/copy-email";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { site, socials } from "@/data/site";
import { sectionReveal, VIEWPORT } from "@/lib/motion";

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-32 border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      id="contact"
    >
      <SectionHeading
        heading="Tell me what you are building."
        id="contact-heading"
        kicker="Contact"
        lead="Open to new work, from Dhaka, Bangladesh. Send me what you have, however rough, and I will tell you honestly whether I am the right person for it."
      />

      <motion.div
        className="mt-9 flex flex-col gap-6"
        initial="hidden"
        variants={sectionReveal}
        viewport={VIEWPORT}
        whileInView="visible"
      >
        <CopyEmail email={site.email} />

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="text-[0.9375rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                href={social.href}
                rel="me noreferrer"
                target="_blank"
              >
                {social.label}
                <span className="ml-1.5 text-meta text-muted-foreground/60">
                  {social.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
