import type { ReactNode } from "react";
import { Mandala } from "@/components/icons";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  /** Breadcrumbs, rendered above the kicker */
  breadcrumbs?: ReactNode;
  kicker?: string;
  title: string;
  lede?: string;
  /** Extra content under the lede (e.g. 404 actions) */
  children?: ReactNode;
  /** Full-height, centered variant (404) */
  centered?: boolean;
  /** Large display text shown above the title (404) */
  eyebrow?: ReactNode;
}

/** Dark maroon hero with the gold mandala, shared by every inner page */
export function PageHero({ breadcrumbs, kicker, title, lede, children, centered = false, eyebrow }: PageHeroProps) {
  return (
    <header className={cn("page-hero", centered && "flex min-h-[80svh] items-center text-center")}>
      <Mandala className="page-hero-mandala" />
      <div className="page-container relative z-10">
        {breadcrumbs}
        {eyebrow}
        {kicker && <div className="kicker mt-6 text-gold-300">{kicker}</div>}
        <h1 className={cn("heading-section max-w-3xl text-white", centered && "mx-auto")}>{title}</h1>
        {lede && <p className={cn("mt-4 max-w-2xl text-base leading-relaxed text-sand-200 sm:text-lg", centered && "mx-auto max-w-xl text-sand-200")}>{lede}</p>}
        {children}
      </div>
    </header>
  );
}
