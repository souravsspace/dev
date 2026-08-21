"use client";

import { Copy, MoreHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useCallback, useEffect, useState } from "react";

/* --- Types --- */
export interface CarouselCard {
  color: string;
  icon: React.ElementType;
  id: string;
  title: string;
  value: string;
}

interface MinimalCarouselProps {
  cards: CarouselCard[];
  onCopyClick?: (card: CarouselCard) => void;
  onCustomizeClick?: (card: CarouselCard) => void;
}

export const MinimalCarousel: React.FC<MinimalCarouselProps> = ({
  cards,
  onCopyClick,
  onCustomizeClick,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeCard = cards.find((c) => c.id === activeId);
  const secondaryCards = cards.filter((c) => c.id !== activeId);

  const collapse = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (!activeId) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveId(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  return (
    <div className="flex min-h-full w-full items-center justify-center bg-transparent">
      <div className="flex w-full select-none flex-col items-center justify-center px-3 font-sans sm:px-4">
        {/* Container  */}
        <div className="w-full max-w-105">
          <motion.div className="flex flex-col gap-3" layout>
            {/* Expanded Card */}
            <AnimatePresence mode="popLayout">
              {activeCard ? (
                <ExpandedCard
                  card={activeCard}
                  key={activeCard.id}
                  onCollapse={collapse}
                  onCopyClick={onCopyClick}
                  onCustomizeClick={onCustomizeClick}
                />
              ) : null}
            </AnimatePresence>

            {/* Grid Layout */}
            <motion.div
              className={`grid gap-2 transition-all duration-500 sm:gap-3 ${
                activeId ? "grid-cols-3" : "grid-cols-2"
              }`}
              layout
            >
              {(activeId ? secondaryCards : cards).map((card) => (
                <GridCard
                  card={card}
                  isCompact={Boolean(activeId)}
                  key={card.id}
                  onExpand={setActiveId}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

interface ExpandedCardProps {
  card: CarouselCard;
  onCollapse: () => void;
  onCopyClick?: (card: CarouselCard) => void;
  onCustomizeClick?: (card: CarouselCard) => void;
}

function ExpandedCard({
  card,
  onCollapse,
  onCopyClick,
  onCustomizeClick,
}: ExpandedCardProps) {
  const handleCopy = useCallback(
    () => onCopyClick?.(card),
    [card, onCopyClick]
  );
  const handleCustomize = useCallback(
    () => onCustomizeClick?.(card),
    [card, onCustomizeClick]
  );

  return (
    <motion.div
      className={`relative flex min-h-42.5 w-full flex-col justify-between rounded-[28px] p-4 text-white shadow-2xl sm:h-48 sm:rounded-[32px] sm:p-5 ${card.color}`}
      layoutId={card.id}
      transition={{ bounce: 0.2, duration: 0.6, type: "spring" }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11">
          <card.icon className="sm:h-11 sm:w-11" size={38} />
        </div>

        <div className="flex items-center gap-1.5">
          <motion.button
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-3 py-1.5 font-bold text-xs backdrop-blur-md transition-colors hover:bg-white/20 sm:px-4 sm:py-2 sm:text-base"
            initial={{ opacity: 0, scale: 0.8 }}
            onClick={handleCopy}
            type="button"
          >
            Copy <span className="xs:inline hidden">Address</span>{" "}
            <Copy size={16} />
          </motion.button>

          <button
            aria-label={`Collapse ${card.title}`}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20"
            onClick={onCollapse}
            type="button"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="mr-2 overflow-hidden">
          <h3 className="truncate font-semibold text-xl leading-tight opacity-90 sm:text-2xl">
            {card.title}
          </h3>
          <p className="truncate font-semibold text-lg tracking-tight opacity-60 sm:text-xl">
            {card.value}
          </p>
        </div>

        <button
          className="shrink-0 rounded-full bg-white/30 px-3 py-1 font-bold text-sm backdrop-blur-md transition-colors hover:bg-white/40 sm:px-4 sm:py-1.5 sm:text-base"
          onClick={handleCustomize}
          type="button"
        >
          Edit
        </button>
      </div>
    </motion.div>
  );
}

interface GridCardProps {
  card: CarouselCard;
  isCompact: boolean;
  onExpand: (id: string) => void;
}

function GridCard({ card, isCompact, onExpand }: GridCardProps) {
  const handleExpand = useCallback(
    () => onExpand(card.id),
    [card.id, onExpand]
  );
  const textSize = isCompact
    ? "text-[10px] sm:text-xs"
    : "text-sm sm:text-base";

  return (
    <motion.button
      className={`relative flex cursor-pointer flex-col justify-between rounded-[22px] p-3 text-left text-white shadow-lg sm:rounded-[28px] sm:p-4 ${card.color} ${
        isCompact ? "h-24 sm:h-28" : "h-28 sm:h-32"
      }`}
      layoutId={card.id}
      onClick={handleExpand}
      transition={{ bounce: 0.2, duration: 0.6, type: "spring" }}
      type="button"
    >
      <div className="flex w-full items-start justify-between">
        <card.icon className="shrink-0" size={isCompact ? 20 : 28} />
        <div className="rounded-full bg-white/10 p-1 transition-colors sm:p-1.5">
          <MoreHorizontal size={16} />
        </div>
      </div>

      <div className="mt-1 w-full overflow-hidden">
        <h4
          className={`${textSize} truncate font-medium leading-tight opacity-90`}
        >
          {card.title}
        </h4>
        <p className={`${textSize} truncate font-semibold text-white/60`}>
          {card.value}
        </p>
      </div>
    </motion.button>
  );
}
