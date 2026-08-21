import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import { SPRING_CONTROL } from "@/lib/motion";

/**
 * The address, as a copy button.
 *
 * Wrapped in a real mailto link so the primary action works with or without
 * clipboard access; the copy button is the enhancement, not the only path.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked or unavailable. The mailto link beside this still
      // works, so there is nothing useful to report.
    }
  }, [email]);

  return (
    <div className="inline-flex items-stretch overflow-hidden rounded-full bg-muted ring-[0.5px] ring-hairline">
      <a
        className="px-5 py-3 font-medium text-[0.9375rem] text-foreground transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
        href={`mailto:${email}`}
      >
        {email}
      </a>
      <span aria-hidden="true" className="w-px bg-hairline" />
      <button
        aria-label={copied ? "Address copied" : "Copy address"}
        className="relative flex w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]"
        onClick={handleCopy}
        type="button"
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            initial={{ opacity: 0, scale: 0.7 }}
            key={copied ? "done" : "copy"}
            transition={SPRING_CONTROL}
          >
            {copied ? <CheckMark /> : <CopyMark />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Address copied to clipboard" : ""}
      </span>
    </div>
  );
}

function CopyMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <title>Copy</title>
      <rect height="9" rx="2" width="9" x="5.5" y="5.5" />
      <path d="M10.5 3.5A2 2 0 0 0 8.5 1.5H4a2.5 2.5 0 0 0-2.5 2.5v4.5a2 2 0 0 0 2 2" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 text-live"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 16 16"
    >
      <title>Copied</title>
      <path d="m3 8.5 3.5 3.5L13 5" />
    </svg>
  );
}
