import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/* Thin wrappers that apply the design-system classes (.label / .input). React 19 passes `ref` as a prop. */

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("label", className)} {...props} />;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn("input", className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn("input", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn("input min-h-40 py-3", className)} {...props} />;
}

export interface SelectOption {
  value: string;
  label: string;
}

export function Options({ options }: { options: readonly SelectOption[] }) {
  return options.map((o) => (
    <option key={o.value} value={o.value}>
      {o.label}
    </option>
  ));
}
