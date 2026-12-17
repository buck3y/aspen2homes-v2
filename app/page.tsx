import Image from"next/image";
import Link from"next/link";
import type { Metadata } from"next";
import LeadForm from"@/components/LeadForm";
import HeroSlideshow from "@/components/HeroSlideshow";
import PlanCard from"@/components/PlanCard";
import Faq from"@/components/Faq";
import {
  buyingSteps,
  cardKitchenPhoto,
  faq,
  fromShort,
  offer,
  plans,
  plansSorted,
  site,
  sqftRange,
  usd,
} from"@/lib/site";

export const metadata: Metadata = {
  title: `Tehachapi Home Builder: Sunset Retreat from ${fromShort}`,
  description: `Sunset Retreat homes in Tehachapi from ${usd(offer.from)}. Six models, ${sqftRange()} sq ft. 0% down options for eligible first-time buyers. Terms apply.`,
};

const advantage: [string, string, string][] = [
  ["Financing Advantage","0% Down","Own your brand-new home with zero down payment through qualifying financing programs. We also partner with FHA, VA, and conventional lenders.",
  ],
  ["Limited Phase Incentive",
    `Up to ${usd(offer.earlyCredit)}`,
    `Reserve early in the phase and apply up to ${usd(offer.earlyCredit)} directly toward floor plan personalization, interior selections, or financing rate buydowns.`,
  ],
  ["Architectural Freedom","6 Models",
    `${sqftRange()} sq ft single- and two-story plans. Every model has a floor plan blueprint, and you choose your finishes.`,
  ],
  ["Local Tehachapi Heritage","Since 1994","Building homes in Tehachapi since 1994, first as Aspen Homes, Inc. and, since 2015, as Aspen II Homes, Inc. California licensed contractor, CSLB #1004058.",
  ],
];

const heroPlan = plans.find((p) => p.slug === "sunset-retreat")!;
const photos = heroPlan.photos;

export default function HomePage() {
  const firstRelease = plans.filter((p) => p.firstRelease);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero — vercel.com: black canvas, headline left, glowing mark center, facts right */}
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={photos}>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
          <div className="absolute inset-x-0 top-6 z-10 flex justify-center px-5">
            <div className="flex flex-wrap items-center justify-center gap-3 rounded-full bg-black/45 px-5 py-2 backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wide text-[#f5efe2]">Now reserving</span>
              <span className="text-base text-[#f5efe2]/85">
                The first home at {offer.community}, {offer.city}
              </span>
              <Link
                href="/floor-plans"
                className="rounded-full border border-[#f5efe2]/40 px-4 py-1 text-sm text-[#f5efe2] transition-colors hover:bg-white/10"
              >
                See availability ›
              </Link>
            </div>
          </div>
          <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-5 py-20">
            <div className="max-w-2xl">
            <h1 className="max-w-2xl font-display text-6xl font-semibold leading-[0.98] tracking-tight text-[#f5efe2] md:text-7xl">
              Reserving now.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-[#f5efe2]/85">
              The Sunset Retreat model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. About{" "}
              {offer.moveIn} to move-in.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href="/available-homes#reserve" className="btn-on-photo !rounded-full !px-6 !py-3">
                Reserve a home
              </Link>
              <Link
                href="/floor-plans"
                className="!rounded-full border border-[#f5efe2]/40 !px-6 !py-3 text-[#f5efe2] transition-colors hover:bg-white/10"
              >
                See floor plans
              </Link>
            </div>
            <p className="tnum mt-10 text-base font-semibold tracking-wide text-[#f5efe2]/90">
              From {usd(offer.from)} &middot; 1,715 sq ft &middot; 3 bd + 4-bed option &middot; 2 ba
            </p>
            </div>
          </div>
        </HeroSlideshow>
      </section>

      {/* Model collection */}
      <section className="pt-24 pb-6">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Pick your floor plan
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plansSorted.slice(0, 3).map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
          <p className="mt-4 text-center">
            <Link href="/floor-plans" className="link-sweep text-sm text-ink">
              See all six plans
            </Link>
          </p>
        </div>
      </section>

      {/* Availability caveat + building on your land */}
      <section className="pb-16">
        <div className="mx-auto max-w-6xl space-y-6 px-5">
          <p className="text-center text-sm text-muted">
            Pricing and availability change.{" "}
            <Link href="/available-homes" className="font-medium text-clay hover:text-clay-hover">
              See the current release
            </Link>{" "}
            or contact us to confirm what is available today.
          </p>
          <div className="flex flex-col gap-4 rounded-card border border-sand bg-bone p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Building on your own land?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Tell us where the parcel is and when you hope to build. We will tell you honestly
                what a feasibility review involves.
              </p>
            </div>
            <Link
              href="/contact?interest=lot#form"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/90"
            >
              Start the conversation
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ + contact */}
      <section className="pb-24 pt-2">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}

