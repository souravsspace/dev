import { motion } from "motion/react";
import { useCallback, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { SPRING_CONTROL } from "@/lib/motion";

/**
 * A Mail-shaped compose surface that hands off to the visitor's own client.
 *
 * Deliberately not a fake inbox. There is no formatting toolbar, no
 * attachments, no send animation pretending a server took the message. Three
 * real fields build a real mailto: and the button says where it goes, because
 * a control that looks like it sends mail and does not is worse than a link.
 */
export function ContactComposer() {
  const subjectId = useId();
  const bodyId = useId();
  const fromId = useId();

  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleFrom = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => setFrom(event.target.value),
    []
  );
  const handleSubject = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setSubject(event.target.value),
    []
  );
  const handleBody = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) =>
      setBody(event.target.value),
    []
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const params = new URLSearchParams({
        body: from ? `${body}\n\n--\nReply to: ${from}` : body,
        subject: subject || "Work enquiry",
      });
      window.location.href = `mailto:${site.email}?${params.toString()}`;
    },
    [body, from, subject]
  );

  return (
    <motion.form
      className="overflow-hidden rounded-2xl bg-window shadow-tile ring-[0.5px] ring-hairline"
      onSubmit={handleSubmit}
      transition={SPRING_CONTROL}
    >
      {/* Compose window titlebar */}
      <div className="flex items-center gap-3 border-hairline border-b bg-chrome/70 px-4 py-2.5">
        <span aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </span>
        <p className="font-semibold text-[0.8125rem] text-foreground">
          New Message
        </p>
      </div>

      <Field label="To">
        <span className="flex items-center gap-2 py-0.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted py-0.5 pr-2.5 pl-1 ring-[0.5px] ring-hairline">
            <img
              alt=""
              className="size-5 rounded-full bg-portrait-plate object-cover object-top"
              height={20}
              src="/me.svg"
              width={20}
            />
            <span className="text-[0.8125rem] text-foreground">
              {site.name}
            </span>
          </span>
        </span>
      </Field>

      <Field htmlFor={fromId} label="From">
        <input
          autoComplete="email"
          className="w-full bg-transparent py-1.5 text-[0.9375rem] text-foreground outline-none placeholder:text-muted-foreground/70"
          id={fromId}
          onChange={handleFrom}
          placeholder="you@company.com"
          type="email"
          value={from}
        />
      </Field>

      <Field htmlFor={subjectId} label="Subject">
        <input
          className="w-full bg-transparent py-1.5 text-[0.9375rem] text-foreground outline-none placeholder:text-muted-foreground/70"
          id={subjectId}
          onChange={handleSubject}
          placeholder="What you are building"
          type="text"
          value={subject}
        />
      </Field>

      <div className="px-4 py-3 sm:px-5">
        <label className="sr-only" htmlFor={bodyId}>
          Message
        </label>
        <textarea
          className="min-h-32 w-full resize-y bg-transparent text-[0.9375rem] text-foreground leading-relaxed outline-none placeholder:text-muted-foreground/70"
          id={bodyId}
          onChange={handleBody}
          placeholder="However rough. A paragraph is plenty."
          value={body}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-hairline border-t bg-chrome/50 px-4 py-3 sm:px-5">
        <p className="text-meta text-muted-foreground">
          Opens in your mail app. Nothing is sent from this page.
        </p>
        <Button className="h-9 rounded-full px-5" type="submit">
          Compose
          <span aria-hidden="true"> →</span>
        </Button>
      </div>
    </motion.form>
  );
}

function Field({
  children,
  htmlFor,
  label,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  label: string;
}) {
  return (
    <div className="flex items-baseline gap-3 border-hairline border-b px-4 py-1.5 sm:px-5">
      {htmlFor ? (
        <label
          className="w-14 shrink-0 text-meta text-muted-foreground"
          htmlFor={htmlFor}
        >
          {label}
        </label>
      ) : (
        <span className="w-14 shrink-0 text-meta text-muted-foreground">
          {label}
        </span>
      )}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
