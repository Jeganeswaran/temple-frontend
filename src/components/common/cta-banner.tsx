import type { ReactNode } from "react";
import { Lotus } from "@/components/icons";

interface CtaBannerProps {
  title: string;
  body: string;
  actions: ReactNode;
  /** Home: large two-column banner with lotus art. About: compact single row. */
  variant?: "feature" | "compact";
}

/** "Know a temple that deserves to be found?" call to action */
export function CtaBanner({ title, body, actions, variant = "feature" }: CtaBannerProps) {
  if (variant === "compact") {
    return (
      <div className="reveal flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-800 px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center">
        <div>
          <h2 className="heading-section mt-0 text-white">{title}</h2>
          <p className="mt-3 max-w-2xl text-brand-100">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>
      </div>
    );
  }
  return (
    <div className="reveal relative grid items-center gap-10 overflow-hidden rounded-3xl bg-brand-800 px-6 py-12 text-white sm:px-12 lg:grid-cols-[1.3fr_1fr] lg:px-16 lg:py-16">
      <svg className="pointer-events-none absolute -top-28 -right-28 w-[420px] opacity-10" viewBox="0 0 400 400" fill="none" stroke="#fff" aria-hidden="true">
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="140" />
        <circle cx="200" cy="200" r="90" />
      </svg>
      <div className="relative">
        <h2 className="heading-section mt-0 text-white">{title}</h2>
        <p className="mt-4 mb-8 max-w-xl leading-relaxed text-brand-100">{body}</p>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
      <Lotus className="relative mx-auto w-52 max-w-full sm:w-64 lg:w-72" />
    </div>
  );
}
