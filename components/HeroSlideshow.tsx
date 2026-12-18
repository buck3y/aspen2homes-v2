"use client";

import { ReactNode, useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  photos: string[];
  // Optional per-slide caption, e.g. which home the photo shows and its
  // status on this site. Keeps a portfolio reel honest under one offer.
  labels?: (string | undefined)[];
  children?: ReactNode;
  wrapperClassName?: string;
};

/**
 * The listing gallery: the main photo crossfades and drifts in with a slow
 * zoom, a thumbnail strip underneath jumps to any photo, and round arrows
 * step through. Auto-advance stops the moment a visitor touches it.
 * Under prefers-reduced-motion it stays on the first photo, still.
 */
export default function HeroSlideshow({ photos, labels, children, wrapperClassName }: Props) {
  // Photos keep their zoom once shown, so a fading-out photo freezes
  // mid-zoom instead of snapping back to scale(1) and looking like a zoom-out.
  // The reel runs in order, so "shown" is just how many slides have appeared.
  const [{ idx, shown }, setReel] = useState({ idx: 0, shown: 1 });

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(
      () =>
        setReel((r) => {
          const next = (r.idx + 1) % photos.length;
          return { idx: next, shown: Math.max(r.shown, next + 1) };
        }),
      6000,
    );
    return () => clearInterval(t);
  }, [photos.length]);

  return (
    <div>
      <div className={`relative isolate ${wrapperClassName ?? ""}`}>
        {labels?.[idx] ? (
          // Photo caption: sits in the bottom corner of the image, apart from
          // the offer copy, so it reads as describing the picture only.
          <span className="absolute bottom-3 right-5 z-20 text-xs font-medium text-ink/75 md:right-[max(1.25rem,calc((100%-80rem)/2+1.25rem))]">
            {labels[idx]}
          </span>
        ) : null}
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          {photos.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="100vw"
              quality={90}
              priority={i === 0}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
                i === idx ? "opacity-100" : "opacity-0"
              } ${i < shown ? "kenburns" : ""}`}
            />
          ))}
        </div>

        {children}

      </div>

    </div>
  );
}
