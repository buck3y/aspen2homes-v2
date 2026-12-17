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
        {/* Mobile: copy on cream first, then the photo as a whole card */}
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-9 md:hidden">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold tracking-wide text-paper">
              Now reserving
            </span>
            <span className="text-xs text-muted">
              {offer.community}, {offer.city}
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink">
            Reserve your <em>home</em> now
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">
            The California Ranch model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. About{" "}
            {offer.moveIn} to move-in.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/floor-plans/sunset-retreat#reserve" className="btn-primary !rounded-full !px-5 !py-2.5 text-sm">
              Reserve a home
            </Link>
          </div>
          <p className="tnum mt-6 text-sm font-medium text-muted">
            <span className="text-base font-semibold text-ink">From {usd(offer.from)}</span> &middot; 1,715 sq
            ft &middot; 3 bedrooms (4-bed option) &middot; 2 baths
          </p>
        </div>
        <div className="px-4 pb-5 md:px-0 md:pb-0">
        <HeroSlideshow photos={photos} wrapperClassName="aspect-[4/3] w-full rounded-card md:aspect-auto md:rounded-none">
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-black/75 via-black/45 to-black/10 md:block" />
          <div className="absolute inset-x-0 top-6 z-10 hidden justify-center px-5 md:flex">
            <div className="flex flex-wrap items-center justify-center gap-3 rounded-full bg-black/45 px-5 py-2 backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wide text-[#f5efe2]">Now reserving</span>
              <span className="text-base text-[#f5efe2]/85">
                The first home at {offer.community}, {offer.city}
              </span>
            </div>
          </div>
          <div className="relative mx-auto hidden min-h-[78vh] max-w-7xl flex-col justify-center px-5 py-20 md:flex">
            <div className="max-w-2xl">
              <h1 className="max-w-2xl font-display text-6xl font-semibold leading-[0.98] tracking-tight text-[#f5efe2] md:text-7xl">
                Reserve your <em>home</em> now
              </h1>
              <p className="mt-6 max-w-md text-lg leading-8 text-[#f5efe2]/85">
                The California Ranch model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. About{" "}
                {offer.moveIn} to move-in.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link href="/floor-plans/sunset-retreat#reserve" className="btn-on-photo !rounded-full !px-6 !py-3">
                  Reserve a home
                </Link>
              </div>
              <p className="tnum mt-10 text-base font-semibold tracking-wide text-[#f5efe2]/90">
                From {usd(offer.from)} &middot; 1,715 sq ft &middot; 3 bedrooms (4-bed option) &middot; 2 baths
              </p>
            </div>
          </div>
          {bzBadge(
            "absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full bg-black/45 px-5 py-2.5 backdrop-blur-md md:inline-flex",
          )}
        </HeroSlideshow>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-6 text-center md:hidden">
          {bzBadge(
            "mx-auto inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full bg-ink px-5 py-2.5",
          )}
        </div>
      </section>


      <section className="pt-16 pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Homes we can build
          </h2>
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
          <h2 className="text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Floor plans we&rsquo;ve done in the past
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plansSorted
              .filter((p) => p.photos.length > 0)
              .map((p) => (
                <Link key={p.slug} href={`/floor-plans/${p.slug}`} className="group block">
                  <Image
                    src={p.photos[0]}
                    alt={p.name}
                    width={800}
                    height={600}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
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

      {/* FAQ + contact */}
      <section className="pt-12">
        <figure className="mx-auto max-w-3xl rounded-2xl border border-sand bg-bone px-8 py-10 text-center sm:px-12">
          <span
            className="text-lg tracking-widest text-[#e8a020]"
            role="img"
            aria-label="Rated 5 out of 5 stars"
          >
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </span>
          <blockquote className="mt-4 text-lg leading-8 text-ink">
            &ldquo;Awesome experience with our home. They were extremely detailed and very
            communicative and up-front. We had a few requests, including making alterations to the
            cabinets and fencing, and they were more than happy to oblige. If you want a high
            quality, brand new house in Ridgecrest, they are definitely the only way to go.&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="font-semibold text-ink">Joe D.</span>
            <span>Ridgecrest home, August 2021</span>
            <a
              href="https://www.buildzoom.com/contractor/aspen-ii-homes-ca#!#reviews"
              target="_blank"
              rel="noreferrer"
              className="link-sweep text-ink"
            >
              Read all reviews on BuildZoom &#8599;
            </a>
          </figcaption>
        </figure>
      </section>
      <section className="pb-24 pt-2">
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

