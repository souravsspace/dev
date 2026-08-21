import { Link } from "@tanstack/react-router";
import { sections, site } from "@/data/site";
import { useLocalClock } from "@/hooks/use-local-clock";

/**
 * The macOS menubar, above the window.
 *
 * Desktop only. On narrow screens the toolbar carries navigation instead, so
 * this is hidden rather than reflowed into something that is no longer a
 * menubar.
 *
 * The clock is real: actual Dhaka time, ticking. That is the point of it.
 */
export function Menubar() {
  const time = useLocalClock(site.timeZone);

  return (
    <div className="sticky top-0 z-50 hidden h-7 w-full items-center justify-between bg-desktop/80 px-4 text-micro backdrop-blur-xl lg:flex">
      <div className="flex items-center gap-5">
        <Link
          className="flex items-center gap-2 font-semibold text-foreground"
          to="/"
        >
          <AppleMark />
          {site.name}
        </Link>

        <nav aria-label="Sections">
          <ul className="flex items-center gap-4 text-muted-foreground">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  className="transition-colors duration-150 hover:text-foreground"
                  href={`/#${section.id}`}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex items-center gap-4 text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-live" />
          {site.availability}
        </span>
        <span>{site.location}</span>
        {/* Fixed width and tabular figures so the ticking clock never nudges
            the row. Renders a placeholder until the first client tick. */}
        <span
          className="w-[5.5ch] text-right font-medium text-foreground tabular-nums"
          suppressHydrationWarning
        >
          {time ?? "--:--"}
        </span>
      </div>
    </div>
  );
}

function AppleMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-3 shrink-0"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <title>Home</title>
      <path d="M12 3 3 10.2V21h6.4v-6.1h5.2V21H21V10.2Z" />
    </svg>
  );
}
