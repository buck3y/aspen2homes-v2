import Image from"next/image";
import Link from"next/link";
import type { Metadata } from"next";
import HeroSlideshow from "@/components/HeroSlideshow";
import PlanCard from"@/components/PlanCard";
import Faq from"@/components/Faq";
import TestimonialRotator from "@/components/TestimonialRotator";
import {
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
  title: `Tehachapi Home Builder: The California Ranch from ${fromShort}`,
  description: `The California Ranch homes in Tehachapi from ${usd(offer.from)}. Six models, ${sqftRange()} sq ft. 0% down options for eligible first-time buyers. Terms apply.`,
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
// The hero shows only the strongest shots: rear with the hills, the side
// elevation under open sky, the kitchen. All 17 stay on the plan page.
const photos = [
  "/assets/photos/tranquil-oasis/01.webp",
  "/assets/photos/sunset-retreat/02.webp",
  "/assets/photos/enchanted-haven/01.webp",
  "/assets/photos/sunset-retreat/17.webp",
  "/assets/photos/tranquil-abode/02.webp",
];
// Every slide names the home it shows and its status, so a portfolio reel
// under one offer never implies a photo is the one being reserved.
const photoLabels = [
  "The Rambler · we can build it",
  "The California Ranch · now reserving",
  "The Post-and-Beam · built in the past",
  "The California Ranch · now reserving",
  "The Two-Story · we can build it",
];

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
  const bzBadge = (cls: string) => (
    <a
      href="https://www.buildzoom.com/contractor/aspen-ii-homes-ca"
      target="_blank"
      rel="noreferrer"
      className={cls}
    >
      <span className="text-sm font-medium text-[#f5efe2]">Top 2% of California contractors</span>
      <span className="inline-flex items-center gap-2">
        <span className="text-[10px] font-semibold tracking-wider text-[#f5efe2]/80">BZ SCORE</span>
        <span className="tnum text-base font-semibold text-[#f5efe2]">116</span>
        <span className="h-1.5 w-8 overflow-hidden rounded-full bg-[#f5efe2]/30" aria-hidden>
          <span className="block h-full w-3/4 rounded-full bg-[#3fc0a0]" />
        </span>
      </span>
      <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1.5">
        <Image
          src="/assets/buildzoom-logo.png"
          alt="BuildZoom"
          width={976}
          height={140}
          className="h-3.5 w-auto"
        />
      </span>
    </a>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero — vercel.com: black canvas, headline left, glowing mark center, facts right */}
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={photos} labels={photoLabels}>
          <div aria-hidden className="hero-overlay absolute inset-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent"
          />
          <div className="rise absolute inset-x-0 top-5 z-10 flex justify-center px-4 md:top-6 md:px-5">
            <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-full bg-black/45 px-4 py-1.5 backdrop-blur-md md:gap-3 md:px-5 md:py-2">
              <span className="text-[11px] font-semibold tracking-wide text-[#f5efe2] md:text-xs">Now reserving</span>
              <span className="text-xs text-[#f5efe2]/85 md:text-base">
                {offer.community}, {offer.city}
              </span>
            </div>
          </div>
          <div className="relative mx-auto flex min-h-[64vh] max-w-7xl flex-col justify-center px-5 pb-12 pt-24 md:min-h-[78vh] md:pb-20 md:pt-20">
            <div className="max-w-2xl">
              <h1 className="rise rise-1 max-w-2xl font-display text-5xl xl:text-8xl xl:tracking-[-0.03em] font-semibold leading-[0.98] tracking-tight text-[#f5efe2] md:text-7xl">
                Reserve your home now
              </h1>
              <p className="rise rise-2 mt-5 max-w-md text-base leading-7 text-[#f5efe2]/85 md:mt-6 md:text-lg md:leading-8">
                The California Ranch model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. About{" "}
                {offer.moveIn} to move-in.
              </p>
              <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <Link href="/floor-plans/sunset-retreat#reserve" className="btn-on-photo !rounded-full !px-6 !py-3">
                  Reserve a home
                </Link>
              </div>
              <p className="rise rise-3 tnum mt-8 text-sm font-medium text-[#f5efe2]/80 md:mt-10 md:text-base">
                <span className="font-semibold text-[#f5efe2]">From {usd(offer.from)}</span>{" "}
                &middot; 1,715 sq ft &middot; 3 bedrooms (4-bed option) &middot; 2 baths
              </p>
              {bzBadge(
                "mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-black/45 px-4 py-2 backdrop-blur-md md:absolute md:bottom-10 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:gap-x-4 md:gap-y-2 md:px-5 md:py-2.5",
              )}
            </div>
          </div>
        </HeroSlideshow>
      </section>


      <section className="pt-16 pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-ink">
            <span className="text-sm font-semibold text-clay">01</span>
            <h2 className="text-3xl font-display font-semibold tracking-tight sm:text-4xl">
              Homes we can build
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plansSorted.slice(0, 3).map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-6 text-center">
            <Link href="/floor-plans" className="link-sweep text-sm text-ink">
              See all six plans
            </Link>
            <Link href="/semi-custom-homes" className="link-sweep text-sm text-ink">
              Semi-custom homes we can build
            </Link>
          </p>
        </div>
      </section>

      <section className="pb-4">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-ink">
              <span className="text-sm font-semibold text-clay">02</span>
              <h2 className="text-3xl font-display font-semibold tracking-tight sm:text-4xl">
                Floor plans we&rsquo;ve done in the past
              </h2>
            </div>
          <div data-reveal className="mt-12 flex flex-wrap justify-center gap-6">
            {plansSorted
              // The Ranchero's only images are artist renderings (disclosed on its
              // plan page); it rejoins this strip when real photos exist.
              .filter((p) => p.photos.length > 0 && p.slug !== "sunrise-view-residence")
              // Lead the strip with the brightest, most finished lot in the set.
              .sort((a, b) => Number(b.slug === "tranquil-oasis") - Number(a.slug === "tranquil-oasis"))
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/floor-plans/${p.slug}`}
                  className="dark-grade group block w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <Image
                    src={
                      p.slug === "sunset-retreat"
                        ? "/assets/photos/sunset-retreat/17.webp"
                        : p.folder === "tranquil-abode"
                          ? "/assets/photos/tranquil-abode/02.webp"
                          : p.photos[0]
                    }
                    alt={p.name}
                    width={800}
                    height={600}
                    className="aspect-[4/3] w-full rounded-card object-cover"
                  />
                  <p className="mt-2 text-sm font-medium text-ink group-hover:text-clay">
                    {p.name}
                  </p>
                </Link>
              ))}
          </div>
          <p className="mt-6 text-center">
            <Link href="/gallery" className="link-sweep text-sm text-ink">
              Full photo gallery
            </Link>
          </p>
        </div>
      </section>

      {/* Reviews + FAQ */}
      <section className="border-y border-sand bg-bone py-16">
        <h2 className="text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
          What our clients have said
        </h2>
        <TestimonialRotator />
      </section>
      <section className="pb-24 pt-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-5xl">
            <Faq />
          </div>
        </div>
      </section>
      {/* Model collection */}
    </>
  );
}

