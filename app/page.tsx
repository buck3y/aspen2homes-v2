import Image from"next/image";
import Link from"next/link";
import type { Metadata } from"next";
import HeroSlideshow from "@/components/HeroSlideshow";
import PlanCard from"@/components/PlanCard";
import Faq from"@/components/Faq";
import TestimonialRotator from "@/components/TestimonialRotator";
import {
  faq,
  fromShort,
  offer,
  isLandscaped,
  LANDSCAPED_NOTE,
  plansSorted,
  site,
  sqftRange,
  usd,
} from"@/lib/site";

export const metadata: Metadata = {
  title: `Tehachapi Home Builder: Sunset Retreat from ${fromShort}`,
  description: `Sunset Retreat homes in Tehachapi from ${usd(offer.from)}. Six models, ${sqftRange()} sq ft. 0% down options for eligible first-time buyers. Terms apply.`,
};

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
  "Pictured: Tranquil Oasis · we can build it",
  "Pictured: Sunset Retreat · now reserving · virtually landscaped",
  "Pictured: Enchanted Haven · built in the past · virtually landscaped",
  "Pictured: Sunset Retreat · now reserving · virtually landscaped",
  "Pictured: The Tranquil Abode · we can build it · virtually landscaped",
];

// The past-homes tiles: real photography only (Sunrise View's images are renderings),
// led by the two strongest exteriors.
const BUILT_ORDER = ["the-grand-haven", "tranquil-oasis", "sunset-retreat", "enchanted-haven", "the-tranquil-abode"];
const builtHomes = plansSorted
  .filter((p) => p.photos.length > 0 && p.slug !== "sunrise-view-residence")
  .sort((a, b) => BUILT_ORDER.indexOf(a.slug) - BUILT_ORDER.indexOf(b.slug));
const BUILT_COVER: Record<string, string> = {
  "sunset-retreat": "/assets/photos/sunset-retreat/17.webp",
  "the-tranquil-abode": "/assets/photos/tranquil-abode/01.webp",
};
const builtCover = (p: (typeof plansSorted)[number]) => BUILT_COVER[p.slug] ?? p.photos[0];

export default function HomePage() {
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
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper to-transparent"
          />
          <div className="rise absolute inset-x-0 top-5 z-10 mx-auto flex max-w-6xl justify-start px-5 md:top-6">
            <div className="flex items-center gap-2 rounded-full bg-black/45 px-3.5 py-1.5 backdrop-blur-md min-[380px]:gap-2.5 md:gap-3 md:px-5 md:py-2">
              <span className="text-[11px] font-semibold tracking-wide text-[#f5efe2] md:text-xs">Now reserving</span>
              <span className="text-xs text-[#f5efe2]/85 md:text-base">
                {offer.community}
                <span className="hidden min-[380px]:inline">, {offer.city}</span>
              </span>
            </div>
          </div>
          <div className="relative mx-auto flex min-h-[64vh] max-w-6xl flex-col px-5 pb-36 pt-24 md:min-h-[78vh] md:pb-16 md:pt-20">
            <div className="my-auto max-w-2xl">
              <h1 className="rise rise-1 max-w-2xl font-display text-5xl xl:text-8xl xl:tracking-[-0.03em] font-semibold leading-[0.98] tracking-tight text-[#f5efe2] md:text-7xl">
                Reserve your home now
              </h1>
              <p className="rise rise-2 mt-5 max-w-md text-base leading-7 text-[#f5efe2]/85 md:mt-6 md:text-lg md:leading-8">
                Sunset Retreat model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. <span className="whitespace-nowrap">About {offer.moveIn} to move-in.</span>
              </p>
              <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <Link href="/floor-plans/sunset-retreat#reserve" className="btn-on-photo !rounded-full !px-6 !py-3">
                  Reserve a home
                </Link>
              </div>
              <p className="rise rise-3 tnum mt-8 text-sm font-medium text-[#f5efe2]/80 md:mt-10 md:text-base">
                <span className="block font-semibold text-[#f5efe2] sm:inline">From {usd(offer.from)}</span>
                <span className="hidden sm:inline"> &middot; </span>
                <span className="whitespace-nowrap">1,715 sq ft</span> &middot;{" "}
                <span className="whitespace-nowrap">3 bedrooms (4-bed option)</span> &middot;{" "}
                <span className="whitespace-nowrap">2 baths</span>
              </p>
              <p className="rise rise-3 mt-2 max-w-md text-sm leading-6 text-[#f5efe2]/80 md:text-base md:leading-7">
                {offer.downPayment} down for eligible first-time buyers, and up to {usd(offer.earlyCredit)} in early-buyer
                savings.{" "}
                <Link href="/financing" className="underline decoration-[#f5efe2]/50 underline-offset-4 hover:decoration-[#f5efe2]">
                  Terms apply
                </Link>
                .
              </p>
            </div>
            <div className="rise rise-3 mt-8">
              {bzBadge(
                "inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-black/45 px-4 py-2 backdrop-blur-md md:gap-x-4 md:px-5 md:py-2.5",
              )}
            </div>
          </div>
        </HeroSlideshow>
      </section>


      <section className="pt-16 pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-ink">
            <h2 className="text-3xl font-display font-semibold tracking-tight sm:text-4xl">
              Floor plans you can build
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plansSorted.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
            <Link href="/floor-plans" className="link-sweep text-sm text-ink">
              Compare all six plans
            </Link>
            <Link href="/semi-custom-homes" className="link-sweep text-sm text-ink">
              Semi-custom homes we can build
            </Link>
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-ink">
            <h2 className="text-3xl font-display font-semibold tracking-tight sm:text-4xl">
              Homes we&rsquo;ve built
            </h2>
          </div>
          {/* Big photo tiles, the name set on the photo: two wide on top, three below */}
          <div data-reveal suppressHydrationWarning className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
            {builtHomes.map((p, i) => (
              <Link
                key={p.slug}
                href={`/floor-plans/${p.slug}`}
                className={`dark-grade group relative block overflow-hidden rounded-card ${
                  i < 2
                    ? "col-span-2 aspect-[3/2] lg:col-span-3"
                    : i === 4
                      ? "col-span-2 aspect-[3/2] lg:aspect-[4/3]"
                      : "aspect-[4/3] lg:col-span-2"
                }`}
              >
                <Image
                  src={builtCover(p)}
                  alt={p.name}
                  fill
                  sizes={i < 2 ? "(min-width: 1152px) 560px, 100vw" : "(min-width: 1152px) 370px, 50vw"}
                  quality={90}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                {isLandscaped(builtCover(p)) && (
                  <span className="absolute right-3 top-3 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-[#f5efe2] backdrop-blur-sm">
                    {LANDSCAPED_NOTE}
                  </span>
                )}
                <span className={`absolute inset-x-0 bottom-0 p-4 font-display font-semibold tracking-tight text-[#f5efe2] sm:p-5 sm:text-2xl ${
                    i === 2 || i === 3 ? "text-base" : "text-xl"
                  }`}>
                  {p.name}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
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
          <h2 className="text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-5xl">
            <Faq />
          </div>
        </div>
      </section>
      {/* Closing: one full-bleed photo and the one ask */}
      <section className="dark-grade relative isolate overflow-hidden">
        <Image
          src="/assets/photos/grand-haven/01.webp"
          alt=""
          fill
          sizes="100vw"
          quality={90}
          className="-z-10 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center md:py-36">
          <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-[#f5efe2] md:text-6xl">
            Sunset Retreat is now reserving
          </h2>
          <p className="mt-4 text-base text-[#f5efe2]/85 md:text-lg">
            From {usd(offer.from)} in {offer.city}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/floor-plans/sunset-retreat#reserve" className="btn-on-photo !rounded-full !px-6 !py-3">
              Reserve a home
            </Link>
            <a href={site.phoneHref} className="rounded-full border border-[#f5efe2]/50 px-6 py-3 text-sm font-semibold text-[#f5efe2] transition-colors hover:border-[#f5efe2]">
              Call {site.phone}
            </a>
          </div>
        </div>
        <span className="absolute bottom-4 right-5 rounded-full bg-black/45 px-3.5 py-1.5 text-xs font-medium text-[#f5efe2] backdrop-blur-sm">
          Pictured: The Grand Haven &middot; we can build it &middot; virtually landscaped
        </span>
      </section>
    </>
  );
}

