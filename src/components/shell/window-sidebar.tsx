import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useMemo } from "react";

import { projects } from "@/data/projects";
import { sections, site, socials } from "@/data/site";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { SPRING_CONTROL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const statusDot: Record<string, string> = {
  acquired: "bg-graphite",
  acquiring: "bg-ember",
  building: "bg-ember",
  live: "bg-live",
};

/**
 * The Finder sidebar: who, where, and everything reachable.
 *
 * Sticky rather than a scroll container for the page. It scrolls internally
 * only when its own content overflows, which is how a real sidebar behaves and
 * costs the main content nothing.
 */
export function WindowSidebar({ className }: { className?: string }) {
  const location = useLocation();
  const sectionIds = useMemo(() => sections.map((s) => s.id), []);
  const spy = useScrollSpy(sectionIds);
  const onHome = location.pathname === "/";

  return (
    <nav
      aria-label="Site"
      className={cn(
        "flex w-60 shrink-0 flex-col gap-6 overflow-y-auto border-hairline border-r bg-chrome/60 p-3 backdrop-blur-xl",
        className
      )}
    >
      <Identity />

      <Group title="Portfolio">
        {sections.map((section) => (
          <Row
            active={onHome && spy === section.id}
            href={`/#${section.id}`}
            key={section.id}
            label={section.label}
          />
        ))}
      </Group>

      <Group title="Products">
        {projects.map((project) => (
          <Row
            active={location.pathname === `/work/${project.slug}`}
            dot={statusDot[project.status]}
            key={project.slug}
            label={project.name}
            to={`/work/${project.slug}`}
          />
        ))}
      </Group>

      <div className="mt-auto flex flex-col gap-0.5 pt-4">
        {socials.map((social) => (
          <a
            className="group flex items-center justify-between rounded-md px-2.5 py-1.5 text-meta text-muted-foreground transition-colors duration-150 hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]"
            href={social.href}
            key={social.label}
            rel="me noreferrer"
            target="_blank"
          >
            {social.label}
            <ArrowOut />
          </a>
        ))}
      </div>
    </nav>
  );
}

function Identity() {
  return (
    <div className="flex items-center gap-2.5 px-1.5 pt-1">
      <img
        alt=""
        className="size-9 shrink-0 rounded-full bg-portrait-plate object-cover object-top ring-[0.5px] ring-hairline"
        height={36}
        src="/me.svg"
        width={36}
      />
      <div className="min-w-0">
        <p className="truncate font-semibold text-[0.8125rem] text-foreground leading-tight">
          {site.name}
        </p>
        <p className="flex items-center gap-1.5 truncate text-micro text-muted-foreground">
          <span className="size-1.5 shrink-0 rounded-full bg-live" />
          {site.availability}
        </p>
      </div>
    </div>
  );
}

function Group({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <h2 className="px-2.5 pb-1 font-semibold text-micro text-muted-foreground/70 uppercase tracking-wider">
        {title}
      </h2>
      {children}
    </div>
  );
}

interface RowProps {
  active: boolean;
  dot?: string;
  href?: string;
  label: string;
  to?: string;
}

function Row({ active, dot, href, label, to }: RowProps) {
  const content = (
    <>
      {active ? (
        <motion.span
          className="absolute inset-0 rounded-md bg-black/[0.06] dark:bg-white/[0.09]"
          layoutId="sidebar-active"
          transition={SPRING_CONTROL}
        />
      ) : null}
      <span className="relative flex min-w-0 items-center gap-2">
        {dot ? (
          <span className={cn("size-1.5 shrink-0 rounded-full", dot)} />
        ) : null}
        <span className="truncate">{label}</span>
      </span>
    </>
  );

  const className = cn(
    "relative flex items-center rounded-md px-2.5 py-1.5 text-[0.8125rem] transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1",
    active
      ? "font-medium text-foreground"
      : "text-muted-foreground hover:text-foreground"
  );

  if (to) {
    return (
      <Link
        aria-current={active ? "page" : undefined}
        className={className}
        to={to}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      aria-current={active ? "true" : undefined}
      className={className}
      href={href}
    >
      {content}
    </a>
  );
}

function ArrowOut() {
  return (
    <svg
      aria-hidden="true"
      className="size-3 shrink-0 opacity-0 transition-opacity duration-150 group-hover:opacity-60"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 12 12"
    >
      <title>Opens in a new tab</title>
      <path d="M4 8 8 4M4.6 4H8v3.4" />
    </svg>
  );
}
