import { site, socials } from "@/data/site";

/**
 * The window's bottom status bar. Doubles as the site footer, which is why
 * there is no separate footer: a Mac window has one strip at the bottom, not
 * two.
 */
export function WindowStatusbar() {
  return (
    <footer className="flex flex-col gap-2 border-hairline border-t bg-chrome/70 px-4 py-2.5 text-micro text-muted-foreground backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-b-window">
      <p className="flex items-center gap-1.5">
        <span className="size-1.5 shrink-0 rounded-full bg-live" />
        {site.location} · {site.availability}
      </p>

      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              className="transition-colors duration-150 hover:text-foreground"
              href={social.href}
              rel="me noreferrer"
              target="_blank"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
