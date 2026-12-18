"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

/** Heart toggle on temple cards (not persisted yet) */
export function FavoriteButton({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
      className={cn(
        "absolute right-3 bottom-3 z-10 grid size-8 cursor-pointer place-items-center rounded-full border backdrop-blur-sm transition-colors",
        on ? "border-white bg-white text-danger-500" : "border-white/45 bg-black/20 text-white hover:bg-black/35",
      )}
    >
      <Heart className="size-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
    </button>
  );
}
