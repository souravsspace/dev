import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { motion } from "motion/react";
import { type ReactNode, useCallback, useId } from "react";

import { SPRING_CONTROL } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string> {
  icon?: ReactNode;
  label: string;
  value: T;
}

export interface SegmentedControlProps<T extends string> {
  className?: string;
  /** Names the group for assistive tech. Not rendered. */
  label: string;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  /** Hides the text labels, leaving icons. Falls back to aria-label. */
  showLabels?: boolean;
  value: T;
}

/**
 * The macOS System Settings segmented control: a recessed track with a raised
 * pill that slides between options.
 *
 * Built on Base UI's radio group so each segment is a real radio with a hidden
 * input. Arrow keys move between segments the way the native control does.
 */
export function SegmentedControl<T extends string>({
  className,
  label,
  onChange,
  options,
  showLabels = true,
  value,
}: SegmentedControlProps<T>) {
  const groupId = useId();

  const handleValueChange = useCallback(
    (next: unknown) => onChange(next as T),
    [onChange]
  );

  return (
    <RadioGroup
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full bg-black/[0.055] p-0.5 dark:bg-white/[0.07]",
        className
      )}
      onValueChange={handleValueChange}
      value={value}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <Radio.Root
            aria-label={showLabels ? undefined : option.label}
            className={cn(
              "relative flex h-6 select-none items-center justify-center gap-1.5 rounded-full px-2.5 font-medium text-meta transition-colors duration-150",
              "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1",
              isSelected
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={option.value}
            value={option.value}
          >
            {isSelected ? (
              <motion.span
                className="absolute inset-0 rounded-full bg-window shadow-[0_1px_2px_oklch(0_0_0/0.12)] ring-[0.5px] ring-black/[0.06] dark:bg-white/[0.14] dark:ring-white/10"
                layoutId={`segment-${groupId}`}
                transition={SPRING_CONTROL}
              />
            ) : null}
            <span className="relative flex items-center gap-1.5">
              {option.icon}
              {showLabels ? option.label : null}
            </span>
          </Radio.Root>
        );
      })}
    </RadioGroup>
  );
}
