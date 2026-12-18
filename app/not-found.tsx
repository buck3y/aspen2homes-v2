import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pb-20 sm:pt-24">
      <p className="eyebrow text-clay">Error 404</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        We couldn&rsquo;t find that page
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">
        The link may be old, or the address mistyped. Here is where most people are headed.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/floor-plans/sunset-retreat" className="btn-primary">
          For sale
        </Link>
        <Link href="/floor-plans" className="btn-quiet">
          Floor plans
        </Link>
        <Link href="/contact" className="btn-quiet">
          Contact
        </Link>
      </div>
      <p className="mt-10 text-sm leading-6 text-muted">
        Or call us at{" "}
        <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
          {site.phone}
        </a>
        . {site.hours}.
      </p>
    </section>
  );
}
