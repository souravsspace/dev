import { Flag01Icon, Settings03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Check, ChevronDown, MoreHorizontal } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type React from "react";
import { useCallback, useState } from "react";
import { BiSolidHourglassBottom } from "react-icons/bi";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

// --- Types ---
export interface Subtask {
  completed: boolean;
  id: string;
  title: string;
}

export interface Assignee {
  avatar: string;
  color: string;
  name: string;
}

export interface TaskData {
  assignees: Assignee[];
  completedCount: number;
  priority: string;
  progress: number;
  status: string;
  subtasks: Subtask[];
  title: string;
  totalCount: number;
}

interface Props {
  data: TaskData;
}

export const TaskWidget: React.FC<Props> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = useCallback(() => setIsOpen((open) => !open), []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsOpen((open) => !open);
    }
  }, []);

  const Transition = {
    duration: 0.3,
    ease: [0.25, 0.1, 0.25, 1],
  } as const;

  return (
    <LayoutGroup>
      <motion.div
        aria-expanded={isOpen}
        className={`relative w-full cursor-pointer select-none overflow-hidden border-2 border-neutral-100 bg-white shadow-xl transition-colors sm:w-[440px] dark:border-neutral-800 dark:bg-neutral-950 ${
          isOpen
            ? "rounded-[24px] p-5 sm:rounded-[26px] sm:p-[22px]"
            : "rounded-[20px] p-3 sm:p-[12px]"
        }`}
        initial={false}
        layout
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        transition={Transition}
      >
        {/* --- Header Section --- */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <motion.div
            className={`flex items-center gap-2 ${isOpen ? "bg-transparent" : "bg-neutral-50 dark:bg-neutral-900"} rounded-lg py-0.5 pr-2 pl-1.5 transition-colors sm:pr-2 sm:pl-1.5`}
            layout="position"
            transition={Transition}
          >
            <motion.div
              className={`my-0.5 flex items-center justify-center rounded-lg border-[1.7px] border-neutral-200 bg-white transition-colors dark:border-neutral-700 dark:bg-neutral-900 ${isOpen ? "h-10 w-10 sm:h-12 sm:w-12" : "size-7 sm:size-8"}`}
              layout
              transition={Transition}
            >
              <HugeiconsIcon
                className="text-neutral-400 sm:hidden dark:text-neutral-500"
                icon={Settings03Icon}
                size={isOpen ? 20 : 15}
                strokeWidth={1.5}
              />
              <HugeiconsIcon
                className="hidden text-neutral-400 sm:block dark:text-neutral-500"
                icon={Settings03Icon}
                size={isOpen ? 24 : 17}
                strokeWidth={1.5}
              />
            </motion.div>
            <motion.h2
              className={`origin-left font-sans font-semibold text-neutral-800 transition-colors dark:text-neutral-100 ${isOpen ? "text-xl sm:text-3xl" : "whitespace-nowrap text-sm sm:text-base"}`}
              layout
              transition={Transition}
            >
              {data.title}
            </motion.h2>
          </motion.div>

          <AnimatePresence initial={false} mode="popLayout">
            {isOpen ? (
              <motion.button
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-md border-2 border-neutral-100 bg-white p-1.5 px-1.5 text-black transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                exit={{ opacity: 0, scale: 0.8 }}
                initial={{ opacity: 0, scale: 0.8 }}
                key="more-btn"
                transition={{ duration: 0.15 }}
              >
                <MoreHorizontal size={22} />
              </motion.button>
            ) : (
              <motion.div
                animate={{ opacity: 1, scale: 1, x: 0 }}
                className="flex items-center gap-3"
                exit={{ opacity: 0, scale: 0.9, x: 10 }}
                initial={{ opacity: 0, scale: 0.9, x: 10 }}
                key="collapsed-progress"
                transition={{ duration: 0.15 }}
              >
                <motion.div
                  className="relative h-2 w-16 overflow-hidden rounded-full bg-neutral-100 transition-colors sm:w-32 dark:bg-neutral-700"
                  layoutId="progress-container"
                >
                  <motion.div
                    className="relative h-full overflow-hidden rounded-full bg-green-500"
                    layoutId="progress-fill"
                    style={{ width: `${data.progress}%` }}
                  >
                    <motion.div
                      animate={{ x: "100%" }}
                      className="absolute inset-0 h-full w-full"
                      initial={{ x: "-100%" }}
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "linear",
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    />
                  </motion.div>
                </motion.div>
                <motion.span
                  className="font-medium text-neutral-500 text-xs transition-colors sm:text-base dark:text-neutral-400"
                  layoutId="progress-text"
                >
                  {data.progress}%
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- Collapsed Sub-Header --- */}
        <AnimatePresence mode="popLayout">
          {isOpen ? null : (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center justify-between px-1"
              exit={{ opacity: 0, y: 5 }}
              initial={{ opacity: 0, y: 5 }}
              layout
              transition={{ duration: 0.15 }}
            >
              <div className="flex items-center gap-3 font-medium text-xs sm:gap-4 sm:text-sm">
                <div className="flex items-center gap-1 text-neutral-500 sm:gap-1.5 dark:text-neutral-400">
                  <motion.div
                    className="flex items-center"
                    layoutId="priority-icon"
                  >
                    <HugeiconsIcon
                      className="sm:hidden"
                      color="currentColor"
                      fill="currentColor"
                      icon={Flag01Icon}
                      size={18}
                      strokeWidth={1.5}
                    />
                    <HugeiconsIcon
                      className="hidden sm:block"
                      color="currentColor"
                      fill="currentColor"
                      icon={Flag01Icon}
                      size={22}
                      strokeWidth={1.5}
                    />
                  </motion.div>
                  <motion.span layoutId="priority-text">
                    {data.priority}
                  </motion.span>
                </div>
                <div className="flex items-center gap-1 text-neutral-500 sm:gap-1.5 dark:text-neutral-400">
                  <motion.div
                    className="flex items-center"
                    layoutId="status-icon"
                  >
                    <BiSolidHourglassBottom className="h-4 w-4 text-neutral-400 sm:h-[22px] sm:w-[22px]" />
                  </motion.div>
                  <motion.span layoutId="status-text">
                    {data.status}
                  </motion.span>
                </div>
              </div>
              <div className="flex -space-x-2">
                {data.assignees.map((u) => (
                  <motion.img
                    alt={u.name}
                    className="h-7 w-7 rounded-full border-2 border-neutral-200 shadow-lg sm:h-8 sm:w-8 dark:border-neutral-700"
                    height={32}
                    key={u.name}
                    layoutId={`avatar-${u.name}`}
                    src={u.avatar}
                    width={32}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Expanded Content --- */}
        <AnimatePresence mode="popLayout">
          {isOpen ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 origin-top"
              exit={{ opacity: 0, transition: { duration: 0.1 }, y: -20 }}
              initial={{ opacity: 0, y: -20 }}
              layout
              transition={{ ...Transition, delay: 0.05 }}
            >
              {/* Progress Bar Container */}
              <div className="mb-7 flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-neutral-200 bg-neutral-50/50 px-2 py-1 transition-colors sm:gap-2 sm:px-2.5 sm:py-1.5 dark:border-neutral-700 dark:bg-neutral-800/50">
                <div className="flex h-5 w-5 items-center justify-center rounded-full">
                  <IoIosCheckmarkCircleOutline
                    className="text-neutral-300 dark:text-neutral-600"
                    size={24}
                  />
                </div>
                <span className="font-semibold text-neutral-400 text-sm dark:text-neutral-500">
                  <span className="text-neutral-400 dark:text-neutral-500">
                    {data.completedCount}
                  </span>{" "}
                  of {data.totalCount}
                </span>
                <motion.div
                  className="mx-1 h-2 w-20 rounded-full bg-neutral-100 transition-colors sm:w-28 dark:bg-neutral-700"
                  layoutId="progress-container"
                >
                  <motion.div
                    className="relative h-full overflow-hidden rounded-full bg-green-500"
                    layoutId="progress-fill"
                    style={{ width: `${data.progress}%` }}
                  >
                    <motion.div
                      animate={{ x: "100%" }}
                      className="absolute inset-0 h-full w-full"
                      initial={{ x: "-100%" }}
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "linear",
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    />
                  </motion.div>
                </motion.div>
                <motion.span
                  className="font-semibold text-neutral-600 text-sm dark:text-neutral-200"
                  layoutId="progress-text"
                >
                  {data.progress}%
                </motion.span>
              </div>

              {/* Subtasks */}
              <div className="relative mb-8 ml-6 flex flex-col gap-5">
                <motion.div
                  animate={{ scaleY: 1 }}
                  className="absolute top-0 bottom-4 left-0 w-[1.7px] origin-top bg-neutral-300 transition-colors dark:bg-neutral-700"
                  initial={{ scaleY: 0 }}
                />
                {data.subtasks.map((task, idx) => (
                  <motion.div
                    animate={{ opacity: 1, x: 0 }}
                    className="relative flex items-center pl-8"
                    initial={{ opacity: 0, x: -10 }}
                    key={task.id}
                    transition={{ delay: 0.1 + idx * 0.03 }}
                  >
                    <div className="absolute top-[-10px] left-0 h-[30px] w-4 rounded-bl-xl border-neutral-300 border-b-[1.7px] border-l-[1.7px] transition-colors sm:w-5 dark:border-neutral-700" />
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-[1.7px] transition-colors ${task.completed ? "border-neutral-600 bg-neutral-600 dark:border-neutral-200 dark:bg-neutral-200" : "border-neutral-300 bg-white dark:border-neutral-600 dark:bg-transparent"}`}
                    >
                      {task.completed ? (
                        <Check
                          className="text-white dark:text-black"
                          size={12}
                          strokeWidth={3}
                        />
                      ) : null}
                    </div>
                    <span
                      className={`ml-3 font-medium text-base transition-colors ${task.completed ? "text-neutral-400 dark:text-neutral-500" : "text-neutral-500 dark:text-neutral-300"}`}
                    >
                      {task.title}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Priority & Status */}
              <div className="mb-6 space-y-4">
                {[
                  {
                    badge:
                      "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",
                    chevron: "text-red-700 dark:text-red-400",
                    chevronWrap: "bg-red-50 dark:bg-neutral-900",
                    icon: (
                      <HugeiconsIcon
                        className="text-neutral-400"
                        icon={Flag01Icon}
                        size={22}
                        strokeWidth={1.5}
                      />
                    ),
                    label: "Priority",
                    layoutId: "priority",
                    val: data.priority,
                  },
                  {
                    badge:
                      "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
                    chevron: "text-amber-700 dark:text-amber-300",
                    chevronWrap: "bg-amber-50 dark:bg-neutral-900",
                    icon: (
                      <BiSolidHourglassBottom
                        className="text-neutral-400"
                        size={22}
                      />
                    ),
                    label: "Status",
                    layoutId: "status",
                    val: data.status,
                  },
                ].map((item) => (
                  <motion.div
                    className="flex items-center gap-4 px-1 font-medium sm:gap-8"
                    key={item.layoutId}
                  >
                    <div className="flex min-w-[80px] items-center gap-3 text-neutral-600 transition-colors sm:min-w-[100px] dark:text-neutral-200">
                      <motion.div
                        className="flex items-center"
                        layoutId={`${item.layoutId}-icon`}
                      >
                        {item.icon}
                      </motion.div>
                      {item.label}
                    </div>
                    <div
                      className={`${item.badge} flex items-center gap-2 rounded-lg px-3 py-1 font-bold text-sm opacity-85 transition-colors`}
                    >
                      <motion.span layoutId={`${item.layoutId}-text`}>
                        {item.val}
                      </motion.span>
                      <span
                        className={`${item.chevronWrap} flex items-center justify-center rounded-sm border-0.5 p-px transition-colors`}
                      >
                        <ChevronDown
                          className={item.chevron}
                          size={16}
                          strokeWidth={2}
                        />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Assignees */}
              <div className="flex flex-wrap gap-2">
                {data.assignees.map((user) => (
                  <motion.div
                    className="flex items-center gap-2 rounded-full border-[1.58px] border-neutral-200 py-1 pr-4 pl-1.5 shadow-sm transition-colors dark:border-neutral-700 dark:bg-neutral-800"
                    key={user.name}
                  >
                    <motion.img
                      alt={user.name}
                      className="h-7 w-7 rounded-full object-cover"
                      height={28}
                      layoutId={`avatar-${user.name}`}
                      src={user.avatar}
                      width={28}
                    />
                    <span className="font-semibold text-neutral-500 text-sm transition-colors dark:text-neutral-200">
                      {user.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
};
