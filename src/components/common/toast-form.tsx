"use client";

import type { FormEvent, FormHTMLAttributes } from "react";
import { useToast } from "@/components/providers/toast-provider";

interface ToastFormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "noValidate"> {
  /** Confirmation shown after a valid submit */
  successMessage: string;
}

/**
 * Client-only form: validates with the browser's constraint validation, shows a
 * confirmation toast and resets. No data leaves the browser yet — connect a backend here.
 */
export function ToastForm({ successMessage, children, ...props }: ToastFormProps) {
  const toast = useToast();
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    toast(successMessage);
    form.reset();
  };
  return (
    <form noValidate onSubmit={handleSubmit} {...props}>
      {children}
    </form>
  );
}
