import type { ReactNode } from "react";
import { RiHome5Fill } from "react-icons/ri";
import { Button } from "@/components/ui/button";

export interface ErrorAction {
  href?: string;
  icon?: ReactNode;
  label: string;
  onClick?: () => void;
}

export interface ErrorProps {
  /** Primary call-to-action */
  action?: ErrorAction;
  /** The HTTP error code to display prominently, e.g. "404" */
  code?: string;
  /** Supporting description copy */
  description?: string;
  /** Bold headline beneath the error code */
  title?: string;
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function GradientCode({ code }: { code: string }) {
  return (
    <svg
      aria-hidden="true"
      className="w-full max-w-[20rem] select-none sm:max-w-md"
      viewBox="0 0 800 300"
    >
      <text
        className="fill-primary/20 stroke-primary font-black tracking-tighter"
        dominantBaseline="middle"
        strokeDasharray="40 20"
        strokeWidth="2"
        style={{ fontSize: "20rem" }}
        textAnchor="middle"
        x="50%"
        y="50%"
      >
        {code}
      </text>
    </svg>
  );
}

function PillButton({ label, icon, href, onClick }: ErrorAction) {
  const cls =
    "h-10 rounded-full px-6 text-sm font-semibold rounded transition-opacity hover:opacity-90 mt-4 shadow-[inset_0_2px_4px_0_rgba(255,255,255,0.7),inset_0_-2px_4px_0_rgba(0,0,0,0.2)] sm:w-auto dark:shadow-[inset_0_-2px_4px_0_rgba(0,0,0,0.2),inset_0_2px_4px_0_rgba(255,255,255,0.5)]";

  const content = (
    <>
      <span>{label}</span>
      {icon}
    </>
  );

  if (href) {
    return (
      <Button asChild className={cls}>
        <a href={href}>{content}</a>
      </Button>
    );
  }

  return (
    <Button className={cls} onClick={onClick} type="button">
      {content}
    </Button>
  );
}

export function Error({
  code = "404",
  title = "No, no, that's right.",
  description = "This is a 404 page. And this page exists, no matter what anyone says.",
  action = defaultErrorAction,
}: ErrorProps) {
  return (
    <main className="theme-injected relative flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
      <div
        className="mask-radia-at-center mask-radial-from-muted mask-radial-to-transparent pointer-events-none absolute inset-0 z-0 dakr:opacity-20 opacity-10"
        style={{
          backgroundImage: `
        repeating-linear-gradient(0deg, transparent, transparent 19px, var(--primary) 19px, var(--primary) 20px, transparent 20px, transparent 39px, var(--primary) 39px, var(--primary) 40px),
        repeating-linear-gradient(90deg, transparent, transparent 19px, var(--primary) 19px, var(--primary) 20px, transparent 20px, transparent 39px, var(--primary) 39px, var(--primary) 40px),
        radial-gradient(circle at 20px 20px, var(--primary) 2px, transparent 2px),
        radial-gradient(circle at 40px 40px, var(--primary) 2px, transparent 2px)
      `,
          backgroundSize: "40px 40px, 40px 40px, 40px 40px, 40px 40px",
        }}
      />

      <section
        aria-labelledby="error-one-title"
        className="z-10 mx-auto flex w-full max-w-lg flex-col items-center text-center"
      >
        <GradientCode code={code} />

        <div className="flex flex-col items-center gap-2">
          <h1
            className="font-bold text-xl leading-snug tracking-tight sm:text-2xl"
            id="error-one-title"
          >
            {title}
          </h1>
          <p className="mx-auto max-w-xs text-muted-foreground text-sm leading-relaxed sm:max-w-sm sm:text-base">
            {description}
          </p>
        </div>
        <PillButton {...action} />
      </section>
    </main>
  );
}

export const defaultErrorAction: ErrorAction = {
  href: "/",
  icon: <RiHome5Fill aria-hidden="true" className="ml-1.5 text-base" />,
  label: "Go Back Home",
};

export default Error;
