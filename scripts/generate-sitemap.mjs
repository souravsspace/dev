import { writeFileSync } from "node:fs";

/**
 * Writes public/sitemap.xml from the same data the site renders.
 *
 * Static rather than a server route: the route set only changes when
 * src/data changes, so generating it at author time keeps it correct without
 * putting an endpoint in front of it. Run after adding a project or a post.
 */

const ORIGIN = "https://souravsspace.dev";

const { projects } = await import("../src/data/projects.ts");
const { posts } = await import("../src/data/writing.ts");

const urls = [
  { changefreq: "monthly", loc: "/", priority: "1.0" },
  { changefreq: "monthly", loc: "/writing", priority: "0.7" },
  ...projects.map((project) => ({
    changefreq: "yearly",
    loc: `/work/${project.slug}`,
    priority: "0.8",
  })),
  ...posts.map((post) => ({
    changefreq: "yearly",
    lastmod: post.date,
    loc: `/writing/${post.slug}`,
    priority: "0.6",
  })),
];

const body = urls
  .map((url) =>
    [
      "  <url>",
      `    <loc>${ORIGIN}${url.loc}</loc>`,
      url.lastmod ? `    <lastmod>${url.lastmod}</lastmod>` : null,
      `    <changefreq>${url.changefreq}</changefreq>`,
      `    <priority>${url.priority}</priority>`,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n")
  )
  .join("\n");

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
);

console.log(`${urls.length} urls`);
