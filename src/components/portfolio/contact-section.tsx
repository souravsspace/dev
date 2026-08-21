import { motion } from "motion/react";

import { ContactComposer } from "@/components/portfolio/contact-composer";
import { CopyEmail } from "@/components/portfolio/copy-email";
import { Badge } from "@/components/ui/badge";
import { site, socials } from "@/data/site";
import { sectionReveal, VIEWPORT } from "@/lib/motion";

/**
 * Contact.
 *
 * The ask is composed, not announced: the compose surface is the first thing
 * you can act on, and the address, timezone and links sit beside it as the
 * quieter alternatives. A heading with a mailto underneath asks the visitor to
 * go and start the message somewhere else, which is the step most of them
 * never take.
 */
export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-32 border-hairline border-t px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      id="contact"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="order-2 lg:order-1">
          <motion.div
            initial="hidden"
            variants={sectionReveal}
            viewport={VIEWPORT}
            whileInView="visible"
          >
            <ContactComposer />
          </motion.div>
        </div>

        <div className="order-1 flex flex-col gap-8 lg:order-2 lg:pt-2">
          <motion.div
            initial="hidden"
            variants={sectionReveal}
            viewport={VIEWPORT}
            whileInView="visible"
          >
            <p className="font-semibold text-meta text-muted-foreground/80 uppercase tracking-[0.14em]">
              Contact
            </p>
            <h2
              className="mt-3 text-balance text-foreground text-title"
              id="contact-heading"
            >
              Tell me what you are building.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Send me what you have, however rough, and I will tell you honestly
              whether I am the right person for it.
            </p>
          </motion.div>

          <motion.dl
            className="flex flex-col gap-4 border-hairline border-t pt-6"
            initial="hidden"
            variants={sectionReveal}
            viewport={VIEWPORT}
            whileInView="visible"
          >
            <div>
              <dt className="text-micro text-muted-foreground uppercase tracking-wider">
                Availability
              </dt>
              <dd className="mt-1.5">
                <Badge dot tone="live">
                  {site.availability}
                </Badge>
              </dd>
            </div>

            <div>
              <dt className="text-micro text-muted-foreground uppercase tracking-wider">
                Based in
              </dt>
              <dd className="mt-1 text-[0.9375rem] text-foreground">
                {site.location}, GMT+6
              </dd>
            </div>

            <div>
              <dt className="text-micro text-muted-foreground uppercase tracking-wider">
                Or write directly
              </dt>
              <dd className="mt-2">
                <CopyEmail email={site.email} />
              </dd>
            </div>

            <div>
              <dt className="text-micro text-muted-foreground uppercase tracking-wider">
                Elsewhere
              </dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        className="text-[0.9375rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                        href={social.href}
                        rel="me noreferrer"
                        target="_blank"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
