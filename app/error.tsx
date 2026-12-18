"use client";

import Link from "next/link";
import { site } from "@/lib/site";

/** Last-resort boundary for a page that throws while rendering. */
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pb-20 sm:pt-24" role="alert">
      <p className="eyebrow text-clay">Something went wrong</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        This page didn&rsquo;t load
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">
        It is on our end, not yours. Try again, or reach us directly and we will help.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-quiet">
          Home
        </Link>
      </div>
      <p className="mt-10 text-sm leading-6 text-muted">
        Call{" "}
        <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
          {site.phone}
        </a>{" "}
        or email{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4">
          {site.email}
        </a>
        .
      </p>
    </section>
  );
}
