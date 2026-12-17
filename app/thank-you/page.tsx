import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-2 font-display text-3xl text-clay" aria-hidden>
        ✓
      </span>
      <h1 className="mt-6 font-display text-4xl font-semibold text-ink">Thank you — we got it.</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">
        We&rsquo;ll follow up {site.followUp}. If it&rsquo;s urgent, call us and we&rsquo;ll take care
        of you right away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={site.phoneHref} className="btn-primary">
          Call {site.phone}
        </a>
        <Link href="/floor-plans" className="btn-ghost !text-clay hover:!bg-sand-2">
          Browse floor plans
        </Link>
      </div>
    </div>
  );
}
