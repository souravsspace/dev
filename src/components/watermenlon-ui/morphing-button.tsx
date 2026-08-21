import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaBell } from "react-icons/fa6";

interface MorphingButtonProps {
  buttonText?: string;
  className?: string;
  onSubmit?: (email: string) => void;
  placeholder?: string;
}

export const MorphingButton: React.FC<MorphingButtonProps> = ({
  buttonText = "Notify Me",
  placeholder = "Email",
  onSubmit,
  className = "",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current?.contains(event.target as Node) === false) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const submit = useCallback(() => {
    if (!email) {
      return;
    }
    onSubmit?.(email);
    setIsExpanded(false);
    setEmail("");
  }, [email, onSubmit]);

  const handleToggle = useCallback(
    (e: React.MouseEvent) => {
      if (isExpanded) {
        submit();
        return;
      }
      e.stopPropagation();
      setIsExpanded(true);
    },
    [isExpanded, submit]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    []
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        submit();
      }
    },
    [submit]
  );

  const springConfig = {
    damping: 18,
    mass: 1.1,
    stiffness: 240,
    type: "spring",
  } as const;

  return (
    <div className="flex w-full flex-col items-center justify-center gap-12 p-8 transition-colors duration-500">
      <div
        className={`flex items-center justify-center will-change-transform ${className}`}
      >
        <motion.div
          className={`relative flex items-center overflow-hidden border-[#e7e6e6a6] border-[1.1px] transition-colors duration-300 dark:border-white/5 ${
            isExpanded
              ? "w-84 bg-[#F4F4F4] p-1 shadow-sm dark:bg-[#1C1C1E] dark:shadow-xl"
              : "w-auto bg-[#F4F4F4] p-0 dark:bg-[#1C1C1E]"
          }`}
          layout
          ref={containerRef}
          style={{ borderRadius: 32 }}
          transition={springConfig}
        >
          <AnimatePresence mode="popLayout">
            {isExpanded ? (
              <motion.div
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-1 items-center px-4"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0, x: -10 }}
                key="input-container"
                transition={{ ...springConfig }}
              >
                <motion.input
                  className="w-full bg-transparent font-semibold text-[#18181B] text-xl placeholder-[#A1A1AA] outline-none transition-colors dark:text-[#fefefe] dark:placeholder-[#B2B2B2]"
                  layout
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  ref={inputRef}
                  type="email"
                  value={email}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          <motion.button
            className={`relative flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-bold transition-colors duration-300 ${
              isExpanded
                ? "bg-[#FEFEFE] px-5 py-3 text-black shadow-sm hover:bg-[#fafafa] dark:bg-[#2C2C2E] dark:text-white dark:shadow-lg dark:hover:bg-[#3A3A3C]"
                : "bg-[#F4F4F4] px-6 py-4 text-black hover:bg-[#ebeaea] dark:bg-[#1C1C1E] dark:text-white dark:hover:bg-[#252529]"
            }`}
            layout
            onClick={handleToggle}
            transition={springConfig}
          >
            <AnimatePresence initial={false} mode="popLayout">
              {isExpanded ? null : (
                <motion.span
                  animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
                  className="origin-right"
                  exit={{ filter: "blur(4px)", opacity: 0, scale: 0 }}
                  initial={{ filter: "blur(4px)", opacity: 0, scale: 0 }}
                  key="bell-icon"
                  layout
                  transition={springConfig}
                >
                  <FaBell className="h-6 w-6 text-black/90 dark:text-[#fefefe]" />
                </motion.span>
              )}
            </AnimatePresence>

            <motion.span className="text-xl tracking-tight" layout="position">
              {buttonText}
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
