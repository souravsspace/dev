"use client";

import {
  Bold,
  Calendar,
  Check,
  ChevronDown,
  Italic,
  Link2,
  Mail,
  Maximize2,
  Minus,
  MoreHorizontal,
  Paperclip,
  Smile,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FC, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuSend } from "react-icons/lu";

// --- Types ---
export interface Attachment {
  icon: "PDF" | "IMAGE" | "DOC";
  id: string;
  name: string;
  size: string;
  type: string;
}

export interface Recipient {
  avatar: string;
  email: string;
  id: string;
  name: string;
}

export interface EmailData {
  attachments: Attachment[];
  body: string;
  from: Recipient;
  subject: string;
  to: Recipient[];
}

interface ComposeEmailCardProps {
  data: EmailData;
  onClose?: () => void;
  onSend?: (data: EmailData) => void;
}

type ActivePopover =
  | "more"
  | "emoji"
  | "attach"
  | "link"
  | "ai"
  | "schedule"
  | null;

const EMOJIS = [
  "😊",
  "👍",
  "🙌",
  "🔥",
  "💡",
  "✅",
  "🚀",
  "💼",
  "📊",
  "🎯",
  "💬",
  "🤝",
  "⭐",
  "📌",
  "🎉",
  "💪",
  "🌟",
  "📈",
  "🔑",
  "⚡",
];

const AI_SUGGESTIONS = [
  "I'd love to schedule a quick call this week to discuss further.",
  "Please let me know if you have any questions — happy to help!",
  "Looking forward to your feedback on this.",
];

const SCHEDULE_OPTIONS = [
  { label: "Tomorrow 9:00 AM", value: "tom-9am" },
  { label: "Tomorrow 2:00 PM", value: "tom-2pm" },
  { label: "Monday 10:00 AM", value: "mon-10am" },
  { label: "Monday 3:00 PM", value: "mon-3pm" },
];

export const ComposeEmailCard: FC<ComposeEmailCardProps> = ({
  data,
  onSend,
  onClose,
}) => {
  const [showToolbar, setShowToolbar] = useState(false);
  const [toolbarPos, setToolbarPos] = useState({ x: 0, y: 0 });
  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");
  const [linkInserted, setLinkInserted] = useState(false);
  const [scheduledTime, setScheduledTime] = useState<string | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [fromOpen, setFromOpen] = useState(false);
  const [selectedFrom, setSelectedFrom] = useState(data.from);
  const [safeX, setSafeX] = useState(0);

  const bodyRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLDivElement>(null);

  const springConfig = {
    damping: 32,
    mass: 1,
    stiffness: 450,
    type: "spring",
  } as const;
  const popoverAnim = {
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.96, y: 8 },
    initial: { opacity: 0, scale: 0.96, y: 8 },
    transition: { damping: 22, stiffness: 300, type: "spring" as const },
  } as const;

  const handleSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0 && bodyRef.current) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const parentRect = bodyRef.current.getBoundingClientRect();
      setToolbarPos({
        x: rect.left + rect.width / 2 - parentRect.left,
        y: rect.top - parentRect.top - 60,
      });
      setShowToolbar(true);
    } else {
      setShowToolbar(false);
    }
  };

  const getSafeToolbarX = (rawX: number) => {
    if (!(toolbarRef.current && bodyRef.current)) {
      return rawX;
    }
    const toolbarWidth = toolbarRef.current.offsetWidth;
    const containerWidth = bodyRef.current.offsetWidth;
    const padding = 12;
    const minX = padding;
    const maxX = containerWidth - toolbarWidth - padding;
    return Math.min(Math.max(rawX - toolbarWidth / 2, minX), maxX);
  };

  useLayoutEffect(() => {
    if (showToolbar) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSafeX(getSafeToolbarX(toolbarPos.x));
    }
  }, [toolbarPos, showToolbar]);

  const togglePopover = (name: ActivePopover) => {
    setActivePopover((prev) => (prev === name ? null : name));
  };

  // Close popover on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const insertEmoji = (emoji: string) => {
    if (bodyRef.current) {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (bodyRef.current.contains(range.commonAncestorContainer)) {
          range.deleteContents();
          range.insertNode(document.createTextNode(emoji));
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
          return;
        }
      }
      // fallback: append at end
      bodyRef.current.innerText += emoji;
    }
    setActivePopover(null);
  };

  const insertLink = () => {
    if (!linkUrl) {
      return;
    }
    const display = linkText || linkUrl;
    if (bodyRef.current) {
      const a = document.createElement("a");
      a.href = linkUrl.startsWith("http") ? linkUrl : `https://${linkUrl}`;
      a.textContent = display;
      a.style.color = "#6366F1";
      a.style.textDecoration = "underline";
      bodyRef.current.appendChild(document.createTextNode(" "));
      bodyRef.current.appendChild(a);
      bodyRef.current.appendChild(document.createTextNode(" "));
    }
    setLinkInserted(true);
    setTimeout(() => {
      setLinkInserted(false);
      setLinkUrl("");
      setLinkText("");
      setActivePopover(null);
    }, 1000);
  };

  const insertAISuggestion = (text: string) => {
    if (bodyRef.current) {
      bodyRef.current.innerText =
        (bodyRef.current.innerText || "").trimEnd() + "\n\n" + text;
    }
    setActivePopover(null);
  };

  const handleSchedule = (label: string) => {
    setScheduledTime(label);
    setActivePopover(null);
  };

  const handleFakeAttach = () => {
    const names = [
      "proposal.pdf",
      "design-v2.png",
      "notes.docx",
      "report.xlsx",
    ];
    const random = names[Math.floor(Math.random() * names.length)];
    if (!attachedFiles.includes(random)) {
      setAttachedFiles((p) => [...p, random]);
    }
    setActivePopover(null);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (fromRef.current && !fromRef.current.contains(e.target as Node)) {
        setFromOpen(false);
      }
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="z-10 flex max-h-[95vh] w-full flex-col overflow-hidden rounded-4xl border border-gray-200/60 bg-[#F5F5F7] text-[#374151] antialiased shadow-lg sm:max-h-[92vh] sm:rounded-[24px] lg:max-w-145 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
      initial={{ opacity: 0, scale: 0.98, y: 40 }}
      transition={{ ...springConfig, damping: 38 }}
    >
      {/* Header */}
      <div className="flex flex-none items-center justify-between bg-[#F5F5F7] py-3 pr-3 pl-4 sm:py-4 sm:pr-4 sm:pl-5 dark:bg-zinc-900">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6B5FF5] text-white sm:h-10 sm:w-10 sm:rounded-xl">
            <Mail className="sm:w-5.5" size={18} strokeWidth={1.5} />
          </div>
          <span className="font-semibold text-[#29292B] text-[14px] tracking-tight sm:text-[15px] dark:text-zinc-100">
            Compose email
          </span>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:text-black/70 sm:p-2 dark:hover:text-white/70"
            title="minimize"
          >
            <Minus size={16} />
          </button>
          <button
            className="hidden rounded-lg p-2 text-gray-400 transition-colors hover:text-black/70 sm:block dark:hover:text-white/70"
            title="Maximize"
          >
            <Maximize2 size={15} />
          </button>
          <button
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:text-black/70 sm:p-2 dark:hover:text-white/70"
            onClick={onClose}
            title="close"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="custom-scrollbar flex-1 overflow-y-auto rounded-[18px] border border-[#E5E5E5] bg-white sm:rounded-4xl dark:border-zinc-800 dark:bg-zinc-950">
        <div className="space-y-2 px-4 pt-4 pb-2 sm:px-8 sm:pt-6">
          {/* From Section */}
          <div className="flex items-center text-[13px]">
            <span className="w-12 text-gray-400 sm:w-14">From</span>
            <div className="relative" ref={fromRef}>
              <button
                className="flex max-w-50 cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-2 py-0.5 shadow-sm transition-all hover:border-gray-300 sm:max-w-none sm:px-2.5 sm:py-1 dark:border-zinc-800 dark:bg-zinc-900"
                onClick={() => setFromOpen((v) => !v)}
              >
                <img
                  alt=""
                  className="h-4 w-4 shrink-0 rounded-full object-cover sm:h-5 sm:w-5"
                  src={selectedFrom.avatar}
                />
                <span className="truncate font-medium text-gray-700 dark:text-zinc-200">
                  {selectedFrom.name}
                </span>
                <ChevronDown
                  className={`shrink-0 text-gray-400 transition-transform ${fromOpen ? "rotate-180" : ""}`}
                  size={14}
                />
              </button>
              <AnimatePresence>
                {fromOpen && (
                  <motion.div
                    {...popoverAnim}
                    className="absolute top-full left-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-gray-200 bg-white py-1.5 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    <p className="px-4 pt-1.5 pb-1 font-semibold text-[10px] text-gray-400 uppercase tracking-wider">
                      Switch account
                    </p>
                    {[
                      {
                        avatar: data.from.avatar,
                        email: data.from.email ?? "me@example.com",
                        id: data.from.id,
                        name: data.from.name,
                      },
                      {
                        avatar: data.from.avatar,
                        email: "work@company.com",
                        id: "work",
                        name: "Work",
                      },
                      {
                        avatar: data.from.avatar,
                        email: "personal@gmail.com",
                        id: "personal",
                        name: "Personal",
                      },
                    ].map((acc) => (
                      <button
                        className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-zinc-800 ${selectedFrom.name === acc.name ? "text-[#6366F1]" : "text-gray-700 dark:text-zinc-300"}`}
                        key={acc.email}
                        onClick={() => {
                          setSelectedFrom(acc);
                          setFromOpen(false);
                        }}
                      >
                        <img
                          alt=""
                          className="h-5 w-5 shrink-0 rounded-full object-cover"
                          src={acc.avatar}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-xs">
                            {acc.name}
                          </p>
                          <p className="truncate text-[10px] text-gray-400 dark:text-zinc-500">
                            {acc.email}
                          </p>
                        </div>
                        {selectedFrom.name === acc.name && (
                          <Check className="ml-auto shrink-0" size={13} />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* To Section */}
          <div className="flex items-start border-gray-100 border-b py-2 text-[13px] dark:border-zinc-800">
            <span className="mt-2 w-12 text-gray-400 sm:w-14">To</span>
            <div className="flex flex-1 flex-wrap gap-1.5 sm:gap-2">
              {data.to.map((recipient) => (
                <div
                  className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2 py-0.5 shadow-sm sm:gap-2 sm:px-2.5 sm:py-1 dark:border-zinc-800 dark:bg-zinc-900"
                  key={recipient.id}
                >
                  <img
                    alt=""
                    className="h-4 w-4 rounded-full object-cover sm:h-5 sm:w-5"
                    src={recipient.avatar}
                  />
                  <span className="font-medium text-gray-700 dark:text-zinc-200">
                    {recipient.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2.5 ml-2 flex gap-2 font-medium text-[10px] text-gray-400 sm:ml-4 sm:gap-3 sm:text-[11px]">
              <button className="transition-colors hover:text-[#6366F1]">
                CC
              </button>
              <button className="transition-colors hover:text-[#6366F1]">
                BCC
              </button>
            </div>
          </div>

          {/* Subject Section */}
          <div className="flex items-center gap-2 border-gray-100 border-b py-2 sm:gap-4 dark:border-zinc-800">
            <span className="w-12 text-[13px] text-gray-400 sm:w-14">
              Subject
            </span>
            <input
              className="flex-1 bg-transparent font-medium text-[14px] text-gray-800 outline-none sm:text-[15px] dark:text-zinc-100"
              defaultValue={data.subject}
              title="subject"
              type="text"
            />
          </div>
        </div>

        {/* Editor Area */}
        <div className="relative min-h-37.5 px-4 py-2 sm:min-h-50 sm:px-8">
          <AnimatePresence>
            {showToolbar && (
              <motion.div
                animate={{
                  left: safeX,
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                className="absolute z-60 flex origin-bottom scale-90 items-center gap-1 rounded-xl border border-gray-200 bg-white p-1 shadow-xl sm:scale-100 dark:border-zinc-800 dark:bg-zinc-900"
                exit={{ opacity: 0, scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                ref={toolbarRef}
                style={{ top: toolbarPos.y }}
                transition={springConfig}
              >
                <button className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-gray-50 px-2 py-1.5 transition-colors hover:bg-gray-100 sm:px-3 dark:bg-zinc-800 dark:hover:bg-zinc-700">
                  <Sparkles className="text-[#6366F1]" size={14} />
                  <span className="font-semibold text-[12px] text-gray-700 sm:text-[13px] dark:text-zinc-200">
                    Ask AI
                  </span>
                </button>
                <div className="mx-1 h-4 w-px bg-gray-200 dark:bg-zinc-700" />
                <button
                  className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-50 sm:p-2 dark:hover:bg-zinc-800"
                  title="bold"
                >
                  <Bold size={14} />
                </button>
                <button
                  className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-50 sm:p-2 dark:hover:bg-zinc-800"
                  title="italic"
                >
                  <Italic size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="min-h-37.5 whitespace-pre-wrap text-[14px] text-gray-700 leading-relaxed outline-none sm:text-[15px] dark:text-zinc-300"
            contentEditable
            dangerouslySetInnerHTML={{ __html: data.body }}
            onKeyUp={handleSelection}
            onMouseUp={handleSelection}
            ref={bodyRef}
          />

          {/* Attachments Section */}
          <div className="mt-6 pb-4 sm:mt-8">
            <h4 className="mb-3 font-medium text-[#A7A7A9] text-[11px] capitalize tracking-widest sm:mb-4 sm:text-[12px]">
              Attachments
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {data.attachments.map((file) => (
                <motion.div
                  className="group flex cursor-pointer items-center gap-3 rounded-2xl border-[#F1F2F8] border-[1.5px] bg-white p-2 transition-all hover:border-[#6366F1]/30 sm:rounded-[14px] dark:border-zinc-800 dark:bg-zinc-900"
                  key={file.id}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 font-bold text-[9px] text-gray-400 transition-colors group-hover:bg-[#F5F3FF] group-hover:text-[#6366F1] sm:h-11 sm:w-11 sm:text-[10px] dark:bg-zinc-800 dark:group-hover:bg-[#6366F1]/10">
                    {file.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[13px] text-gray-800 sm:text-[14px] dark:text-zinc-200">
                      {file.name}
                    </p>
                    <p className="font-normal text-[10px] text-gray-400 uppercase sm:text-[11px]">
                      {file.type} · {file.size}
                    </p>
                  </div>
                </motion.div>
              ))}
              {/* Dynamically added attachments */}
              {attachedFiles.map((fname) => (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="group flex cursor-pointer items-center gap-3 rounded-2xl border-[#6366F1]/20 border-[1.5px] bg-white p-2 transition-all hover:border-[#6366F1]/40 sm:rounded-[14px] dark:bg-zinc-900"
                  initial={{ opacity: 0, y: 4 }}
                  key={fname}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F3FF] font-bold text-[#6366F1] text-[9px] sm:h-11 sm:w-11 sm:text-[10px] dark:bg-[#6366F1]/10">
                    {fname.split(".").pop()?.toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[13px] text-gray-800 sm:text-[14px] dark:text-zinc-200">
                      {fname}
                    </p>
                    <p className="font-normal text-[#6366F1] text-[10px] sm:text-[11px]">
                      Just added
                    </p>
                  </div>
                  <button
                    className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800"
                    onClick={() =>
                      setAttachedFiles((p) => p.filter((f) => f !== fname))
                    }
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-none flex-col justify-between gap-4 border-gray-100 bg-[#F5F5F7] px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-4 dark:border-zinc-800 dark:bg-zinc-900">
        {/* Icon Toolbar with popovers */}
        <div
          className="relative flex items-center gap-0.5 text-gray-400 sm:gap-1"
          ref={popoverRef}
        >
          {/* More */}
          <div className="relative">
            <button
              className="rounded-lg p-2 transition-all hover:text-gray-600 dark:hover:text-zinc-200"
              onClick={() => togglePopover("more")}
              title="more"
            >
              <MoreHorizontal size={18} />
            </button>
            <AnimatePresence>
              {activePopover === "more" && (
                <motion.div
                  {...popoverAnim}
                  className="absolute bottom-full left-0 z-50 mb-2 w-48 overflow-hidden rounded-2xl border border-gray-200 bg-white py-1.5 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
                >
                  {[
                    { danger: true, label: "Discard draft" },
                    { danger: false, label: "Print" },
                    { danger: false, label: "Save as template" },
                    { danger: false, label: "Spell check" },
                  ].map((opt) => (
                    <button
                      className={`w-full px-4 py-2 text-left text-[13px] transition-colors ${
                        opt.danger
                          ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                          : "text-gray-700 hover:bg-gray-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      }`}
                      key={opt.label}
                      onClick={() => setActivePopover(null)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Emoji */}
          <div className="relative">
            <button
              className="rounded-lg p-2 transition-all hover:text-gray-600 dark:hover:text-zinc-200"
              onClick={() => togglePopover("emoji")}
              title="emoji"
            >
              <Smile size={18} />
            </button>
            <AnimatePresence>
              {activePopover === "emoji" && (
                <motion.div
                  {...popoverAnim}
                  className="absolute bottom-full left-0 z-50 mb-2 w-52 rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <p className="mb-2 font-semibold text-[11px] text-gray-400 uppercase tracking-wider">
                    Emoji
                  </p>
                  <div className="grid grid-cols-5 gap-1">
                    {EMOJIS.map((e) => (
                      <button
                        className="rounded-lg p-1 text-xl transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800"
                        key={e}
                        onClick={() => insertEmoji(e)}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Attach */}
          <div className="relative">
            <button
              className="rounded-lg p-2 transition-all hover:text-gray-600 dark:hover:text-zinc-200"
              onClick={() => togglePopover("attach")}
              title="attach"
            >
              <Paperclip size={18} />
            </button>
            <AnimatePresence>
              {activePopover === "attach" && (
                <motion.div
                  {...popoverAnim}
                  className="absolute bottom-full left-0 z-50 mb-2 w-52 -translate-x-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl sm:w-56 sm:translate-x-0 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <p className="mb-3 font-semibold text-[11px] text-gray-400 uppercase tracking-wider">
                    Attach File
                  </p>
                  <div
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-4 transition-all ${isDraggingOver ? "border-[#6366F1] bg-[#F5F3FF] dark:bg-[#6366F1]/10" : "border-gray-200 hover:border-[#6366F1]/50 hover:bg-gray-50 dark:border-zinc-700 dark:hover:bg-zinc-800"}`}
                    onClick={handleFakeAttach}
                    onDragLeave={() => setIsDraggingOver(false)}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingOver(true);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingOver(false);
                      handleFakeAttach();
                    }}
                  >
                    <Upload className="text-gray-400" size={20} />
                    <p className="text-center text-[12px] text-gray-500 dark:text-zinc-400">
                      Click or drag files here
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Link */}
          <div className="relative">
            <button
              className="rounded-lg p-2 transition-all hover:text-gray-600 dark:hover:text-zinc-200"
              onClick={() => togglePopover("link")}
              title="link"
            >
              <Link2 size={18} />
            </button>
            <AnimatePresence>
              {activePopover === "link" && (
                <motion.div
                  {...popoverAnim}
                  className="absolute bottom-full left-0 z-50 mb-2 w-56 -translate-x-16 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl sm:w-64 sm:translate-x-0 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <p className="mb-3 font-semibold text-[11px] text-gray-400 uppercase tracking-wider">
                    Insert Link
                  </p>
                  <div className="space-y-2">
                    <input
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] text-gray-800 outline-none transition-colors focus:border-[#6366F1] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="URL (e.g. https://...)"
                      type="text"
                      value={linkUrl}
                    />
                    <input
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] text-gray-800 outline-none transition-colors focus:border-[#6366F1] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                      onChange={(e) => setLinkText(e.target.value)}
                      placeholder="Display text (optional)"
                      type="text"
                      value={linkText}
                    />
                    <button
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#6366F1] py-2 font-medium text-[13px] text-white transition-colors hover:bg-[#5558E8] disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={!linkUrl}
                      onClick={insertLink}
                    >
                      {linkInserted ? (
                        <>
                          <Check size={14} /> Inserted!
                        </>
                      ) : (
                        "Insert Link"
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI Suggestions */}
          <div className="relative">
            <button
              className="rounded-lg p-2 transition-all hover:text-[#6366F1]"
              onClick={() => togglePopover("ai")}
              title="ai"
            >
              <Sparkles size={18} />
            </button>
            <AnimatePresence>
              {activePopover === "ai" && (
                <motion.div
                  {...popoverAnim}
                  className="absolute bottom-full left-0 z-50 mb-2 w-56 -translate-x-24 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl sm:w-72 sm:translate-x-0 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles className="text-[#6366F1]" size={14} />
                    <p className="font-semibold text-[11px] text-gray-400 uppercase tracking-wider">
                      AI Suggestions
                    </p>
                  </div>
                  <div className="space-y-2">
                    {AI_SUGGESTIONS.map((s, i) => (
                      <button
                        className="w-full rounded-xl bg-gray-50 px-3 py-2.5 text-left text-[13px] text-gray-700 leading-relaxed transition-colors hover:bg-[#F5F3FF] hover:text-[#6366F1] dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-[#6366F1]/10"
                        key={i}
                        onClick={() => insertAISuggestion(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mx-2 hidden h-5 w-px bg-gray-200 sm:block dark:bg-zinc-800" />
        </div>

        {/* Action Buttons */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-gray-200 border-t pt-3 sm:justify-end sm:gap-3 sm:border-t-0 sm:pt-0 dark:border-zinc-800">
          <span className="min-w-0 max-w-[140px] truncate font-medium text-[#C6C5CA] text-[11px] sm:max-w-[180px]">
            {scheduledTime ? `📅 ${scheduledTime}` : "Draft saved"}
          </span>
          <div className="flex flex-shrink-0 items-center gap-2">
            {/* Schedule */}
            <div className="relative">
              <button
                className={`flex items-center justify-center gap-1.5 rounded-full border px-2.5 py-1.5 font-normal text-[13px] transition-all ${scheduledTime ? "border-[#6366F1]/40 bg-[#F5F3FF] text-[#6366F1] dark:bg-[#6366F1]/10" : "border-gray-200 text-[#535355] hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"}`}
                onClick={() => togglePopover("schedule")}
              >
                <Calendar size={15} strokeWidth={2.5} />
                {!scheduledTime && (
                  <span className="hidden sm:inline">Schedule</span>
                )}
              </button>
              <AnimatePresence>
                {activePopover === "schedule" && (
                  <motion.div
                    {...popoverAnim}
                    className="absolute right-0 bottom-full z-50 mb-2 w-56 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    <p className="mb-3 font-semibold text-[11px] text-gray-400 uppercase tracking-wider">
                      Schedule Send
                    </p>
                    <div className="space-y-1.5">
                      {SCHEDULE_OPTIONS.map((opt) => (
                        <button
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors ${scheduledTime === opt.label ? "bg-[#F5F3FF] text-[#6366F1] dark:bg-[#6366F1]/10" : "text-gray-700 hover:bg-gray-50 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
                          key={opt.value}
                          onClick={() => handleSchedule(opt.label)}
                        >
                          {opt.label}
                          {scheduledTime === opt.label && <Check size={14} />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F0F0F] px-4 py-1.5 font-medium text-[13px] text-white shadow-md transition-all hover:opacity-90 sm:px-5 sm:py-2 sm:text-[14px] dark:bg-white dark:text-black"
              onClick={() => onSend?.(data)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <LuSend size={14} /> {scheduledTime ? "Confirm" : "Send"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ComposeEmailCard;
