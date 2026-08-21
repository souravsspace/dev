import { TanStackDevtools } from "@tanstack/react-devtools";
import {
  createRootRoute,
  HeadContent,
  Scripts,
  useMatches,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { AppShell } from "@/components/shell/app-shell";
import { ThemeProvider, themeScript } from "@/components/theme/theme-provider";
import { ErrorState } from "@/components/ui/error";
import { site } from "@/data/site";
import appCss from "../styles.css?url";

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
      { href: "/favicon.ico", rel: "icon" },
      { href: "/manifest.json", rel: "manifest" },
    ],
    meta: [
      { charSet: "utf-8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { content: site.name, name: "author" },
      {
        content: "#eae6e0",
        media: "(prefers-color-scheme: light)",
        name: "theme-color",
      },
      {
        content: "#1a1715",
        media: "(prefers-color-scheme: dark)",
        name: "theme-color",
      },
      { content: site.url, property: "og:url" },
      { content: "website", property: "og:type" },
      { content: "summary_large_image", name: "twitter:card" },
      { content: "@sorvsys", name: "twitter:creator" },
      { title: `${site.name} · ${site.role}` },
      { content: site.description, name: "description" },
    ],
  }),
  notFoundComponent: () => (
    <ErrorState
      code="404"
      description="That page is not here. The work, the writing and the contact details all are."
      title="Nothing at this address."
    />
  ),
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
        {/* Applies the stored appearance before first paint, so a dark-mode
            visitor never sees a light flash. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: this must run
            before hydration, and the content is a module constant with no
            user input in it. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Shell>{children}</Shell>
        </ThemeProvider>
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
