import Link from "next/link";
import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PlanCard from "@/components/PlanCard";
import Faq from "@/components/Faq";
import PhotoWall from "@/components/PhotoWall";
import {
  buyingSteps,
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
      {/* Hero: photo wall masked to white, headline centered on top */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden border-b border-sand">
        <PhotoWall />
        {/* Radial paper wash so the headline sits on clean canvas, chooch-style */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 46%, var(--color-paper) 0%, rgba(246,245,242,0.9) 42%, rgba(246,245,242,0.4) 62%, transparent 78%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-paper via-paper/70 to-transparent" />
        <div className="relative mx-auto max-w-4xl px-5 py-28 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-sand bg-paper/80 px-4 py-1.5 text-xs font-semibold text-ink backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-clay" />
            </span>
            Now reserving phase 1 · {offer.community}, {offer.city}
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl lg:text-8xl">
            New homes in
            <br />
            Tehachapi, from{" "}
            <span className="text-clay">{usd(offer.from)}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Reserve a {offer.community} home before it&apos;s built, or choose from six
            semi-custom floor plans for Tehachapi mountain living. You pick the finishes —
            we build the home.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <Link href="/available-homes" className="btn-primary">
              See availability
            </Link>
            <Link href="/floor-plans" className="link-sweep text-sm text-ink">
              Compare floor plans
            </Link>
          </div>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-clay" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <div className="border-b border-sand bg-bone">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([n, l]) => (
            <div key={l} className="text-center">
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

      {/* Advantage */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center text-clay">The Aspen Advantage</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {advantage.map(([kicker, big, text]) => (
              <div key={kicker} className="rounded-card border border-sand bg-paper p-8">
                <p className="label text-clay">{kicker}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{big}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release */}
      <section className="border-y border-sand bg-bone py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center text-clay">Phase 1 · two homes reserving</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            The Sunset Retreat release
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col justify-center rounded-card border border-sand bg-paper p-8">
              <p className="label text-clay">Phase 2 · waitlist</p>
              <p className="mt-3 max-w-xl text-2xl font-bold tracking-tight text-ink">
                More homes are coming. Hear about phase 2 first.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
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
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center text-clay">The model collection</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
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
      <section className="border-t border-sand bg-bone py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center text-clay">Simple steps</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How buying works
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="rounded-card border border-sand bg-paper p-8 text-center">
                <p className="text-5xl font-bold tracking-tight text-sand">
                  {String(i + 1).padStart(2, "0")}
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
          <p className="eyebrow text-center text-clay">Questions</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq />
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-ink">Ready when you are</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Tell us your budget and timeline, and we&apos;ll follow up within 30 minutes
                during business hours. Prefer to talk? Call{" "}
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
