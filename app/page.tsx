import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PlanCard from "@/components/PlanCard";
import Faq from "@/components/Faq";
import {
  buyingSteps,
  cardKitchenPhoto,
  fromShort,
  offer,
  plans,
  sqftRange,
  usd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Tehachapi Home Builder: Sunset Retreat from ${fromShort}`,
  description: `Sunset Retreat homes in Tehachapi from ${usd(offer.from)}. Six models, ${sqftRange()} sq ft. 0% down options for eligible first-time buyers. Terms apply.`,
};

const stats: [string, string][] = [
  [fromShort, "Sunset Retreat from"],
  [offer.sqft.toLocaleString("en-US"), "Sq ft · Sunset Retreat"],
  ["6", "Home models"],
  [offer.downPayment, "Down option, eligible buyers"],
  [`$${Math.round(offer.earlyCredit / 1000)}K`, "Early savings, up to"],
  [offer.moveIn, "To move-in"],
];

const trust = [
  "Same owners, building in Tehachapi since 1994",
  "Local Tehachapi builder",
  "Serving Tehachapi & eastern Kern County",
  "Equal Housing Opportunity",
  "CSLB #1004058",
];

const advantage: [string, string, string][] = [
  [
    "Financing Advantage",
    "0% Down",
    "Own your brand-new home with zero down payment through qualifying financing programs. We also partner with FHA, VA, and conventional lenders.",
  ],
  [
    "Limited Phase Incentive",
    `Up to ${usd(offer.earlyCredit)}`,
    `Reserve early in the phase and apply up to ${usd(offer.earlyCredit)} directly toward floor plan personalization, interior selections, or financing rate buydowns.`,
  ],
  [
    "Architectural Freedom",
    "6 Models",
    `${sqftRange()} sq ft single- and two-story plans. Every model has a floor plan blueprint, and you choose your finishes.`,
  ],
  [
    "Local Tehachapi Heritage",
    "Since 1994",
    "Building homes in Tehachapi since 1994, first as Aspen Homes, Inc. and, since 2015, as Aspen II Homes, Inc. California licensed contractor, CSLB #1004058.",
  ],
];

export default function HomePage() {
  const firstRelease = plans.filter((p) => p.firstRelease);

  return (
    <>
      {/* Hero: white canvas, big ink headline, photo in a bordered card */}
      <section className="border-b border-sand bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pb-20 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sand bg-bone px-3.5 py-1.5 text-xs font-semibold text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-clay" />
              </span>
              Now reserving phase 1 · {offer.community}, {offer.city}
            </p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              New homes in Tehachapi,{" "}
              <span className="text-clay">from {usd(offer.from)}.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Reserve a {offer.community} home before it&apos;s built, or choose from six
              semi-custom floor plans for Tehachapi mountain living. You pick the finishes —
              we build the home.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/available-homes" className="btn-primary">
                See availability
              </Link>
              <Link href="/floor-plans" className="link-sweep text-sm text-clay">
                Compare floor plans
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-sand pt-6 text-xs font-medium text-muted">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-clay" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Release card */}
          <Link
            href="/available-homes"
            className="group overflow-hidden rounded-card border border-sand bg-paper transition-shadow hover:shadow-md"
            aria-label={`First release, two homes: ${offer.community}, from ${usd(offer.from)}`}
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={cardKitchenPhoto}
                alt="Kitchen with island in the Sunset Retreat model"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-lg font-bold text-ink">{offer.community}</p>
                <p className="text-sm text-muted">
                  From <strong className="text-ink">{usd(offer.from)}</strong>
                </p>
              </div>
              <p className="label mt-1 text-clay">First release · two homes</p>
              <ul className="mt-4 space-y-2 border-t border-sand pt-4 text-sm">
                {offer.release.map(([home, status]) => (
                  <li key={home} className="flex justify-between text-muted">
                    <span>{home}</span>
                    <span className={status === "Reserving" ? "font-semibold text-clay" : ""}>
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </div>

        {/* Stats band */}
        <div className="border-t border-sand bg-bone">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <p className="text-3xl font-bold tracking-tight text-ink">{n}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                    {l}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Advantage */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-ink">
            <p className="eyebrow text-clay">01 — The Aspen Advantage</p>
          </div>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-card border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-12">
            {advantage.map(([kicker, big, text], i) => (
              <div
                key={kicker}
                className={`bg-paper p-8 ${
                  ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"][i]
                }`}
              >
                <p className="label text-clay">{kicker}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{big}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release */}
      <section className="border-y border-sand bg-bone py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full">
              <div className="section-head text-ink">
                <p className="eyebrow text-clay">02 — Phase 1 · two homes reserving</p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                The Sunset Retreat release
              </h2>
            </div>
            <Link href="/available-homes" className="link-sweep text-sm text-clay">
              Full availability
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col justify-center rounded-card bg-ink-2 p-8 text-white">
              <p className="label text-accent-bright">Phase 2 · waitlist</p>
              <p className="mt-3 max-w-xl text-2xl font-bold tracking-tight">
                More homes are coming. Hear about phase 2 first.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-on-dark-muted">
                Reserve your spot and get phase 2 pricing and release dates before anyone else.
              </p>
              <Link href="/contact" className="btn-primary mt-6 self-start">
                Join the waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Model collection */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full">
              <div className="section-head text-ink">
                <p className="eyebrow text-clay">03 — The model collection</p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Six plans, {sqftRange()} sq ft
              </h2>
            </div>
            <Link href="/floor-plans" className="link-sweep text-sm text-clay">
              Compare all floor plans
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.slice(0, 3).map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Steps: the one dark band, like GitHub's dark CTA sections */}
      <section className="bg-ink-2 py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-white">
            <p className="eyebrow text-accent-bright">04 — Simple steps</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">How buying works</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="bg-ink-2 p-8">
                <p className="text-4xl font-bold tracking-tight text-white/20">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-xl font-bold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-on-dark-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + contact */}
      <section className="bg-paper py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="section-head text-ink">
              <p className="eyebrow text-clay">05 — Questions</p>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Common questions
            </h2>
            <div className="mt-8">
              <Faq />
            </div>
          </div>
          <div>
            <LeadForm
              intent="home"
              title="Ready when you are"
              blurb="Tell us your budget and timeline, and we'll follow up within 30 minutes during business hours."
            />
          </div>
        </div>
      </section>
    </>
  );
}
