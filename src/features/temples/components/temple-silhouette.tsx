import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SilhouetteVariant } from "../types";

const SHAPES: Record<SilhouetteVariant, { fill: string; paths: ReactNode }> = {
  // Dravidian gopuram
  0: {
    fill: "rgba(40,5,10,.5)",
    paths: (
      <>
        <rect x="40" y="170" width="120" height="30" />
        <path d="M45 170 L52 145 H148 L155 170Z" />
        <path d="M55 145 L62 120 H138 L145 145Z" />
        <path d="M65 120 L72 95 H128 L135 120Z" />
        <path d="M75 95 L82 72 H118 L125 95Z" />
        <path d="M84 72 Q100 40 116 72Z" />
      </>
    ),
  },
  // Nagara shikhara
  1: {
    fill: "rgba(20,5,20,.5)",
    paths: (
      <>
        <rect x="30" y="160" width="140" height="40" />
        <path d="M60 160 Q60 80 100 40 Q140 80 140 160Z" />
        <path d="M35 160 Q35 120 55 100 Q75 120 75 160Z" />
        <path d="M125 160 Q125 120 145 100 Q165 120 165 160Z" />
        <circle cx="100" cy="35" r="7" />
      </>
    ),
  },
  // Domed shrine
  2: {
    fill: "rgba(40,5,10,.5)",
    paths: (
      <>
        <rect x="35" y="150" width="130" height="50" />
        <path d="M55 150 Q55 90 100 85 Q145 90 145 150Z" />
        <rect x="92" y="60" width="16" height="28" />
        <path d="M90 62 Q100 40 110 62Z" />
        <path d="M35 150 V120 L50 105 L65 120 V150Z" />
        <path d="M135 150 V120 L150 105 L165 120 V150Z" />
      </>
    ),
  },
};

/** Fallback temple outline shown on the tint until (or if) the photo loads */
export function TempleSilhouette({ variant, placement = "center" }: { variant: SilhouetteVariant; placement?: "center" | "right" }) {
  const shape = SHAPES[variant];
  return (
    <svg className={cn("pointer-events-none absolute bottom-0", placement === "center" ? "left-1/2 h-[88%] -translate-x-1/2" : "right-[6%] h-4/5")} viewBox="0 0 200 200" aria-hidden="true">
      <g fill={shape.fill}>{shape.paths}</g>
    </svg>
  );
}
