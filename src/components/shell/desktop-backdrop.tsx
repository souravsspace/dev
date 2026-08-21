/**
 * The wallpaper the window floats on.
 *
 * Fixed, non-interactive, and painted once: a warm vertical wash, two very
 * soft accent blooms, and a grain layer to stop the gradient banding on wide
 * displays. Nothing here animates.
 */
export function DesktopBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-desktop"
    >
      {/* Light falling from the top, as on a lit desk. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(1_0_0/0.55),transparent_38%)] dark:bg-[linear-gradient(180deg,oklch(1_0_0/0.05),transparent_38%)]" />

      {/* Two blooms, well off-centre, so the field is never flat. */}
      <div className="absolute -top-[18vh] -left-[10vw] size-[62vw] rounded-full bg-amber/22 blur-[120px] dark:bg-amber/12" />
      <div className="absolute top-[42vh] -right-[14vw] size-[46vw] rounded-full bg-ember/12 blur-[130px] dark:bg-ember/10" />

      {/* Grain. Kills banding across the gradient. */}
      <div className="absolute inset-0 bg-grain opacity-[0.13] mix-blend-multiply dark:opacity-[0.16] dark:mix-blend-overlay" />
    </div>
  );
}
