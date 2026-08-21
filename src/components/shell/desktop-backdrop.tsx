/**
 * The surface the window sits on.
 *
 * Deliberately quiet. This used to be two enormous blurred colour blobs, which
 * is the default look of every generated landing page and fought the window for
 * attention. It is now a desk: a flat warm ground, one soft overhead light
 * above where the window sits, a faint ruled grid for texture, and a vignette
 * that closes the edges down so the eye lands on the window. No colour at all;
 * everything on this page that carries colour does so to mean something.
 *
 * Fixed, non-interactive, painted once. Nothing here animates.
 */
export function DesktopBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-desktop"
    >
      {/* Ruled grid, at the threshold of visible. Gives the ground a sense of
          scale that a flat fill does not have. */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: `linear-gradient(to right, oklch(0.2 0.01 62 / 0.035) 1px, transparent 1px),
             linear-gradient(to bottom, oklch(0.2 0.01 62 / 0.035) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />

      {/* One overhead light, centred over the window. Warm, wide, and weak. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, oklch(1 0 0 / 0.85), oklch(1 0 0 / 0.28) 34%, transparent 62%)",
        }}
      />

      {/* Edges closed down so the window reads as the lit object. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(115% 85% at 50% 45%, transparent 52%, oklch(0.35 0.015 62 / 0.14))",
        }}
      />

      <div className="absolute inset-0 bg-grain opacity-[0.11] mix-blend-multiply" />
    </div>
  );
}
