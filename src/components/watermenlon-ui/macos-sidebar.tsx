"use client";

import { PlusSignIcon, SidebarLeftIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useCallback, useState } from "react";

export interface MacOSSidebarProps {
  children?: ReactNode;
  className?: string;
  defaultOpen?: boolean;
  initialSelectedIndex?: number;
  items: string[];
}

export function MacOSSidebar({
  items,
  defaultOpen = true,
  initialSelectedIndex = 0,
  children,
  className = "",
}: MacOSSidebarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] =
    useState<number>(initialSelectedIndex);
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  const toggleOpen = useCallback(() => setIsOpen((open) => !open), []);
  const clearHover = useCallback(() => setHoveredIndex(null), []);

  return (
    <div
      className={`relative flex w-full overflow-hidden rounded-3xl bg-neutral-200 p-3 sm:min-w-[480px] dark:bg-neutral-900 ${className}`}
    >
      <motion.div
        animate={{
          width: isOpen ? 240 : 64,
        }}
        className={`flex shrink-0 flex-col items-start rounded-2xl p-2 transition-colors duration-900 ease-out ${
          isOpen ? "bg-neutral-100 dark:bg-neutral-800" : "bg-transparent"
        }`}
        transition={{ bounce: 0.4, duration: 0.8, type: "spring" }}
      >
        <div
          className={`flex w-full items-center ${
            isOpen ? "justify-end gap-4" : "justify-center"
          } shrink-0 p-2 text-neutral-700 dark:text-neutral-300`}
        >
          <AnimatePresence>
            {isOpen ? (
              <motion.div
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                initial={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <HugeiconsIcon
                  className="size-5 cursor-pointer"
                  icon={PlusSignIcon}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
          <motion.div
            className="flex shrink-0 items-center justify-center"
            layout
          >
            <button
              aria-expanded={isOpen}
              aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
              className="flex size-5 items-center justify-center"
              onClick={toggleOpen}
              type="button"
            >
              <HugeiconsIcon className="size-5" icon={SidebarLeftIcon} />
            </button>
          </motion.div>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              animate={{ filter: "blur(0px)", opacity: 1 }}
              className="relative z-10 mt-4 flex w-full flex-col gap-2 whitespace-nowrap"
              exit={{ filter: "blur(4px)", opacity: 0 }}
              initial={{ filter: "blur(4px)", opacity: 0 }}
              onMouseLeave={clearHover}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {items.map((item, index) => (
                <SidebarItem
                  index={index}
                  isHovered={hoveredIndex === index}
                  isSelected={selectedIndex === index}
                  key={item}
                  label={item}
                  onHover={setHoveredIndex}
                  onSelect={setSelectedIndex}
                />
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>

      <div className="z-0 h-full min-h-full w-full flex-1 overflow-y-auto pl-4 lg:pl-8">
        {children}
      </div>
    </div>
  );
}

interface SidebarItemProps {
  index: number;
  isHovered: boolean;
  isSelected: boolean;
  label: string;
  onHover: (index: number) => void;
  onSelect: (index: number) => void;
}

function SidebarItem({
  index,
  isHovered,
  isSelected,
  label,
  onHover,
  onSelect,
}: SidebarItemProps) {
  const handleSelect = useCallback(() => onSelect(index), [index, onSelect]);
  const handleHover = useCallback(() => onHover(index), [index, onHover]);

  return (
    <button
      aria-current={isSelected ? "true" : undefined}
      className="relative block w-full text-left"
      onClick={handleSelect}
      onFocus={handleHover}
      onMouseEnter={handleHover}
      type="button"
    >
      <AnimatePresence>
        {isSelected ? (
          <motion.span
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-0 rounded-md bg-neutral-200 dark:bg-neutral-700"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
        ) : null}
      </AnimatePresence>
      <span
        className={`relative z-10 block px-5 py-3 tracking-tight ${
          isSelected
            ? "font-medium text-neutral-900 dark:text-neutral-100"
            : "text-neutral-700 dark:text-neutral-200/50"
        }`}
      >
        {label}
      </span>
      <AnimatePresence>
        {isHovered && !isSelected ? (
          <motion.span
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-0 rounded-md bg-neutral-200/50 dark:bg-neutral-900/50"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            layoutId="sidebar-hover-bg"
            transition={{ damping: 30, stiffness: 350, type: "spring" }}
          />
        ) : null}
      </AnimatePresence>
    </button>
  );
}
