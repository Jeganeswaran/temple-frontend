"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * next/image that fades in over the tinted placeholder art once loaded (.ph / .loaded in globals.css).
 * Always `fill` — the parent provides the box.
 */
export function FadeImage({ className, onLoad, alt, ...props }: Omit<ImageProps, "fill">) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      fill
      alt={alt}
      className={cn("ph", loaded && "loaded", className)}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      {...props}
    />
  );
}
