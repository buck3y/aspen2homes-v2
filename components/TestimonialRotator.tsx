"use client";

import { useEffect, useState } from "react";
import { googleReviewsUrl, testimonials } from "@/lib/site";

/** Fading testimonial carousel. Auto-advances unless the visitor is hovering,
 *  focused inside, or asks for reduced motion; dots always work manually. */
export default function TestimonialRotator() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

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
      className="mx-auto mt-8 max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figure className="rounded-2xl border border-sand bg-bone px-8 py-10 text-center sm:px-12">
        <div className="grid">
          {testimonials.map((s, i) => (
            <div
              key={s.name}
              aria-hidden={i !== idx}
              className={`col-start-1 row-start-1 transition-opacity duration-700 ${
                i === idx ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span
                className="text-lg tracking-widest text-[#e8a020]"
                role="img"
                aria-label="Rated 5 out of 5 stars"
              >
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <blockquote className="mt-4 text-lg leading-8 text-ink">&ldquo;{s.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="font-semibold text-ink">{s.name}</span>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-sweep text-ink">
                  {s.source} &#8599;
                </a>
              </figcaption>
            </div>
          ))}
        </div>
      </figure>

      <div className="mt-4 flex items-center justify-center gap-2">
        {testimonials.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-label={`Show review from ${s.name}`}
            aria-current={i === idx}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all ${
              i === idx ? "w-6 bg-clay" : "w-2 bg-sand hover:bg-muted"
            }`}
          />
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        5.0 on Google from 7 reviews &middot;{" "}
        <a href={googleReviewsUrl} target="_blank" rel="noreferrer" className="link-sweep text-ink">
          Read them all on Google
        </a>
      </p>
    </div>
  );
}
