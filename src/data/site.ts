/**
 * Everything about the person. Components read from here so copy edits never
 * mean touching a component.
 */

export const site = {
  availability: "Open to new work",
  description:
    "Full-stack product engineer in Dhaka, Bangladesh. Four products built and shipped solo: one acquired, one in acquisition, one live, one in progress.",
  email: "sana@souravsspace.dev",
  location: "Dhaka, Bangladesh",
  name: "Sourav Ukil",
  role: "Full-stack product engineer",
  /** Lowercase, for document titles and the browser tab. */
  shortName: "sourav",
  /** IANA zone, used for the menubar clock. */
  timeZone: "Asia/Dhaka",
  url: "https://souravsspace.dev",
} as const;

export interface SocialLink {
  handle: string;
  href: string;
  label: string;
}

export const socials: SocialLink[] = [
  {
    handle: "souravsspace",
    href: "https://github.com/souravsspace",
    label: "GitHub",
  },
  { handle: "sorvsys", href: "https://x.com/sorvsys", label: "X" },
  {
    handle: "souravsspace",
    href: "https://www.linkedin.com/in/souravsspace",
    label: "LinkedIn",
  },
  {
    handle: "souravsspace/dev",
    href: "https://github.com/souravsspace/dev",
    label: "Source",
  },
];

export interface NavSection {
  id: string;
  label: string;
}

/** In-page sections, in scroll order. Drives both the nav and the scroll spy. */
export const sections: NavSection[] = [
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export interface StackGroup {
  items: string[];
  label: string;
}

/** Rendered as a spec sheet, in the shape of the About This Mac panel. */
export const stack: StackGroup[] = [
  { items: ["TypeScript", "Go", "SQL"], label: "Languages" },
  {
    items: ["Node.js", "Hono", "Cloudflare Workers", "Durable Objects"],
    label: "Backend",
  },
  { items: ["PostgreSQL", "Drizzle", "SQLite", "libSQL"], label: "Data" },
  {
    items: ["React", "React Native", "Next.js", "Tailwind"],
    label: "Frontend",
  },
  {
    items: ["Docker", "GitHub Actions", "Vercel", "Cloudflare"],
    label: "Delivery",
  },
];
