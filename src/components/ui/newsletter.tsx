import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface NewsletterProps {
  buttonText?: string;
  disclaimer?: string;
  heading: string;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  placeholder?: string;
  subheading?: string;
}

export default function Newsletter({
  heading,
  subheading,
  placeholder = "Enter your email",
  buttonText = "Subscribe",
  disclaimer,
  onSubmit,
}: NewsletterProps) {
  return (
    <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground shadow-xl sm:rounded-[2.5rem] md:px-12 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute top-0 left-0 opacity-20">
        <div className="absolute top-0 left-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[400px] sm:w-[400px]" />
        <div className="absolute top-0 left-0 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[480px] sm:w-[480px]" />
        <div className="absolute top-0 left-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[560px] sm:w-[560px]" />
      </div>

      <div className="pointer-events-none absolute right-0 bottom-0 opacity-20">
        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[400px] sm:w-[400px]" />
        <div className="absolute right-0 bottom-0 h-[350px] w-[350px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[480px] sm:w-[480px]" />
        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] border-primary-foreground sm:h-[560px] sm:w-[560px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <h2 className="mb-4 max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
          {heading}
        </h2>

        {subheading ? (
          <p className="mb-8 max-w-xl text-balance text-lg opacity-90 sm:text-xl">
            {subheading}
          </p>
        ) : null}

        <form
          className="mx-auto mt-8 mb-6 flex w-full flex-col items-center gap-3 shadow-lg sm:mt-10 sm:max-w-xl sm:flex-row sm:gap-0 sm:rounded-full sm:bg-background sm:p-2"
          onSubmit={onSubmit}
        >
          <Input
            className="h-14 w-full rounded-full border-none bg-background px-6 text-base text-foreground shadow-sm ring-0 placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 sm:flex-1 sm:rounded-none sm:rounded-l-full sm:bg-transparent sm:shadow-none"
            placeholder={placeholder}
            required
            type="email"
          />
          <Button
            className="h-14 w-full shrink-0 rounded-full px-8 font-semibold text-base shadow-sm transition-transform hover:scale-[1.02] sm:w-auto sm:shadow-none"
            type="submit"
          >
            {buttonText}
          </Button>
        </form>

        {disclaimer ? (
          <p className="mx-auto mt-2 max-w-md text-balance text-center font-medium text-xs opacity-80 sm:text-sm">
            {disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
