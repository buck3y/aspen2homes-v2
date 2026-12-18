"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

type Props = {
  src: string;
  alt: string;
  pdfHref: string;
  planName: string;
};

/**
 * The blueprint on a framed sheet (white in light mode, black with light
 * lines in dark mode). Click the sheet and it opens large; the PDF, which is
 * vector and sharper than the image, is one link away.
 */
export default function BlueprintView({ src, alt, pdfHref, planName }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge the floor plan for ${planName}`}
        className="group relative block aspect-square w-full max-w-xl lg:max-w-none cursor-zoom-in overflow-hidden rounded-card border border-sand bg-white dark:bg-black"
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="plan-inv object-contain p-4 sm:p-6 dark:opacity-90"
          sizes="(min-width: 1152px) 650px, (min-width: 1024px) 55vw, 100vw"
          quality={90}
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-paper">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Enlarge
        </span>
      </button>

      <p className="mt-3 text-sm">
        <a href={pdfHref} target="_blank" rel="noopener" className="font-semibold text-clay hover:underline">
          Download {planName} floor plan (PDF)
        </a>
      </p>

      {open && (
        <Lightbox
          label={`${planName} floor plan, full screen`}
          index={0}
          onIndex={() => {}}
          onClose={() => setOpen(false)}
          items={[{ src, alt: `${planName} floor plan, enlarged`, drawing: true }]}
          actions={
            <a href={pdfHref} target="_blank" rel="noopener" className="font-semibold text-bone underline">
              Open PDF
            </a>
          }
        />
      )}
    </>
  );
}
