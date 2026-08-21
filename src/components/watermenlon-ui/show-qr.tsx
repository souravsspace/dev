"use client";

import { Link, X } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Transition,
} from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { IoQrCodeOutline } from "react-icons/io5";
import useMeasure from "react-use-measure";

interface ShowQrProps {
  buttonLabel?: string;
  onCopy?: () => void;
  value: string;
}

export const ShowQr = ({
  value,
  buttonLabel = "Show QR Code",
  onCopy,
}: ShowQrProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const [ref, bounds] = useMeasure();

  useEffect(() => {
    if (isCopied) {
      const t = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(t);
    }
  }, [isCopied]);

  const springConfig: Transition = {
    bounce: 0.25,
    type: "spring",
    visualDuration: 0.35,
  };

  const collapsedTransition: Transition = {
    bounce: 0.15,
    type: "spring",
    visualDuration: 0.35,
  };

  return (
    <div className="flex w-full items-center justify-center overflow-hidden">
      <MotionConfig
        transition={isExpanded ? springConfig : collapsedTransition}
      >
        <motion.div
          animate={{
            height: isExpanded ? bounds.height : 48,
            width: isExpanded ? 250 : 180,
          }}
          className="overflow-hidden rounded-[32px] bg-[#F4F4F9] dark:bg-[#1C1C1E]"
          initial={{
            width: 180,
          }}
        >
          <div className="" ref={ref}>
            <AnimatePresence initial={false} mode="popLayout">
              {isExpanded ? (
                <motion.div
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-2 p-4 text-neutral-900 dark:text-white"
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: 0.2,
                      ease: "easeOut",
                    },
                  }}
                  initial={{ opacity: 0 }}
                  key="expanded"
                >
                  <motion.div
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="flex h-[220px] w-[220px] items-center justify-center rounded-3xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-[#0B0B0E]"
                    initial={{ opacity: 0, scale: 1.2, y: 60 }}
                  >
                    <QRCodeSVG
                      bgColor="transparent"
                      className="h-full w-full text-black dark:text-white"
                      fgColor="currentColor"
                      level="H"
                      size={200}
                      value={value}
                    />
                  </motion.div>

                  <div className="flex w-full items-center gap-2">
                    <motion.div
                      className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full border border-gray-200 bg-white p-2 font-medium text-lg dark:border-white/10 dark:bg-neutral-950"
                      layout
                      onClick={() => {
                        navigator.clipboard.writeText(value);
                        setIsCopied(true);
                        onCopy?.();
                      }}
                    >
                      <motion.div layout>
                        <Link />
                      </motion.div>
                      <AnimatedText
                        from="Copy"
                        isCopied={isCopied}
                        to="Copied"
                      />
                      <motion.span layout>Link</motion.span>
                    </motion.div>

                    <div
                      className="flex cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white p-2 dark:border-white/10 dark:bg-neutral-950"
                      onClick={() => {
                        setIsExpanded(false);
                        setIsCopied(false);
                      }}
                    >
                      <X />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  className="flex cursor-pointer items-center justify-center gap-1 px-4 py-3 font-medium text-neutral-900 dark:text-white"
                  exit={{ filter: "blur(4px)", opacity: 0 }}
                  initial={{ filter: "blur(4px)", opacity: 0 }}
                  key="collapsed"
                  onClick={() => setIsExpanded(true)}
                >
                  <IoQrCodeOutline className="size-6" />
                  <span>{buttonLabel}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </MotionConfig>
    </div>
  );
};

const AnimatedText = ({
  from,
  to,
  isCopied,
}: {
  from: string;
  to: string;
  isCopied: boolean;
}) => {
  const activeText = isCopied ? to : from;

  return (
    <div className="flex text-lg tracking-tight will-change-transform">
      <AnimatePresence initial={false} mode="popLayout">
        {activeText.split("").map((char, index) => {
          const displayChar = char === " " ? "\u00A0" : char;

          return (
            <motion.span
              animate={{
                opacity: 1,
                scale: 1,
                transition: {
                  damping: 20,
                  delay: 0.03 * index,
                  stiffness: 200,
                  type: "spring",
                },
                y: 0,
              }}
              exit={{ opacity: 0, scale: 0.7, y: -5 }}
              initial={{ opacity: 0, scale: 0.7, y: 5 }}
              key={char + index}
              layout
            >
              {displayChar}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
