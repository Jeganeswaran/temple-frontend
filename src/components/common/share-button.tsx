"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";

/** Copies the current URL; falls back to showing it when the clipboard is unavailable */
export function ShareButton({ label, copiedMessage }: { label: string; copiedMessage: string }) {
  const toast = useToast();
  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast(`🔗 ${copiedMessage}`);
    } catch {
      toast(url);
    }
  };
  return (
    <Button variant="ghost" onClick={share}>
      🔗 {label}
    </Button>
  );
}
