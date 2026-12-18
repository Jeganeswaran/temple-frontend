"use client";

import { useIstMinutes } from "@/hooks/use-minute-clock";
import { formatMinutes } from "@/lib/time";
import { cn } from "@/lib/cn";
import type { OpeningWindow } from "../types";
import { getTempleStatus, type TempleStatus } from "../utils/temple-status";
import type { StatusLabels } from "../utils/status-labels";

export type OpenStatusVariant = "chip" | "glass" | "banner" | "inline";

interface OpenStatusProps {
  openHours: readonly OpeningWindow[];
  labels: StatusLabels;
  variant: OpenStatusVariant;
  /** Text appended after the status (e.g. distance) */
  suffix?: string;
}

function statusText(status: TempleStatus, labels: StatusLabels): string {
  switch (status.kind) {
    case "openAllDay":
      return `${labels.openNow} · 24h`;
    case "open":
      return `${labels.openNow} · ${labels.closesAt} ${formatMinutes(status.closesAt)}`;
    case "closed":
      return `${labels.closedNow} · ${labels.opensAt} ${formatMinutes(status.opensAt)}`;
  }
}

/**
 * Live "Open now · Closes at 22:00" indicator (IST). Rendered only on the client and refreshed
 * every minute, so cached pages always show the visitor's current status.
 */
export function OpenStatus({ openHours, labels, variant, suffix }: OpenStatusProps) {
  const now = useIstMinutes();
  if (now === null) return null;

  const status = getTempleStatus(openHours, now);
  const open = status.kind !== "closed";
  const text = statusText(status, labels);

  switch (variant) {
    case "chip":
      return (
        <span className="pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-brand-900 shadow-sm">
          <span className={cn("size-2 shrink-0 rounded-full", open ? "bg-success-400" : "bg-danger-500")} />
          {text}
        </span>
      );
    case "glass":
      return (
        <span className="pill pill-glass">
          <span className={cn("size-2 shrink-0 rounded-full ring-3", open ? "bg-success-400 ring-success-400/30" : "bg-danger-400 ring-danger-400/30")} />
          {text}
        </span>
      );
    case "banner":
      return (
        <div
          className={cn(
            "mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium before:size-2 before:rounded-full before:bg-current",
            open ? "bg-success-50 text-success-700" : "bg-danger-50 text-danger-700",
          )}
        >
          {text} (IST)
        </div>
      );
    case "inline":
      return (
        <span className="mt-0.5 flex items-center gap-2 text-xs text-sand-600">
          <span className={cn("size-2 rounded-full", open ? "bg-success-400" : "bg-danger-400")} aria-hidden="true" />
          {text}
          {suffix}
        </span>
      );
  }
}
