"use client";

import { ReactNode, useEffect, useState } from "react";
import Image from "next/image";

type Props = { photos: string[]; children?: ReactNode; wrapperClassName?: string };

/**
 * The listing gallery: the main photo crossfades and drifts in with a slow
 * zoom, a thumbnail strip underneath jumps to any photo, and round arrows
 * step through. Auto-advance stops the moment a visitor touches it.
 * Under prefers-reduced-motion it stays on the first photo, still.
 */
export default function HeroSlideshow({ photos, children, wrapperClassName }: Props) {
  const [idx, setIdx] = useState(0);
  // Photos keep their zoom once shown, so a fading-out photo freezes
  // mid-zoom instead of snapping back to scale(1) and looking like a zoom-out.
  const [shown, setShown] = useState<ReadonlySet<number>>(() => new Set([0]));

  useEffect(() => {
    setShown((s) => (s.has(idx) ? s : new Set(s).add(idx)));
  }, [idx]);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % photos.length), 6000);
    return () => clearInterval(t);
  }, [photos.length]);


  return (
    <div>
      <div className={`relative isolate ${wrapperClassName ?? ""}`}>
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
              } ${shown.has(i) ? "kenburns" : ""}`}
            />
          ))}
        </div>

        {children}

      </div>

    </div>
  );
}
