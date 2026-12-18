import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  /** Centered ornament glyph between two gold rules */
  ornament?: string;
  lede?: string;
  /** Dark backgrounds (festival band) */
  tone?: "light" | "dark";
  ornamentClassName?: string;
  as?: "h1" | "h2";
  id?: string;
}

/** Centered kicker + title + ornament + lede used at the top of home / inner sections */
export function SectionHeading({ kicker, title, ornament, lede, tone = "light", ornamentClassName, as: Heading = "h2", id }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="section-head reveal">
      <div className={cn("kicker", dark && "text-gold-300")}>{kicker}</div>
      <Heading id={id} className={cn("heading-section", dark && "text-white")}>
        {title}
      </Heading>
      {ornament && <Ornament glyph={ornament} className={ornamentClassName} />}
      {lede && <p className={cn("section-lede", dark && "text-sand-300")}>{lede}</p>}
    </div>
  );
}

export function Ornament({ glyph, className }: { glyph: ReactNode; className?: string }) {
  return (
    <div className={cn("ornament", className)} aria-hidden="true">
      <i />
      {glyph}
      <i />
    </div>
  );
}
