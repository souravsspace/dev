import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useCallback, useEffect, useState } from "react";

import { DesktopBackdrop } from "@/components/shell/desktop-backdrop";
import { TrafficLights } from "@/components/shell/traffic-lights";
import { WindowSidebar } from "@/components/shell/window-sidebar";
import { WindowStatusbar } from "@/components/shell/window-statusbar";
import { WindowToolbar } from "@/components/shell/window-toolbar";
import { site } from "@/data/site";
import { useMediaQuery } from "@/hooks/use-media-query";
import { SPRING_LAYOUT } from "@/lib/motion";

export interface AppShellProps {
  children: ReactNode;
  /** Shown in the toolbar breadcrumb. */
  title: string;
}

/**
 * The window everything lives in.
 *
 * The important structural decision: this is not a scroll container. The
 * window is one tall element on the page, and its chrome is `sticky`, so the
 * page itself keeps scrolling natively. That preserves momentum scrolling on
 * iOS, browser scroll restoration and TanStack's own restoration, all of
 * which an `overflow: auto` main pane would have cost.
 *
 * For the same reason the window must not carry `overflow: hidden`. Any
 * overflow value other than visible makes this element a scrollport, and every
 * `sticky` descendant then binds to a box that never scrolls, so the chrome and
 * the sidebar silently stop sticking. The rounded corners are applied to the
 * chrome and status bar individually instead of being clipped here.
 */
export function AppShell({ children, title }: AppShellProps) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  // Closed on load at every width. The hero is the thing worth landing on, and
  // the toolbar toggle makes the sidebar one click away.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dropping below the desktop breakpoint closes it, so a resize never leaves
  // an overlay sheet pinned open over the content.
  useEffect(() => {
    if (!isDesktop) {
      setSidebarOpen(false);
    }
  }, [isDesktop]);

  const toggleSidebar = useCallback(() => setSidebarOpen((open) => !open), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  // Escape closes the mobile overlay, as it would a sheet.
  useEffect(() => {
    if (isDesktop || !sidebarOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isDesktop, sidebarOpen]);

  return (
    <>
      <DesktopBackdrop />

      <a
        className="sr-only rounded-md bg-foreground px-3 py-2 text-background text-meta focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100"
        href="#main"
      >
        Skip to content
      </a>

      <div className="mx-auto w-full max-w-[1180px] px-0 pt-0 pb-0 sm:px-5 sm:pt-4 sm:pb-8 lg:px-7 lg:pt-5 lg:pb-10">
        <div className="flex min-h-svh flex-col bg-window shadow-window sm:min-h-[calc(100svh-6rem)] sm:rounded-window">
          {/* Chrome sticks to the viewport as the page scrolls past it. On
              desktop it clears the menubar; below that there is none. */}
          <div className="sticky top-0 z-40 overflow-hidden sm:rounded-t-window">
            <div className="flex h-10 items-center gap-3 border-hairline border-b bg-chrome/80 px-4 backdrop-blur-xl">
              <TrafficLights />
              <p className="min-w-0 flex-1 truncate text-center font-semibold text-[0.8125rem] text-foreground">
                {site.name}
              </p>
              {/* Balances the traffic lights so the title sits centred. */}
              <span aria-hidden="true" className="w-[52px] shrink-0" />
            </div>

            <WindowToolbar
              onToggleSidebar={toggleSidebar}
              sidebarOpen={sidebarOpen}
              title={title}
            />
          </div>

          <div className="relative flex flex-1 items-start">
            {isDesktop ? (
              <AnimatePresence initial={false}>
                {sidebarOpen ? (
                  <motion.div
                    animate={{ opacity: 1, width: 240 }}
                    className="sticky top-[5.5rem] shrink-0 self-start overflow-hidden"
                    exit={{ opacity: 0, width: 0 }}
                    initial={{ opacity: 0, width: 0 }}
                    transition={SPRING_LAYOUT}
                  >
                    <WindowSidebar className="h-[calc(100svh-5.5rem)]" />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            ) : null}

            <main className="min-w-0 flex-1" id="main">
              {children}
            </main>
          </div>

          <WindowStatusbar />
        </div>
      </div>

      {/* Mobile: the sidebar is an overlay sheet rather than a column. */}
      {isDesktop ? null : (
        <AnimatePresence>
          {sidebarOpen ? (
            <>
              <motion.button
                animate={{ opacity: 1 }}
                aria-label="Close navigation"
                className="fixed inset-0 z-90 bg-black/35 backdrop-blur-[2px]"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                onClick={closeSidebar}
                type="button"
              />
              <motion.div
                animate={{ x: 0 }}
                className="fixed inset-y-0 left-0 z-100"
                exit={{ x: "-100%" }}
                initial={{ x: "-100%" }}
                transition={SPRING_LAYOUT}
              >
                <WindowSidebar className="h-full shadow-window" />
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      )}
    </>
  );
}
