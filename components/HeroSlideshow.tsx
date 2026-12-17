"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Props = { photos: string[] };

/**
 * The hero photo: cycles through every photo of the available home with a
 * slow crossfade, and the active photo drifts in with a slow Ken Burns zoom.
 * Under prefers-reduced-motion it stays on the first photo, still.
 */
export default function HeroSlideshow({ photos }: Props) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % photos.length), 6000);
    return () => clearInterval(t);
  }, [photos.length]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          priority={i === 0}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
            i === idx ? "opacity-100 kenburns" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
