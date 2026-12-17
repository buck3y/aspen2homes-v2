"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "aspen2-analytics-consent";

/**
 * California-facing analytics consent bar. A real choice, not a nag: accept
 * loads the configured measurement tools, "Essential only" keeps the site
 * tracker-free. The choice is stored in the browser until it is cleared.
 */
export default function CookieBanner() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(KEY)) setShown(true);
  }, []);

  const choose = (value: "accepted" | "declined") => {
    window.localStorage.setItem(KEY, value);
    setShown(false);
  };

  if (!shown) return null;

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="fixed inset-x-0 bottom-16 z-50 border-t border-paper/10 bg-ink px-4 py-3 text-paper md:bottom-0 md:px-5 md:py-4"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        <p className="text-xs leading-5 text-paper/90 md:text-sm">
          We use measurement tools (Google Analytics and Microsoft Clarity) to see how this site
          is used. Nothing loads without your yes.{" "}
          <Link href="/privacy" className="font-semibold text-paper underline">
            Privacy policy
          </Link>
        </p>
        <span className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-paper px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-bone"
          >
            Accept analytics
          </button>
          <button
            type="button"
            onClick={() => choose("declined")}
            className="rounded-full border border-paper/40 px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-paper/10"
          >
            Essential only
          </button>
        </span>
      </div>
    </div>
  );
}
