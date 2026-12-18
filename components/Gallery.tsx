"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

type Props = {
  photos: { src: string; caption: string }[];
  planName: string;
};

export default function Gallery({ photos, planName }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const alt = (p: { caption: string }, i: number) => `${planName}: ${p.caption || `photo ${i + 1}`}`;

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
              alt={alt(p, i)}
              fill
              sizes="(min-width: 640px) 30vw, 45vw"
              quality={90}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          label={`${planName} photo viewer`}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
          items={photos.map((p, i) => ({ src: p.src, alt: alt(p, i), caption: p.caption }))}
        />
      )}
    </>
  );
}
