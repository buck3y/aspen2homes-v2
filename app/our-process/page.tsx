import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works: from first call to keys",
  description: `How buying or building with Aspen II Homes works: two paths, reserve and customize or semi-custom, then six stages from first call to keys.`,
};

const stages: [string, string, string | null][] = [
  [
    "Explore",
    "Look at the current release and the six semi-custom floor plans.",
    null,
  ],
  [
    "Talk it through",
    "Share your goals, budget, financing situation and timeline. We tell you which path and programs fit.",
    null,
  ],
  [
    "Choose",
    "Pick a first-release home or one of the six semi-custom models.",
    null,
  ],
  [
    "Review the details",
    "Go over selections, specifications, pricing and contract terms before you commit.",
    null,
  ],
  [
    "Build",
    "Construction with milestone updates along the way. Timing depends on the homesite, permits and conditions.",
    "The California Ranch est. ~3 months; other builds vary",
  ],
  [
    "Move in",
    "Final walkthrough, closing and warranty handoff.",
    null,
  ],
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="How it works"
        blurb="Two ways in, one team. Your exact steps depend on the path you choose; we&rsquo;ll walk you through each one, and we put the terms in writing at every step."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div data-reveal className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col rounded-card border border-clay bg-card p-7 ring-1 ring-clay">
            <p className="label text-clay">Path 01 · Reserve &amp; customize</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              The California Ranch
            </h2>
            <p className="mt-1 text-sm text-muted">1,715 sq ft · Single-story · Tehachapi</p>
            <p className="mt-3 text-base leading-7 text-muted">
              The first homes of the first release. Reserve early and customize your finishes
              before they are built. Ask about pricing terms.
            </p>
            <p className="mt-4 text-lg font-semibold text-ink">From $459,000</p>
            <div className="mt-auto pt-6">
              <Link
                href="/floor-plans/sunset-retreat#reserve"
                className="btn-primary !rounded-full !px-6 !py-3"
              >
                See availability
              </Link>
            </div>
          </div>
          <div className="flex flex-col rounded-card border border-sand bg-bone p-7">
            <p className="label text-muted">Path 02 · Semi-custom</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              Choose your model
            </h2>
            <p className="mt-1 text-sm text-muted">Six layouts · Curated finishes</p>
            <p className="mt-3 text-base leading-7 text-muted">
              Pick from our proven model layouts and personalize the details that matter most. A
              guided path to a brand-new home.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              Pricing for the other models depends on the homesite, finishes and options.
            </p>
            <div className="mt-auto pt-6">
              <Link href="/floor-plans" className="btn-quiet !rounded-full !px-6 !py-3">
                Compare floor plans
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-sand pt-12 lg:grid-cols-[18rem_1fr] lg:gap-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink lg:sticky lg:top-24 lg:self-start">
            Step by step, from first call to keys.
          </h2>
          <div>
            <ol data-reveal className="divide-y divide-sand border-y border-sand">
              {stages.map(([title, text, note], i) => (
                <li
                  key={title}
                  className="grid gap-1 py-5 sm:grid-cols-[3.5rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="tnum font-mono text-sm font-semibold text-clay">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{title}</h3>
                    <p className="mt-1 max-w-2xl text-base leading-7 text-muted">{text}</p>
                    {note && <p className="mt-1 text-sm text-muted">{note}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/floor-plans/sunset-retreat#reserve"
                className="btn-primary !rounded-full !px-6 !py-3"
              >
                Reserve a home
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
