"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MegaMenuProps {
  /** The section link the menu hangs off */
  trigger: ReactNode;
  toggleLabel: string;
  /** Panel contents (server-rendered) */
  children: ReactNode;
}

/** Desktop dropdown: opens on hover, focus or click; Esc or clicking outside closes it */
export function MegaMenu({ trigger, toggleLabel, children }: MegaMenuProps) {
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // After Esc, keep it closed while focus stays on the toggle
  const [suppressed, setSuppressed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onBlur = (e: FocusEvent) => {
    if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !open) return;
    setOpen(false);
    setSuppressed(true);
    button.current?.focus();
  };

  return (
    <li
      ref={root}
      className={cn("nav-drop relative", open && "open")}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => !suppressed && setOpen(true)}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center gap-0.5">
        {trigger}
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="mega-panel"
          aria-label={toggleLabel}
          onClick={() => setOpen((v) => !v)}
          onBlur={() => setSuppressed(false)}
          className="drop-btn hidden size-7 cursor-pointer place-items-center rounded-full xl:grid"
        >
          <ChevronDown className="size-4 transition-transform duration-200" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
      <div className="mega" id="mega-panel">
        {children}
      </div>
    </li>
  );
}
