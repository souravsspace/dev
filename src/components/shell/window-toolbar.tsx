import { useRouter } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Moon,
  PanelLeft,
  Sun,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { type Theme, useTheme } from "@/components/theme/theme-provider";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  {
    icon: <Sun aria-hidden="true" className="size-3.5" />,
    label: "Light",
    value: "light",
  },
  {
    icon: <Moon aria-hidden="true" className="size-3.5" />,
    label: "Dark",
    value: "dark",
  },
  {
    icon: <Monitor aria-hidden="true" className="size-3.5" />,
    label: "Auto",
    value: "system",
  },
] satisfies { icon: React.ReactNode; label: string; value: Theme }[];

export interface WindowToolbarProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
  /** Breadcrumb text for the current view. */
  title: string;
}

/**
 * The window toolbar: history, sidebar toggle, breadcrumb, appearance.
 *
 * Everything here is a real control. Back and forward drive the router's own
 * history and disable themselves when there is nowhere to go, which is why
 * the traffic lights are free to be decorative.
 */
export function WindowToolbar({
  onToggleSidebar,
  sidebarOpen,
  title,
}: WindowToolbarProps) {
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const [canBack, setCanBack] = useState(false);
  // The platform exposes no way to ask whether a forward entry exists, so we
  // count our own: going back creates one, a new push discards them.
  const [forwardDepth, setForwardDepth] = useState(0);

  // History depth is only knowable on the client, and only after navigation.
  useEffect(() => {
    const sync = () => setCanBack(router.history.canGoBack());
    sync();
    return router.history.subscribe(({ action }) => {
      sync();
      if (action.type === "PUSH") {
        setForwardDepth(0);
      }
    });
  }, [router.history]);

  const goBack = useCallback(() => {
    router.history.back();
    setForwardDepth((depth) => depth + 1);
  }, [router.history]);

  const goForward = useCallback(() => {
    router.history.forward();
    setForwardDepth((depth) => Math.max(0, depth - 1));
  }, [router.history]);

  return (
    <div className="flex h-12 items-center gap-2 border-hairline border-b bg-chrome/80 px-3 backdrop-blur-xl">
      <div className="flex items-center gap-0.5">
        <ToolbarButton disabled={!canBack} label="Back" onClick={goBack}>
          <ChevronLeft aria-hidden="true" className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          disabled={forwardDepth === 0}
          label="Forward"
          onClick={goForward}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </ToolbarButton>
      </div>

      <span aria-hidden="true" className="mx-1 h-4 w-px bg-hairline" />

      <ToolbarButton
        expanded={sidebarOpen}
        label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
        onClick={onToggleSidebar}
      >
        <PanelLeft aria-hidden="true" className="size-4" />
      </ToolbarButton>

      <p className="min-w-0 flex-1 truncate px-2 text-center font-medium text-foreground text-meta">
        {title}
      </p>

      <SegmentedControl
        label="Appearance"
        onChange={setTheme}
        options={THEME_OPTIONS}
        showLabels={false}
        value={theme}
      />
    </div>
  );
}

interface ToolbarButtonProps {
  children: React.ReactNode;
  disabled?: boolean;
  expanded?: boolean;
  label: string;
  onClick: () => void;
}

function ToolbarButton({
  children,
  disabled = false,
  expanded,
  label,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      aria-expanded={expanded}
      aria-label={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1",
        "hover:bg-black/5 hover:text-foreground dark:hover:bg-white/8",
        "disabled:pointer-events-none disabled:opacity-35"
      )}
      disabled={disabled}
      onClick={onClick}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}
