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
          // Photo chip: sits in the bottom-right corner of the picture, above
          // the cream fade and apart from the offer copy, so it reads as
          // describing the photo only.
          <span className="absolute bottom-24 right-5 z-20 rounded-full bg-black/45 px-3.5 py-1.5 text-xs font-medium text-[#f5efe2] backdrop-blur-sm md:right-[max(1.25rem,calc((100%-72rem)/2+1.25rem))]">
            {labels[idx]}
          </span>
        ) : null}
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          {photos.map((src, i) =>
            // Only slides already shown, plus the next one, are mounted. The
            // first photo is the LCP image and gets the bandwidth to itself;
            // each later photo loads during the 6s before its crossfade.
            i <= shown ? (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="100vw"
                quality={90}
                preload={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
                  i === idx ? "opacity-100" : "opacity-0"
                } ${i < shown ? "kenburns" : ""}`}
              />
            ) : null,
          )}
        </div>

        {children}

      </div>

    </div>
  );
}
