"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Lightbox, { useSwipe } from "@/components/Lightbox";

type Props = { photos: string[]; captions?: string[]; planName: string };

/**
 * The listing gallery: one big photo, round arrows (or arrow keys, or a swipe)
 * to step through, a thumbnail strip to jump anywhere, and a click on the
 * photo opens it full screen. The visitor drives it.
 */
export default function PhotoGallery({ photos, captions, planName }: Props) {
  const [idx, setIdx] = useState(0);
  const [full, setFull] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const moved = useRef(false);

  const n = photos.length;
  const alt = (i: number) =>
    captions?.[i] ? `${planName}: ${captions[i]}` : `${planName}, photo ${i + 1} of ${n}`;

  function step(dir: 1 | -1) {
    setIdx((i) => (i + dir + n) % n);
  }

  // Keep the active thumbnail in view without scrolling the page itself.
  useEffect(() => {
    if (!moved.current) return;
    const box = strip.current;
    const el = thumbs.current[idx];
    if (!box || !el) return;
    const left = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [idx]);

  const swipe = useSwipe(
    () => {
      moved.current = true;
      step(-1);
    },
    () => {
      moved.current = true;
      step(1);
    }
  );

  if (n === 0) return null;

  function onKeyDown(e: KeyboardEvent) {
    if (n < 2 || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    moved.current = true;
    const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    setIdx(next);
    // Arrowing along the thumbnails keeps focus on the thumbnail.
    if (thumbs.current.includes(e.target as HTMLButtonElement)) thumbs.current[next]?.focus();
  }

  return (
    <div
      className="dark-grade"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${planName} photos`}
      onKeyDown={onKeyDown}
    >
      <div className="relative overflow-hidden rounded-card border border-sand">
        <div className="relative aspect-[16/10] touch-pan-y" {...swipe}>
          {photos.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={alt(i)}
              aria-hidden={i !== idx}
              fill
              sizes="(min-width: 1152px) 1100px, 100vw"
              quality={90}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                i === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => setFull(true)}
            aria-label={`View photo ${idx + 1} full screen`}
            className="absolute inset-0 cursor-zoom-in"
          />
        </div>
        {n > 1 && (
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
            <span
              className="tnum pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-[#f5efe2] backdrop-blur-sm"
              aria-live="polite"
            >
              {idx + 1} / {n}
            </span>
          </>
        )}
        {captions?.[idx] && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-[#f5efe2] backdrop-blur-sm">
            {captions[idx]}
          </span>
        )}
      </div>

      {n > 1 && (
        <div
          ref={strip}
          className="relative mt-3 flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label={`Choose a photo of ${planName}`}
        >
          {photos.map((src, i) => (
            <button
              key={src}
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              aria-pressed={i === idx}
              aria-label={`Photo ${i + 1} of ${n}${captions?.[i] ? `: ${captions[i]}` : ""}`}
              onClick={() => {
                moved.current = true;
                setIdx(i);
              }}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md transition-opacity ${
                i === idx ? "opacity-100 ring-2 ring-clay" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" quality={90} className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {full && (
        <Lightbox
          label={`${planName} photo viewer`}
          index={idx}
          onIndex={(i) => {
            moved.current = true;
            setIdx(i);
          }}
          onClose={() => setFull(false)}
          items={photos.map((src, i) => ({ src, alt: alt(i), caption: captions?.[i] }))}
        />
      )}
    </div>
  );
}
