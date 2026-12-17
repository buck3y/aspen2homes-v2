"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  pdfHref: string;
  planName: string;
};

/**
 * The blueprint, presented: click the plan and it opens big over a black
 * scrim; Esc or a click closes it. A download link sits underneath.
 */
export default function BlueprintView({ src, alt, pdfHref, planName }: Props) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative mx-auto block w-full max-w-3xl overflow-hidden rounded-card border border-sand bg-card"
        aria-label={`Open the ${planName} floor plan full screen`}
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          className="plan-inv mx-auto max-h-[50vh] w-full max-w-3xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(min-width: 1152px) 1100px, 100vw"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-paper opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Click to enlarge
        </span>
      </button>

      <p className="mt-3 text-center text-sm">
        <a href={pdfHref} target="_blank" rel="noopener" className="font-semibold text-clay hover:underline">
          Download the {planName} floor plan (PDF)
        </a>
      </p>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${planName} floor plan, full screen`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <Image
            src={src}
            alt={`${planName} floor plan, enlarged`}
            width={1600}
            height={1000}
            className="plan-inv max-h-[88vh] w-auto max-w-full object-contain"
          />
          <div className="mt-4 flex items-center gap-4 text-sm text-paper/80">
            <span>Esc or click to close</span>
            <a
              href={pdfHref}
              target="_blank"
              rel="noopener"
              className="font-semibold text-paper underline"
              onClick={(e) => e.stopPropagation()}
            >
              Open PDF
            </a>
          </div>
        </div>
      )}
    </>
  );
}
