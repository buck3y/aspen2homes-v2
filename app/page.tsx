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

// Faint blueprint grid behind dark sections — a nod to the plans, at 4% opacity.
const gridBg: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(248,243,231,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(248,243,231,0.05) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
};

export default function HomePage() {
  const firstRelease = plans.filter((p) => p.firstRelease);

  return (
    <>
      {/* Hero: type-led on ink, photo earns its place in the release card */}
      <section className="relative overflow-hidden bg-ink text-bone" style={gridBg}>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #c98a00 0%, transparent 65%)" }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-28 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pb-24 lg:pt-36">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-bone/25 bg-bone/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-bone">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Now reserving phase 1 · {offer.community}, {offer.city}
            </p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              New homes in
              <br />
              Tehachapi, <span className="text-gold">from {usd(offer.from)}.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-on-dark-muted sm:text-lg">
              Reserve a {offer.community} home before it&apos;s built, or choose from six
              semi-custom floor plans for Tehachapi mountain living. You pick the finishes —
              we build the home.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <Link href="/available-homes" className="btn-gold">
                See availability
              </Link>
              <Link href="/floor-plans" className="link-sweep text-bone">
                Compare floor plans
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-bone/10 pt-6 text-xs font-medium tracking-wide text-on-dark-muted">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Release card: the kitchen photo carries the visual weight */}
          <Link
            href="/available-homes"
            className="group overflow-hidden rounded-card border border-bone/15 bg-ink-2/60 backdrop-blur-sm transition-colors hover:border-gold/40"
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
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <p className="absolute bottom-3 left-4 label text-gold">
                First release · two homes
              </p>
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-2xl font-semibold">{offer.community}</p>
                <p className="text-sm text-on-dark-muted">
                  From <strong className="text-bone">{usd(offer.from)}</strong>
                </p>
              </div>
              <ul className="mt-4 space-y-2 border-t border-bone/10 pt-4 text-sm">
                {offer.release.map(([home, status]) => (
                  <li key={home} className="flex justify-between text-on-dark-muted">
                    <span>{home}</span>
                    <span className={status === "Reserving" ? "font-semibold text-gold" : ""}>
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </div>

        {/* Stats band */}
        <div className="relative border-t border-bone/10">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <p className="font-display text-3xl font-semibold text-gold">{n}</p>
                  <p className="mt-1 text-[11px] font-medium tracking-wide text-on-dark-muted uppercase">
                    {l}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Advantage: dark editorial band */}
      <section className="bg-ink-2 py-20 text-bone" style={gridBg}>
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-bone">
            <p className="eyebrow text-gold">01 — The Aspen Advantage</p>
          </div>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-12">
            {advantage.map(([kicker, big, text], i) => (
              <div
                key={kicker}
                className={`bg-ink-2 p-8 ${
                  ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"][i]
                }`}
              >
                <p className="font-display text-4xl font-semibold text-bone/15">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 label text-gold">{kicker}</p>
                <p className="mt-2 font-display text-3xl font-semibold">{big}</p>
                <p className="mt-3 text-sm leading-6 text-on-dark-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release: light */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full">
              <div className="section-head text-ink">
                <p className="eyebrow text-clay">02 — Phase 1 · two homes reserving</p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
                The Sunset Retreat release
              </h2>
            </div>
            <Link href="/available-homes" className="link-sweep text-sm text-clay hover:text-clay-hover">
              Full availability
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col justify-center rounded-card bg-ink p-8 text-bone">
              <p className="label text-gold">Phase 2 · waitlist</p>
              <p className="mt-3 max-w-xl font-display text-2xl font-semibold">
                More homes are coming. Hear about phase 2 first.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-on-dark-muted">
                Reserve your spot and get phase 2 pricing and release dates before anyone else.
              </p>
              <Link href="/contact" className="btn-gold mt-6 self-start">
                Join the waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Model collection: light */}
      <section className="bg-bone py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full">
              <div className="section-head text-ink">
                <p className="eyebrow text-clay">03 — The model collection</p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Six plans, {sqftRange()} sq ft
              </h2>
            </div>
            <Link href="/floor-plans" className="link-sweep text-sm text-clay hover:text-clay-hover">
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

      {/* Steps: dark */}
      <section className="bg-ink py-20 text-bone">
        <div className="mx-auto max-w-6xl px-5">
          <div className="section-head text-bone">
            <p className="eyebrow text-gold">04 — Simple steps</p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">How buying works</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-bone/10 bg-bone/10 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="bg-ink p-8">
                <p className="font-display text-5xl font-semibold text-gold/25">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 font-display text-xl font-semibold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-on-dark-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + contact: light */}
      <section className="bg-paper py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="section-head text-ink">
              <p className="eyebrow text-clay">05 — Questions</p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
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
