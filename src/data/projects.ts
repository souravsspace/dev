/**
 * The four products, in the order they are shown.
 *
 * NOTE ON COPY: `summary`, `status`, `year` and `stack` come from Sourav
 * directly. The `story` sections were drafted from those summaries and are
 * his to rewrite. They live here rather than in a component so that editing
 * them never means touching JSX.
 */

export type ProjectStatus = "acquired" | "acquiring" | "live" | "building";

/** Which animated glyph the tile renders. Keys into components/art/glyph.tsx. */
export type GlyphName = "unsent" | "barakah" | "sonex" | "sana";

export interface StorySection {
  body: string;
  heading: string;
}

export interface StoryFact {
  label: string;
  value: string;
}

export interface Project {
  /** Facts worth pulling out of the prose on the story page. */
  facts: StoryFact[];
  glyph: GlyphName;
  name: string;
  /** The one line worth setting large. Pulled out between story sections. */
  pullQuote: string;
  role: string;
  slug: string;
  /** Tiles are deliberately different sizes; a uniform grid reads as template. */
  span: "wide" | "half" | "full";
  stack: string[];
  status: ProjectStatus;
  statusNote: string;
  story: StorySection[];
  summary: string;
  url?: string;
  year: string;
}

export const statusLabel: Record<ProjectStatus, string> = {
  acquired: "Acquired",
  acquiring: "In acquisition",
  building: "Building",
  live: "Live",
};

export const projects: Project[] = [
  {
    facts: [
      { label: "Built in", value: "14 months, solo" },
      { label: "Runs on", value: "Cloudflare Workers, Durable Objects" },
      { label: "Ended", value: "Acquired, February 2026" },
    ],
    glyph: "unsent",
    name: "unsent.dev",
    pullQuote:
      "Send the mail, tell me what happened to it, get out of the way.",
    role: "Transactional email infrastructure",
    slug: "unsent",
    span: "wide",
    stack: [
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "Durable Objects",
      "PostgreSQL",
    ],
    status: "acquired",
    statusNote: "Acquired · February 2026",
    story: [
      {
        body: "Transactional email is a solved problem that nobody had made small. The existing options were either a full marketing suite with a transactional endpoint bolted on, or an SMTP relay with no visibility into what happened after the handoff. Neither answered the only question a developer actually has at three in the morning: did this specific message reach this specific person, and if not, why not.",
        heading: "The problem",
      },
      {
        body: "One endpoint to send, one stream to watch. The pitch was narrow on purpose: send the mail, tell me what happened to it, get out of the way. No templates, no campaigns, no audience management. Every feature request that would have widened it got turned down, which is most of why it stayed shippable by one person.",
        heading: "What I built",
      },
      {
        body: "Delivery state is the hard part, not sending. A message can be accepted, deferred, bounced, complained about or silently dropped, and those events arrive out of order, sometimes days apart. Durable Objects gave each message its own consistent home to collect that history, which meant the status endpoint could stay a single read instead of a fan-out across a log.",
        heading: "The interesting part",
      },
      {
        body: "Every request that would have widened the product got a polite no and a link to something that already did the job. Templates, scheduling, campaign views. Fourteen months of no. Each one lost me a specific person who had taken the trouble to write in, and I could read their email while I could not read the ten people who would have found the thing more confusing with the feature in it.",
        heading: "What it does not do",
      },
      {
        body: "Acquired in February 2026. The buyer wanted the delivery pipeline rather than the brand, so the narrowness turned out to be the asset rather than the marketing position. Every feature I had turned down was a piece of state I did not have to keep correct at three in the morning.",
        heading: "Outcome",
      },
      {
        body: "I would build the status endpoint before the dashboard. I rebuilt the delivery timeline three times because it was the part I could see and therefore the part I could fiddle with, and nobody ever asked me for a nicer timeline. They asked for a straight answer about one message.",
        heading: "What I would do differently",
      },
    ],
    summary:
      "A lightweight alternative to Resend for transactional email delivery. The pitch was narrow on purpose: send the mail, tell me what happened to it, get out of the way.",
    url: "https://unsent.dev",
    year: "2026",
  },
  {
    facts: [
      { label: "Network calls", value: "None in the critical path" },
      { label: "Conventions", value: "Four juristic methods" },
      { label: "Status", value: "Live" },
    ],
    glyph: "barakah",
    name: "heybarakah.app",
    pullQuote:
      "An app that shows a spinner at maghrib is not a slow app. It is a broken one.",
    role: "A prayer lock app for Muslims",
    slug: "heybarakah",
    span: "half",
    stack: ["React Native", "TypeScript", "SQLite", "Hono"],
    status: "live",
    statusNote: "Live",
    story: [
      {
        body: "Most prayer apps are trackers. They are very good at telling you how much you missed, which is a report on failure delivered daily. The gap was an app that helped someone actually pray rather than one that helped them measure whether they had.",
        heading: "The problem",
      },
      {
        body: "A lock screen that stands between you and the phone at prayer time and does not move until the window passes or you mark the prayer done. Consistency was the whole product goal, so every screen was judged on one question: does this help someone pray, or does it only help them feel informed?",
        heading: "What I built",
      },
      {
        body: "Prayer times are computed locally, not fetched, because the app has to be right in a tunnel and on a plane. That meant implementing the astronomical calculations and the four main juristic conventions rather than leaning on an API, and it removed a network dependency from the one moment the app cannot fail.",
        heading: "The interesting part",
      },
      {
        body: "Above roughly 48 degrees latitude there are summer nights where the sun never drops far enough for isha to have a real time. There is no correct answer for what to show, only conventions different communities follow, so the app asks once and then never asks again.",
        heading: "The edge case that took longest",
      },
      {
        body: "Live. The metric that matters is not installs, it is whether someone still opens it in month three. That is the only number I look at.",
        heading: "Outcome",
      },
      {
        body: "I would cut the statistics screen entirely. It was the first thing I built and it is the thing that pulls the product back toward being a tracker, which is the category I was trying to leave.",
        heading: "What I would do differently",
      },
    ],
    summary:
      "A prayer lock app for Muslims, built to make daily prayers easier to keep rather than easier to track. Consistency was the whole product goal, so every screen was judged on whether it helped someone actually pray.",
    url: "https://heybarakah.app",
    year: "2025",
  },
  {
    facts: [
      { label: "Cookies", value: "None" },
      { label: "Retained", value: "A daily hash, then nothing" },
      { label: "Status", value: "Live, in acquisition" },
    ],
    glyph: "sonex",
    name: "trysonex.com",
    pullQuote:
      "Decide what you will never collect, then find out what is still answerable.",
    role: "Privacy-first web analytics",
    slug: "trysonex",
    span: "half",
    stack: ["TypeScript", "Go", "Cloudflare Workers", "libSQL"],
    status: "acquiring",
    statusNote: "In acquisition",
    story: [
      {
        body: "Analytics products start with a feature list and then work out how much data they need to support it, which is how you end up following people around the internet. Starting from the other end changes the product: decide what you will never collect, then find out what is still answerable.",
        heading: "The problem",
      },
      {
        body: "No cookies, no cross-site identifiers, no per-person profile. A site owner gets pages, referrers, countries and trends, and nothing that could be joined back to an individual. The constraint came first and the feature set was designed to fit inside it, which is the opposite of how most analytics products are built.",
        heading: "What I built",
      },
      {
        body: "Counting unique visitors without identifying anyone is the whole engineering problem. The answer was a daily rotating salt over a coarse fingerprint, hashed and discarded, which makes yesterday's visitors permanently unlinkable to today's. It costs some accuracy at the margins. That trade was the product.",
        heading: "The interesting part",
      },
      {
        body: "It costs accuracy at the margins. Someone who changes network mid-session counts twice. Someone on a shared corporate IP with an identical browser might count once. A number that is roughly right and structurally incapable of being abused beats a number that is exactly right because it followed someone home.",
        heading: "What it costs",
      },
      {
        body: "There is very little to store, so it runs on a rounding error of infrastructure, and there is no database of personal data to secure, breach, subpoena or migrate. The constraint that looked like a limitation is the cheapest thing about it.",
        heading: "The unexpected benefit",
      },
      {
        body: "Live, and currently in acquisition.",
        heading: "Outcome",
      },
    ],
    summary:
      "Web analytics that tells a site owner what they need to know without following anyone around the internet. The constraint came first and the feature set was designed to fit inside it.",
    url: "https://trysonex.com",
    year: "2025",
  },
  {
    facts: [
      { label: "Target", value: "Under 15 seconds per meal" },
      { label: "Platform", value: "React Native" },
      { label: "Status", value: "In progress" },
    ],
    glyph: "sana",
    name: "sana",
    pullQuote:
      "Everything else exists only if it does not push that number up.",
    role: "A nutrition tracker for food and macro logging",
    slug: "sana",
    span: "full",
    stack: ["React Native", "TypeScript", "PostgreSQL", "Drizzle"],
    status: "building",
    statusNote: "Building",
    story: [
      {
        body: "Nutrition trackers fail on the same thing. Logging a meal takes long enough that people stop doing it after a fortnight. Every one of them has a database of two million foods and a search that makes you scroll past nineteen brands of rice to find rice.",
        heading: "The problem",
      },
      {
        body: "The whole product is downstream of one number: seconds to log a meal. Everything else, the database, the macros, the charts, exists only if it does not push that number up. That is the thing being solved, and it is the reason the feature list is short.",
        heading: "What I am building",
      },
      {
        body: "Seconds to log a meal. That is the number the whole product is judged on, and it is the reason the food database is deliberately small and opinionated rather than exhaustive. Two million entries and a search that makes you scroll past nineteen brands of rice to find rice is not a feature, it is the failure.",
        heading: "The only metric",
      },
      {
        body: "In progress. The open question is whether the logging flow holds up past the fortnight mark, which is where every other tracker I have used lost me.",
        heading: "Where it is",
      },
    ],
    summary:
      "A nutrition tracker. Most of them fail on the same thing: logging a meal takes long enough that people stop doing it after a fortnight. That is the problem being solved, and everything else is downstream of it.",
    year: "2026",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
