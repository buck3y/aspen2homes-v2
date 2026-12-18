"use client";

import { useState } from "react";
import Image from "next/image";

type Props = { photos: string[]; captions?: string[] };

/**
 * The listing gallery: one big photo, round arrows to step through, and a
 * thumbnail strip underneath to jump anywhere. The visitor drives it.
 */
export default function PhotoGallery({ photos, captions }: Props) {
  const [idx, setIdx] = useState(0);

  function step(dir: 1 | -1) {
    setIdx((i) => (i + dir + photos.length) % photos.length);
  }

  if (photos.length === 0) return null;

  return (
    <div className="dark-grade mx-auto max-w-2xl">
      <div className="relative overflow-hidden rounded-card border border-sand">
        <div className="relative aspect-[16/10]">
          {photos.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`Photo ${i + 1} of ${photos.length} of the home`}
              fill
              sizes="(min-width: 1152px) 1100px, 100vw"
              quality={90}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                i === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-[#f5efe2] backdrop-blur-sm transition-colors hover:bg-black/60"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-[#f5efe2] backdrop-blur-sm transition-colors hover:bg-black/60"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="tnum absolute bottom-3 right-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-[#f5efe2] backdrop-blur-sm">
              {idx + 1} / {photos.length}
            </span>
          </>
        )}
        {captions?.[idx] && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-[#f5efe2] backdrop-blur-sm">
            {captions[idx]}
          </span>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Photos of the home">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-label={`Photo ${i + 1} of ${photos.length}`}
              onClick={() => setIdx(i)}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md transition-opacity ${
                i === idx ? "opacity-100 ring-2 ring-clay" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="64px"
              quality={90} className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
