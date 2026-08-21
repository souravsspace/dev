"use client";

import { Undo2 } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  type Transition,
} from "motion/react";
import { type FC, useCallback, useState } from "react";
import type { IconType } from "react-icons";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa6";
import useMeasure from "react-use-measure";
import { cn } from "@/lib/utils";

export type FeedbackStatus = "idle" | "up" | "down";

export interface QuickFeedbackProps {
  defaultStatus?: FeedbackStatus;
  feedbackText?: string;
  onFeedback?: (status: "up" | "down") => void;
  onUndo?: () => void;
  showThemeToggle?: boolean;
}

const containerTransition: Transition = {
  damping: 15,
  mass: 1,
  stiffness: 150,
  type: "spring",
};

export const QuickFeedback: FC<QuickFeedbackProps> = ({
  defaultStatus = "idle",
  feedbackText = "Feedback Received!",
  onFeedback,
  onUndo,
}) => {
  const [status, setStatus] = useState<FeedbackStatus>(defaultStatus);

  const handleFeedback = useCallback(
    (value: "up" | "down") => {
      setStatus(value);
      onFeedback?.(value);
    },
    [onFeedback]
  );

  const handleUndo = useCallback(() => {
    setStatus("idle");
    onUndo?.();
  }, [onUndo]);

  return (
    <div className="relative flex w-full items-center justify-center gap-4 bg-transparent px-4 transition-colors duration-500">
      <MotionConfig transition={containerTransition}>
        <LayoutGroup>
          <div className="relative flex items-center justify-center gap-2">
            <AnimatePresence initial={false} mode="sync">
              {(status === "idle" || status === "up") && (
                <QuickFeedbackButton
                  feedbackText={feedbackText}
                  handleFeedback={handleFeedback}
                  handleUndo={handleUndo}
                  Icon={FaThumbsUp}
                  key="up-btn"
                  name="up"
                  status={status}
                />
              )}
              {(status === "idle" || status === "down") && (
                <QuickFeedbackButton
                  feedbackText="Sorry about that"
                  handleFeedback={handleFeedback}
                  handleUndo={handleUndo}
                  Icon={FaThumbsDown}
                  key="down-btn"
                  name="down"
                  status={status}
                />
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </MotionConfig>
    </div>
  );
};

interface QuickFeedbackButtonProps {
  feedbackText: string;
  handleFeedback: (value: "up" | "down") => void;
  handleUndo: () => void;
  Icon: IconType;
  name: "up" | "down";
  status: FeedbackStatus;
}

export const QuickFeedbackButton: FC<QuickFeedbackButtonProps> = ({
  name,
  handleFeedback,
  handleUndo,
  status,
  feedbackText,
  Icon,
}) => {
  const [ref, bounds] = useMeasure({ offsetSize: true });
  const isActive = name === status;

  const handleVote = useCallback(
    () => handleFeedback(name),
    [handleFeedback, name]
  );

  const handleUndoClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      handleUndo();
    },
    [handleUndo]
  );

  return (
    <motion.div
      animate={{
        height: bounds.height > 0 ? bounds.height : "auto",
        opacity: 1,
        width: bounds.width > 0 ? bounds.width : "auto",
      }}
      className="relative overflow-hidden rounded-full bg-[#F3EFE9] will-change-transform dark:border-neutral-800 dark:bg-neutral-900"
      layout="position"
    >
      <motion.div
        className={cn(
          "flex w-fit items-center justify-center gap-1 px-12 py-3",
          isActive && "px-4.5 py-3.5"
        )}
        ref={ref}
      >
        <motion.button
          className={cn(
            "ml-1 flex shrink-0 items-center justify-center rounded-full",
            isActive && "pointer-events-none"
          )}
          layout
          onClick={handleVote}
        >
          <Icon className="size-8 text-[#020200de] dark:text-neutral-100" />
        </motion.button>

        <AnimatePresence initial={false} mode="popLayout">
          {isActive && (
            <motion.div
              animate={{ opacity: 1, x: 0 }}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap"
              exit={{ opacity: 0, x: 20 }}
              initial={{ opacity: 0, x: 20 }}
            >
              <span className="ml-1 font-bold text-[#020200] text-sm tracking-wide sm:ml-2 sm:text-lg dark:text-neutral-100">
                {feedbackText}
              </span>

              <button
                className="flex shrink-0 items-center gap-1 rounded-full bg-[#E0DCD4] px-3 py-2 font-bold text-[#020200] text-xs transition hover:bg-[#d6d2ca] active:scale-95 sm:text-base dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
                onClick={handleUndoClick}
                type="button"
              >
                <Undo2 className="sm:h-5 sm:w-5" size={16} strokeWidth={2.5} />
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
