/**
 * The three window dots.
 *
 * Deliberately decorative. A web page cannot honestly close, minimise or
 * zoom itself, so these are not controls: they are aria-hidden, not
 * focusable, and carry no handlers. The real window controls live in the
 * toolbar where they are labelled and do what they say.
 *
 * They do keep the one honest detail macOS has, which is that the glyphs
 * only appear when the pointer is over the group.
 */
export function TrafficLights() {
  return (
    <div aria-hidden="true" className="group flex items-center gap-2">
      <Light className="bg-[#FF5F57]" glyph="close" />
      <Light className="bg-[#FEBC2E]" glyph="minimise" />
      <Light className="bg-[#28C840]" glyph="zoom" />
    </div>
  );
}

type Glyph = "close" | "minimise" | "zoom";

function Light({ className, glyph }: { className: string; glyph: Glyph }) {
  return (
    <span
      className={`flex size-3 items-center justify-center rounded-full ring-[0.5px] ring-black/12 ring-inset ${className}`}
    >
      <svg
        aria-hidden="true"
        className="size-2 text-black/55 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.6"
        viewBox="0 0 8 8"
      >
        <title>{glyph}</title>
        {glyph === "close" ? (
          <path d="M2.2 2.2 5.8 5.8M5.8 2.2 2.2 5.8" />
        ) : null}
        {glyph === "minimise" ? <path d="M2 4h4" /> : null}
        {glyph === "zoom" ? <path d="M2.4 5.6V2.4h3.2" /> : null}
      </svg>
    </span>
  );
}
