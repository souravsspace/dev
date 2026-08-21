import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";

/**
 * Runs before paint, inside <head>, so the correct appearance is applied
 * before the first frame instead of flashing light then correcting.
 *
 * Kept as a string because it must execute before React hydrates. It reads the
 * same storage key the provider writes.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}")||"system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})()`;

interface ThemeContextValue {
  /** What is actually painted right now, after resolving "system". */
  resolved: "light" | "dark";
  setTheme: (theme: Theme) => void;
  /** What the user chose, which may be "system". */
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function prefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function apply(theme: Theme): "light" | "dark" {
  const isDark = theme === "dark" || (theme === "system" && prefersDark());
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  return isDark ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Start on "system" so the server render and the first client render agree.
  // The inline script has already painted the right thing; the effect below
  // reconciles state with what is on screen.
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    let stored: Theme = "system";
    try {
      stored = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? "system";
    } catch {
      // Private browsing, or storage disabled. "system" is a fine answer.
    }
    setThemeState(stored);
    setResolved(apply(stored));
  }, []);

  // Follow the OS while the choice is "system".
  useEffect(() => {
    if (theme !== "system") {
      return;
    }
    const list = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setResolved(apply("system"));
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    setResolved(apply(next));
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Preference just will not persist. The session still works.
    }
  }, []);

  const value = useMemo(
    () => ({ resolved, setTheme, theme }),
    [resolved, setTheme, theme]
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme(): ThemeContextValue {
  const context = use(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}
