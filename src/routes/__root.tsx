import { TanStackDevtools } from "@tanstack/react-devtools";
import {
  createRootRoute,
  HeadContent,
  Scripts,
  useMatches,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { NotFound } from "@/components/portfolio/not-found";
import { AppShell } from "@/components/shell/app-shell";
import { ErrorState } from "@/components/ui/error";
import { projects } from "@/data/projects";
import { site, socials } from "@/data/site";
import appCss from "../styles.css?url";

/**
 * Person and WebSite structured data.
 *
 * Built from the same modules the page renders, so it cannot drift from what a
 * reader sees. sameAs carries the social profiles, which is what search
 * engines use to tie this page to the accounts behind it.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${site.url}#person`,
      "@type": "Person",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BD",
        addressLocality: "Dhaka",
      },
      description: site.description,
      email: `mailto:${site.email}`,
      image: `${site.url}/me.svg`,
      jobTitle: site.role,
      knowsAbout: [
        "TypeScript",
        "Go",
        "React",
        "React Native",
        "Node.js",
        "Cloudflare Workers",
        "PostgreSQL",
      ],
      name: site.name,
      sameAs: socials
        .filter((social) => social.label !== "Source")
        .map((social) => social.href),
      url: site.url,
      worksFor: projects.map((project) => ({
        "@type": "Organization",
        name: project.name,
      })),
    },
    {
      "@id": `${site.url}#website`,
      "@type": "WebSite",
      description: site.description,
      inLanguage: "en",
      name: `${site.name} · ${site.role}`,
      publisher: { "@id": `${site.url}#person` },
      url: site.url,
    },
  ],
};

export const Route = createRootRoute({
  errorComponent: () => (
    <ErrorState
      code="500"
      description="Something broke on my side. Try again, or mail me and I will look at it."
      title="That did not work."
    />
  ),
  head: () => ({
    links: [
      { href: appCss, rel: "stylesheet" },
      // The portrait doubles as the mark, cropped and rounded so it survives
      // 16px. SVG first for browsers that take it, .ico behind for the ones
      // that do not. iOS ignores both, and masks its own corners, so it gets
      // the square PNG.
      { href: "/favicon.svg", rel: "icon", type: "image/svg+xml" },
      { href: "/favicon.ico", rel: "icon", sizes: "any" },
      {
        href: "/apple-touch-icon.png",
        rel: "apple-touch-icon",
        sizes: "180x180",
      },
      { href: "/manifest.json", rel: "manifest" },
    ],
    meta: [
      { charSet: "utf-8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { content: site.name, name: "author" },
      { content: "#e6e1da", name: "theme-color" },
      { content: "index, follow, max-image-preview:large", name: "robots" },
      { content: site.url, property: "og:url" },
      { content: "website", property: "og:type" },
      { content: site.shortName, property: "og:site_name" },
      { content: "en_GB", property: "og:locale" },
      { content: "summary_large_image", name: "twitter:card" },
      { content: "@sorvsys", name: "twitter:creator" },
      { title: site.shortName },
      { content: site.description, name: "description" },
    ],
    scripts: [
      {
        children: JSON.stringify(structuredData),
        type: "application/ld+json",
      },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
});

/** Toolbar breadcrumb text, from the deepest matched route. */
function useWindowTitle(): string {
  const matches = useMatches();
  const path = matches.at(-1)?.pathname ?? "/";

  if (path.startsWith("/work/")) {
    return "Work";
  }
  if (path.startsWith("/writing")) {
    return "Writing";
  }
  return "Portfolio";
}

function Shell({ children }: { children: React.ReactNode }) {
  return <AppShell title={useWindowTitle()}>{children}</AppShell>;
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Shell>{children}</Shell>
        <TanStackDevtools
          config={{ position: "bottom-right" }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
