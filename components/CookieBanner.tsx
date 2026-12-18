"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";

const KEY = "aspen2-analytics-consent";

// The consent choice lives in localStorage; read it as an external store so the
// server render (and first hydration pass) stays hidden and nothing flashes.
const listeners = new Set<() => void>();
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
};
const undecided = () => window.localStorage.getItem(KEY) === null;
const hiddenOnServer = () => false;

/**
 * California-facing analytics consent bar. A real choice, not a nag: accept
 * loads the configured measurement tools, "Essential only" keeps the site
 * tracker-free. The choice is stored in the browser until it is cleared.
 *
 * Phones: a compact card floating just above the sticky Call/Reserve bar
 * (never over it), buttons side by side. md and up: a full-width bar at the
 * bottom edge. Uses the card surface so it follows light and dark schemes.
 */
export default function CookieBanner() {
  const shown = useSyncExternalStore(subscribe, undecided, hiddenOnServer);
  const ref = useRef<HTMLDivElement>(null);

  // While the banner is up, keyboard focus and anchor jumps scroll clear of it,
  // so a focused field or the Send button is never hidden behind it.
  useEffect(() => {
    const el = ref.current;
    if (!shown || !el) return;
    const root = document.documentElement;
    const apply = () => {
      const top = el.getBoundingClientRect().top;
      root.style.scrollPaddingBottom = `${Math.ceil(root.clientHeight - top) + 8}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      root.style.scrollPaddingBottom = "";
    };
  }, [shown]);

  const choose = (value: "accepted" | "declined") => {
    window.localStorage.setItem(KEY, value);
    listeners.forEach((notify) => notify());
    // Analytics listens for this so an accept takes effect without a reload.
    window.dispatchEvent(new Event("aspen2-consent"));
  };

  if (!shown) return null;

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Analytics consent"
      className="fixed inset-x-3 bottom-[calc(3.8125rem+env(safe-area-inset-bottom)+0.5rem)] z-50 rounded-card border border-sand bg-card p-4 text-ink shadow-[0_12px_40px_-12px_rgba(16,40,11,0.35)] md:inset-x-0 md:bottom-0 md:rounded-none md:border-x-0 md:border-b-0 md:px-5 md:py-4 md:shadow-none"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-center md:gap-x-6">
        <p className="text-xs leading-5 text-muted md:text-center md:text-sm">
          We use measurement tools (Google Analytics and Microsoft Clarity) to see how this site
          is used. Nothing loads without your yes.{" "}
          <Link href="/privacy" className="font-semibold text-ink underline">
            Privacy policy
          </Link>
        </p>
        <div className="grid grid-cols-2 gap-2 md:flex md:shrink-0">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-ink/90"
          >
            Accept analytics
          </button>
          <button
            type="button"
            onClick={() => choose("declined")}
            className="rounded-full border border-ink/40 px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-sand-2"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
