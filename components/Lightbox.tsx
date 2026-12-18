"use client";

import { useEffect, useRef, type ReactNode, type TouchEvent } from "react";
import Image from "next/image";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
  /** Line drawings (blueprints) invert in dark mode like they do on the page. */
  drawing?: boolean;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  label: string;
  /** Extra links under the image, e.g. the PDF. */
  actions?: ReactNode;
};

/** Horizontal swipe on touch screens; vertical drags still scroll the page. */
export function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => {
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: TouchEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s.x;
      const dy = t.clientY - s.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? onNext : onPrev)();
    },
  };
}

const chevron = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navBtn =
  "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-bone/30 bg-black/50 text-[#f5efe2] transition-colors hover:bg-black/70";

/**
 * Full-screen viewer on a native modal <dialog>: the browser traps focus,
 * inerts the page behind it and handles Esc. We add arrow keys, swipe, a
 * counter, and put focus back on whatever opened it.
 */
export default function Lightbox({ items, index, onIndex, onClose, label, actions }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const many = items.length > 1;
  const item = items[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      if (dialog.open) dialog.close();
      opener?.focus?.();
    };
  }, []);

  const go = (dir: 1 | -1) => onIndex((index + dir + items.length) % items.length);
  const swipe = useSwipe(
    () => many && go(-1),
    () => many && go(1)
  );

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        e.stopPropagation(); // the gallery behind has its own arrow keys
        if (!many) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none flex-col bg-black/[0.97] p-4 text-bone open:flex backdrop:bg-transparent"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="tnum text-sm" aria-live="polite">
          {many && <span className="font-semibold">{index + 1} / {items.length}</span>}
          {many && item.caption && <span className="text-bone/70">{" · "}</span>}
          {item.caption && <span className="text-bone/80">{item.caption}</span>}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-bone/30 px-4 py-1.5 text-sm hover:bg-bone/10"
        >
          Close
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        className="relative mx-auto mt-3 min-h-0 w-full max-w-6xl flex-1 touch-pan-y"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        {...swipe}
      >
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          fill
          sizes="100vw"
          quality={90}
          className={`object-contain ${item.drawing ? "plan-inv" : ""}`}
        />
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${navBtn} left-1 sm:left-3`}>
              {chevron("M15 5l-7 7 7 7")}
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${navBtn} right-1 sm:right-3`}>
              {chevron("M9 5l7 7-7 7")}
            </button>
          </>
        )}
      </div>

      {actions && <div className="mt-3 flex justify-center gap-4 pb-1 text-sm">{actions}</div>}
    </dialog>
  );
}
