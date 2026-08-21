import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium text-meta leading-none",
  {
    compoundVariants: [
      {
        class: "bg-amber/25 text-[oklch(0.38_0.09_62)]",
        tone: "acquired",
        variant: "solid",
      },
      { class: "bg-amber/20 text-amber", tone: "acquired", variant: "onTile" },
      {
        class: "bg-live/20 text-[oklch(0.42_0.11_152)]",
        tone: "live",
        variant: "solid",
      },
      { class: "bg-live/20 text-live", tone: "live", variant: "onTile" },
      {
        class: "bg-ember/15 text-ember",
        tone: "building",
        variant: "solid",
      },
      { class: "bg-ember/25 text-ember", tone: "building", variant: "onTile" },
      {
        class: "bg-muted text-muted-foreground",
        tone: "neutral",
        variant: "solid",
      },
      {
        class: "bg-tile-ink/10 text-tile-ink/70",
        tone: "neutral",
        variant: "onTile",
      },
    ],
    defaultVariants: { tone: "neutral", variant: "solid" },
    variants: {
      tone: {
        acquired: "",
        building: "",
        live: "",
        neutral: "",
      },
      variant: {
        /** Reads on a graphite tile. */
        onTile: "px-2.5 py-1",
        /** Reads on the light window surface. */
        solid: "px-2.5 py-1",
      },
    },
  }
);

const dotTone: Record<string, string> = {
  acquired: "bg-amber",
  building: "bg-ember",
  live: "bg-live",
  neutral: "bg-current",
};

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Shows a status dot. Live pulses; the others sit still. */
    dot?: boolean;
  };

export function Badge({
  className,
  dot = false,
  tone = "neutral",
  variant = "solid",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ tone, variant }), className)}
      data-slot="badge"
      {...props}
    >
      {dot ? (
        <span className="relative flex size-1.5 shrink-0">
          {tone === "live" ? (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60" />
          ) : null}
          <span
            className={cn(
              "relative inline-flex size-1.5 rounded-full",
              dotTone[tone ?? "neutral"]
            )}
          />
        </span>
      ) : null}
      {children}
    </span>
  );
}

export { badgeVariants };
