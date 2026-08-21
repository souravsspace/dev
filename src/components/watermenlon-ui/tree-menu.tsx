"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { type FC, useCallback, useRef, useState } from "react";
import { TbArrowBackUp } from "react-icons/tb";

export interface MenuItem {
  children?: MenuItem[];
  id: string;
  label: string;
}

interface TreeMenuProps {
  menuData?: MenuItem[];
  onSelect?: (item: MenuItem) => void;
}

export const TreeMenu: FC<TreeMenuProps> = ({ menuData = [], onSelect }) => {
  const [path, setPath] = useState<MenuItem[]>([]);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const clickedIndexRef = useRef<number | null>(null);

  const currentItems =
    path.length === 0 ? menuData : (path.at(-1)?.children ?? []);

  const handleNavigateForward = useCallback(
    (item: MenuItem, index: number) => {
      if (item.children?.length) {
        clickedIndexRef.current = index;
        setPath((prev) => [...prev, item]);
        setActiveItemId(null); // Clear selection when navigating deeper
      } else {
        setActiveItemId(item.id);
        onSelect?.(item);
      }
    },
    [onSelect]
  );

  const handleNavigateBack = useCallback((index: number) => {
    clickedIndexRef.current = null;
    setPath((prev) => prev.slice(0, index));
  }, []);

  const containerVariants: Variants = {
    animate: { opacity: 1, transition: { staggerChildren: 0.05 } },
    exit: {},
    initial: { opacity: 0 },
  };

  const itemVariants: Variants = {
    animate: { opacity: 1, y: 0 },
    exit: (index: number) => {
      const clicked = clickedIndexRef.current;
      if (clicked !== null) {
        if (index < clicked) {
          return {
            opacity: 0,
            transition: { duration: 0.3, ease: "easeOut" },
            y: -100,
          };
        }
        if (index > clicked) {
          return {
            opacity: 0,
            transition: { duration: 0.3, ease: "easeOut" },
            y: 100,
          };
        }
        return { opacity: 0, transition: { duration: 0.2 } };
      }
      return { opacity: 0, transition: { duration: 0.2 }, y: -10 };
    },
    initial: { opacity: 0, y: 15 },
  };

  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center overflow-x-hidden bg-transparent pt-12 pb-20 transition-colors duration-300">
      <div className="flex min-h-100 w-full max-w-lg flex-col px-6 sm:px-10">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-col items-start space-y-1">
          <AnimatePresence mode="popLayout">
            {path.map((item, idx) => (
              <BreadcrumbButton
                index={idx}
                item={item}
                key={`path-${item.id}`}
                onNavigateBack={handleNavigateBack}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Menu List */}
        <div className="relative">
          <AnimatePresence mode="popLayout">
            <motion.ul
              animate="animate"
              className="flex w-full flex-col items-start space-y-1"
              exit="exit"
              initial="initial"
              key={path.at(-1)?.id ?? "root"}
              style={{ paddingLeft: `${path.length * 16}px` }}
              variants={containerVariants}
            >
              {currentItems.map((item, index) => (
                <MenuRow
                  index={index}
                  isActive={activeItemId === item.id}
                  item={item}
                  key={item.id}
                  onNavigateForward={handleNavigateForward}
                  variants={itemVariants}
                />
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

interface BreadcrumbButtonProps {
  index: number;
  item: MenuItem;
  onNavigateBack: (index: number) => void;
}

function BreadcrumbButton({
  index,
  item,
  onNavigateBack,
}: BreadcrumbButtonProps) {
  const handleClick = useCallback(
    () => onNavigateBack(index),
    [index, onNavigateBack]
  );

  return (
    <motion.button
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2 rounded-lg px-2 py-1 font-semibold text-neutral-400 text-xl transition-colors hover:bg-neutral-100 sm:text-2xl dark:text-neutral-500 dark:hover:bg-neutral-800"
      exit={{ opacity: 0, transition: { duration: 0.4 }, x: -5 }}
      initial={{ opacity: 0, x: -10 }}
      layout="position"
      onClick={handleClick}
      style={{ marginLeft: `${index * 12}px` }}
      type="button"
    >
      <TbArrowBackUp size={20} />
      <motion.span
        className="inline-block max-w-50 truncate sm:max-w-xs"
        layoutId={`name-${item.id}`}
      >
        {item.label}
      </motion.span>
    </motion.button>
  );
}

interface MenuRowProps {
  index: number;
  isActive: boolean;
  item: MenuItem;
  onNavigateForward: (item: MenuItem, index: number) => void;
  variants: Variants;
}

function MenuRow({
  index,
  isActive,
  item,
  onNavigateForward,
  variants,
}: MenuRowProps) {
  const hasChildren = Boolean(item.children?.length);
  const handleClick = useCallback(
    () => onNavigateForward(item, index),
    [index, item, onNavigateForward]
  );

  let tone =
    "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800/50 dark:hover:text-neutral-200";
  if (hasChildren) {
    tone =
      "text-neutral-900 hover:bg-neutral-100 hover:text-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:hover:text-neutral-300";
  } else if (isActive) {
    tone =
      "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100";
  }

  return (
    <motion.li className="w-full" custom={index} variants={variants}>
      <button
        aria-current={isActive ? "true" : undefined}
        aria-expanded={hasChildren ? false : undefined}
        className={`group w-full rounded-xl px-4 py-3 text-left font-semibold text-xl transition-all duration-200 sm:text-2xl ${tone}`}
        onClick={handleClick}
        type="button"
      >
        <motion.span
          className="inline-block"
          layoutId={hasChildren ? `name-${item.id}` : undefined}
        >
          {item.label}
        </motion.span>
      </button>
    </motion.li>
  );
}
