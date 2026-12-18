"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  photos: { src: string; caption: string }[];
  planName: string;
};

export default function Gallery({ photos, planName }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  if (photos.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-card bg-sand-2 focus-visible:outline-2 focus-visible:outline-clay"
            aria-label={`Open photo: ${p.caption || `${planName} photo ${i + 1}`}`}
          >
            <Image
              src={p.src}
              alt={`${planName}: ${p.caption || `photo ${i + 1}`}`}
              fill
              sizes="(min-width: 640px) 30vw, 45vw"
              quality={90}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${planName} photo viewer`}
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 p-4"
          onClick={close}
        >
          <div className="flex items-center justify-between text-bone">
            <p className="text-sm">
              {open + 1} / {photos.length}: {photos[open].caption || planName}
            </p>
            <button
              type="button"
              onClick={close}
              className="rounded-full border border-bone/30 px-4 py-1.5 text-sm hover:bg-bone/10"
              aria-label="Close"
            >
              Close ✕
            </button>
          </div>
          <div
            className="relative mx-auto mt-3 w-full max-w-5xl flex-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[open].src}
              alt={`${planName}: ${photos[open].caption || `photo ${open + 1}`}`}
              fill
              sizes="100vw"
              quality={90}
              className="object-contain"
            />
          </div>
          <div className="flex justify-center gap-3 pb-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              className="rounded-full border border-bone/30 px-5 py-2 text-bone hover:bg-bone/10"
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="rounded-full border border-bone/30 px-5 py-2 text-bone hover:bg-bone/10"
              aria-label="Next photo"
            >
            </button>
          </div>
        </div>
      )}
    </>
  );
}

