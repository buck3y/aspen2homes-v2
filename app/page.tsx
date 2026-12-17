import Image from"next/image";
import Link from"next/link";
import type { Metadata } from"next";
import LeadForm from"@/components/LeadForm";
import PlanCard from"@/components/PlanCard";
import Faq from"@/components/Faq";
import {
  buyingSteps,
  cardKitchenPhoto,
  fromShort,
  offer,
  plans,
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

export default function HomePage() {
  const firstRelease = plans.filter((p) => p.firstRelease);

  return (
    <>
      {/* Hero — vercel.com: black canvas, headline left, glowing mark center, facts right */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-clay/15 px-3 py-1 text-xs font-semibold text-clay">
              Now reserving
            </span>
            <span className="text-sm text-muted">
              The first two homes at {offer.community}, {offer.city}
            </span>
            <Link
              href="/floor-plans"
              className="rounded-full border border-sand px-4 py-1.5 text-sm text-ink transition-colors hover:border-ink/40"
            >
              See availability ›
            </Link>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 md:grid-cols-2 md:pb-32 md:pt-24">
          <div>
            <h1 className="font-display text-6xl font-semibold leading-[0.98] tracking-tight text-ink md:text-7xl">
              Two homes.
              <br />
              Reserving now.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-muted">
              The Sunset Retreat model: 1,715 sq ft, 3 bedrooms with a 4-bedroom option, 2 baths. About{" "}
              {offer.moveIn} to move-in.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href="/available-homes#reserve" className="btn-primary !rounded-full !px-6 !py-3">
                Reserve a home
              </Link>
              <Link href="/floor-plans" className="btn-quiet !rounded-full !px-6 !py-3">
                See floor plans
              </Link>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(216,164,59,0.16),transparent_65%)]"
            />
            <div className="relative overflow-hidden rounded-card border border-sand">
              <Image
                src="/assets/photos/sunset-retreat/01.webp"
                alt="Sunset Retreat home in Tehachapi with the mountains behind"
                width={1536}
                height={1024}
                className="aspect-[4/3] w-full object-cover"
                priority
              />
              <div className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-paper">
                Reserving now
              </div>
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-full bg-ink/85 px-5 py-3 backdrop-blur-sm">
                <p className="text-sm font-semibold text-paper">Sunset Retreat · Home 1 & Home 2</p>
                <p className="tnum text-sm font-semibold text-paper">From {usd(offer.from)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark banner card, gpt-style: the release in one rounded block */}
      <section className="bg-paper pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-2xl bg-card border border-sand">
            <div className="absolute inset-y-0 right-0 w-full opacity-45 sm:w-2/3">
              <Image
                src={cardKitchenPhoto}
                alt=""
                fill
                sizes="(min-width: 640px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#12100d] via-[#0a0a0a]/85 to-transparent" />
            <div className="relative flex flex-col gap-8 p-8 sm:p-12 md:flex-row md:items-center md:justify-between md:p-16">
              <div className="max-w-xl">
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Home 1 and Home 2 are reserving now.
                </h2>
              </div>
              <Link
                href="/available-homes#reserve"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-sand-2"
              >
                Reserve a home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Advantage */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-10">
            {advantage.map(([kicker, big, text]) => (
              <div
                key={kicker}
                className="grid gap-2 border-t border-sand py-8 first:border-t-0 sm:grid-cols-[14rem_1fr] sm:gap-10"
              >
                <div>
                  <p className="text-2xl font-display font-semibold tracking-tight text-ink">{big}</p>
                  <p className="mt-1 text-sm text-clay">{kicker}</p>
                </div>
                <p className="text-sm leading-7 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release */}
      <section className="bg-bone py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            The Sunset Retreat release
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col items-center justify-center rounded-card bg-card p-8 text-center border border-sand">
              <p className="max-w-xl text-2xl font-display font-semibold tracking-tight text-ink">
                More homes are coming. Hear about phase 2 first.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                Reserve your spot and get phase 2 pricing and release dates before anyone else.
              </p>
              <Link href="/contact" className="btn-primary mt-6">
                Join the waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Model collection */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Six plans, {sqftRange()} sq ft
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.slice(0, 3).map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href="/floor-plans" className="link-sweep text-sm text-ink">
              Compare all six floor plans
            </Link>
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-bone py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            How buying works
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="rounded-card bg-card border border-sand p-8 text-center">
                <p className="text-5xl font-display font-semibold tracking-tight text-sand">
                  {String(i + 1).padStart(2,"0")}
                </p>
                <p className="mt-4 text-xl font-bold text-ink">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + contact */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq />
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h3 className="text-2xl font-display font-semibold tracking-tight text-ink">Ready when you are</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Tell us your budget and timeline, and we&rsquo;ll follow up within 30 minutes
                during business hours. Prefer to talk? Call{""}
                <a className="font-semibold text-clay" href="tel:+16617768635">(661) 776-8635</a>.
              </p>
            </div>
            <LeadForm
              intent="home"
              compact
              title="Send"
            />
          </div>
        </div>
      </section>
    </>
  );
}

