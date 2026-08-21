import { site } from "@/data/site";

/**
 * Where he is and whether he is available, as one object.
 *
 * This was a single flat pill reading "Dhaka, Bangladesh · Open to new work",
 * which buried the half that matters. It is now split like a macOS status
 * item: the location sits on paper, the availability is inverted into
 * graphite so it carries weight, and the two are separated rather than run
 * together with a middot.
 */
export function StatusChip() {
  return (
    <div className="inline-flex items-stretch overflow-hidden rounded-full bg-window shadow-tile ring-[0.5px] ring-hairline">
      <span className="flex items-center gap-1.5 py-1.5 pr-3 pl-3">
        <PinMark />
        <span className="font-medium text-foreground text-meta">
          {site.location}
        </span>
      </span>

      <span className="flex items-center gap-2 bg-graphite py-1.5 pr-3.5 pl-3 text-graphite-ink">
        <span className="relative flex size-1.5 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-live" />
        </span>
        <span className="font-medium text-meta">{site.availability}</span>
      </span>
    </div>
  );
}

function PinMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-3 shrink-0 text-muted-foreground"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 12 12"
    >
      <title>Location</title>
      <path d="M6 10.5S9.5 7.6 9.5 5A3.5 3.5 0 0 0 2.5 5c0 2.6 3.5 5.5 3.5 5.5Z" />
      <circle cx="6" cy="5" r="1.3" />
    </svg>
  );
}
