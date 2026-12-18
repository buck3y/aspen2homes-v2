"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { googleReviewsUrl, testimonials } from "@/lib/site";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Fading testimonial carousel. Auto-advances unless the visitor is hovering,
 *  focused inside, or asks for reduced motion; dots always work manually. */
export default function TestimonialRotator() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

  // Dwell scales with the quote: a brisk read plus a beat, so short ones
  // move on fast and the long BuildZoom one gets an extra moment.
  useEffect(() => {
    if (paused || reduced) return;
    const ms = Math.min(7000, Math.max(4000, 1200 + testimonials[idx].quote.length * 12));
    const t = setTimeout(() => setIdx((i) => (i + 1) % testimonials.length), ms);
    return () => clearTimeout(t);
  }, [idx, paused, reduced]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      className="mx-auto mt-8 max-w-4xl px-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figure className="rounded-card border border-sand bg-card px-6 pb-4 pt-8 text-center sm:px-12 sm:pt-10">
        {/* All quotes share one grid cell, so the card is as tall as the
            longest quote and never jumps; shorter ones center in that space. */}
        <div className="grid" aria-live={paused || reduced ? "polite" : "off"}>
          {testimonials.map((s, i) => (
            <div
              key={s.name}
              inert={i !== idx}
              className={`col-start-1 row-start-1 self-center transition-opacity duration-700 ${
                i === idx ? "opacity-100" : "opacity-0"
              }`}
            >
              <span
                className="text-lg tracking-widest text-[#e8a020]"
                role="img"
                aria-label="Rated 5 out of 5 stars"
              >
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <blockquote className="mt-3 text-base leading-7 text-ink sm:mt-4 sm:text-lg sm:leading-8">&ldquo;{s.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="font-semibold text-ink">{s.name}</span>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-sweep text-ink">
                  {s.source} &#8599;
                </a>
              </figcaption>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center">
          {testimonials.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-label={`Show review from ${s.name}`}
              aria-current={i === idx ? "true" : undefined}
              onClick={() => setIdx(i)}
              className="group/dot flex h-8 min-w-8 items-center justify-center rounded-full"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === idx ? "w-6 bg-clay" : "w-2 bg-sand group-hover/dot:bg-muted"
                }`}
              />
            </button>
          ))}
        </div>
      </figure>

      <p className="mt-4 text-center text-xs text-muted">
        5.0 on Google from 7 reviews &middot;{" "}
        <a href={googleReviewsUrl} target="_blank" rel="noreferrer" className="link-sweep text-ink">
          Read them all on Google
        </a>
      </p>
    </div>
  );
}
