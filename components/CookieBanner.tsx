"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "aspen2-cookie-ack";

/**
 * California-facing cookie notice. The site runs no tracking cookies and no
 * analytics, so this is a disclosure, not a consent wall: one plain line, a
 * "Got it" button and the privacy policy. If tracking is ever added, it must
 * stay behind this acknowledgment.
 */
export default function CookieBanner() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(KEY)) setShown(true);
  }, []);

  if (!shown) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-16 z-50 border-t border-paper/10 bg-ink px-5 py-4 text-paper md:bottom-0"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        <p className="text-sm text-paper/90">
          This site sets no tracking cookies and runs no analytics. We only keep what you send us
          through our forms.{" "}
          <Link href="/privacy" className="font-semibold text-paper underline">
            Privacy policy
          </Link>
        </p>
        <button
          type="button"
          onClick={() => {
            window.localStorage.setItem(KEY, "1");
            setShown(false);
          }}
          className="rounded-full bg-paper px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-bone"
        >
          Got it
        </button>
      </div>
    </div>
  );
}