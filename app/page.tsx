import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PlanCard from "@/components/PlanCard";
import Faq from "@/components/Faq";
import {
  buyingSteps,
  fromShort,
  heroPhoto,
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
  `Same owners, building in Tehachapi since 1994`,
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
      {/* Hero */}
      <section className="relative -mt-[68px] flex min-h-[92svh] items-end pb-16 pt-32">
        <Image
          src={heroPhoto}
          alt="Sunset Retreat model exterior with the Tehachapi mountains behind it"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-bone/30 bg-ink/40 px-4 py-1.5 text-xs font-semibold tracking-wide text-bone backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Now reserving phase 1 · {offer.community}, {offer.city}
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
              {offer.community} homes in Tehachapi{" "}
              <em className="text-gold not-italic">from {usd(offer.from)}.</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-bone/85 sm:text-lg">
              Reserve an upcoming new home at {offer.community}, or choose from our six
              semi-custom floor plans for Tehachapi mountain living.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-xs font-medium tracking-wide text-bone/75">
              <span>Building in Tehachapi since 1994</span>
              <span aria-hidden>·</span>
              <span>CSLB #1004058</span>
              <span aria-hidden>·</span>
              <span>0% Down Eligible</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/available-homes" className="btn-gold">
                See Sunset Retreat availability
              </Link>
              <Link href="/floor-plans" className="btn-ghost !text-bone hover:!bg-bone/10">
                Compare floor plans
              </Link>
            </div>
          </div>

          {/* Release card */}
          <Link
            href="/available-homes"
            className="hidden rounded-card border border-bone/20 bg-ink/55 p-5 backdrop-blur-md transition-colors hover:bg-ink/70 lg:block"
            aria-label={`First release, two homes: ${offer.community}, from ${usd(offer.from)}`}
          >
            <p className="label text-gold">First release · two homes</p>
            <p className="mt-2 font-display text-3xl font-semibold text-bone">{offer.community}</p>
            <p className="mt-1 text-bone/80">
              From <strong className="text-bone">{usd(offer.from)}</strong>
            </p>
            <ul className="mt-4 space-y-2 border-t border-bone/15 pt-4 text-sm">
              {offer.release.map(([home, status]) => (
                <li key={home} className="flex justify-between text-bone/80">
                  <span>{home}</span>
                  <span className={status === "Reserving" ? "font-semibold text-gold" : ""}>{status}</span>
                </li>
              ))}
            </ul>
          </Link>
        </div>
      </section>

      {/* Trust bar */}
      <section aria-label="About Aspen II Homes" className="border-b border-sand bg-bone">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 text-xs font-medium tracking-wide text-muted">
          {trust.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Stats */}
      <section aria-label="At a glance" className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([n, l]) => (
            <div key={l} className="reveal">
              <p className="font-display text-3xl font-semibold text-clay sm:text-4xl">{n}</p>
              <p className="mt-1 text-xs font-medium tracking-wide text-muted uppercase">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Advantage */}
      <section className="bg-bone py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-gold reveal">The Aspen Advantage</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl reveal">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {advantage.map(([kicker, big, text]) => (
              <div key={kicker} className="reveal rounded-card border border-sand bg-paper p-7">
                <p className="label text-muted">{kicker}</p>
                <p className="mt-2 font-display text-3xl font-semibold text-clay">{big}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-gold reveal">Phase 1 · Two homes reserving</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl reveal">
              The Sunset Retreat release
            </h2>
          </div>
          <Link href="/available-homes" className="text-sm font-semibold text-clay hover:text-clay-hover reveal">
            Full availability →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {firstRelease.map((p) => (
            <div key={p.slug} className="reveal">
              <PlanCard plan={p} />
            </div>
          ))}
          <div className="reveal flex flex-col justify-center rounded-card border border-dashed border-sand bg-bone p-8 md:col-span-1">
            <p className="font-display text-2xl font-semibold text-ink">Phase 2 · Waitlist</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              More Sunset Retreat homes are planned. Join the list to hear about phase 2
              pricing and release dates first.
            </p>
            <Link href="/contact" className="btn-primary mt-6 self-start">
              Join the waitlist
            </Link>
          </div>
        </div>
      </section>

      {/* Model collection */}
      <section className="bg-bone py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold reveal">The model collection</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl reveal">
                Six plans, {sqftRange()} sq ft
              </h2>
            </div>
            <Link href="/floor-plans" className="text-sm font-semibold text-clay hover:text-clay-hover reveal">
              Compare all floor plans →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.slice(0, 3).map((p) => (
              <div key={p.slug} className="reveal">
                <PlanCard plan={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow text-gold reveal">Simple steps</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl reveal">
          How buying works
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {buyingSteps.map(([title, text], i) => (
            <li key={title} className="reveal rounded-card border border-sand bg-paper p-7">
              <p className="font-display text-4xl font-semibold text-sand">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-display text-xl font-semibold text-ink">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ + contact */}
      <section className="bg-bone py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-gold reveal">Questions</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl reveal">
              Common questions
            </h2>
            <div className="mt-8">
              <Faq />
            </div>
          </div>
          <div className="reveal">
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
