import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Visual variants map 1:1 to the .btn-* classes in globals.css */
export type ButtonVariant = "primary" | "accent" | "ghost" | "outline" | "gold";
export type ButtonSize = "md" | "lg";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  accent: "btn-accent",
  ghost: "btn-ghost",
  outline: "btn-outline",
  gold: "btn-gold",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Button classes — also used on <Link> / <a> so links can look like buttons */
export function buttonClass({ variant = "primary", size = "md", className }: ButtonStyleOptions = {}): string {
  return cn("btn", VARIANT_CLASS[variant], size === "lg" && "btn-lg", className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, Omit<ButtonStyleOptions, "className"> {}

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}
