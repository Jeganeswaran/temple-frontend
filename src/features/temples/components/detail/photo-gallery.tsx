"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import type { GalleryPhoto } from "../../services/temple-photos";

interface GalleryLabels {
  viewer: string;
  close: string;
  previous: string;
  next: string;
  viewOnCommons: string;
}

const LIGHTBOX_BUTTON = "lb-btn";

/** Photo grid + modal lightbox (native <dialog>: focus trap, Esc and backdrop handling built in) */
export function PhotoGallery({ photos: initialPhotos, labels }: { photos: readonly GalleryPhoto[]; labels: GalleryLabels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const [index, setIndex] = useState(0);
  const photos = initialPhotos.filter((p) => !failed.has(p.src));
  const current = photos[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  if (!photos.length) return null;

  return (
    <>
      <div className="grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => open(i)}
            aria-label={photo.title}
            className="group relative cursor-zoom-in overflow-hidden rounded-xl bg-sand-200 first:col-span-2 first:row-span-2"
          >
            <Image
              fill
              src={photo.src}
              alt={photo.title}
              sizes={i === 0 ? "(min-width: 1024px) 460px, 100vw" : "(min-width: 1024px) 230px, 50vw"}
              className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
              onError={() => setFailed((prev) => new Set(prev).add(photo.src))}
            />
            <span className="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
              <Maximize2 className="size-4" />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={labels.viewer}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="lightbox m-0 size-full max-h-none max-w-none flex-col items-center justify-center overflow-hidden border-0 bg-transparent p-4 text-white"
      >
        <button type="button" className={`${LIGHTBOX_BUTTON} top-4 right-4 sm:top-6 sm:right-6`} onClick={() => dialog.current?.close()} aria-label={labels.close}>
          ✕
        </button>
        {photos.length > 1 && (
          <>
            <button type="button" className={`${LIGHTBOX_BUTTON} top-1/2 left-2 -translate-y-1/2 sm:left-6`} onClick={() => move(-1)} aria-label={labels.previous}>
              ‹
            </button>
            <button type="button" className={`${LIGHTBOX_BUTTON} top-1/2 right-2 -translate-y-1/2 sm:right-6`} onClick={() => move(1)} aria-label={labels.next}>
              ›
            </button>
          </>
        )}
        {current && (
          <>
            <Image
              key={current.src}
              src={current.src}
              alt={current.title}
              width={1000}
              height={750}
              sizes="90vw"
              className="h-auto max-h-[78vh] w-auto max-w-[90vw] rounded-xl shadow-overlay"
            />
            <p className="mt-4 max-w-[80vw] text-center text-[13px] text-sand-300">
              {current.title} ·{" "}
              <a className="text-gold-200 underline hover:text-gold-100" href={current.page} target="_blank" rel="noopener noreferrer">
                {labels.viewOnCommons}
              </a>{" "}
              · {index + 1}/{photos.length}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
