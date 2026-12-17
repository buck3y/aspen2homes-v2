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
  site,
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
      {/* Hero — full-bleed photo, homelight style: white type, pill CTA bar */}
      <section className="relative overflow-hidden">
        <Image
          src={cardKitchenPhoto}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031126]/85 via-[#031126]/55 to-[#034c8c]/15" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Two new homes in Tehachapi, reserving now.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
              The first release at {offer.community}: {offer.sqft.toLocaleString("en-US")} square
              feet, three bedrooms, from {usd(offer.from)}. Reserve one and pick your finishes
              before it&apos;s built.
            </p>

            {/* White pill bar with the CTA inside, like homelight's offer search */}
            <div className="mt-9 flex w-full max-w-xl items-center gap-3 rounded-full bg-white p-2 pl-6 shadow-soft">
              <a
                href={site.phoneHref}
                className="hidden items-center gap-2 text-sm font-semibold text-ink sm:flex"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-clay"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {site.phone}
              </a>
              <Link
                href="/available-homes#reserve"
                className="btn-primary ml-auto !rounded-full !px-6"
              >
                Reserve a home
              </Link>
            </div>
            <p className="mt-3 text-sm font-medium text-white/75">
              From {usd(offer.from)} · {offer.moveIn} to move-in · 0% down eligible · finish
              selections before build
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip, like the press-logo row under homelight's hero */}
      <div className="border-b border-sand bg-paper py-5">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {trust.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      {/* Reservation band: the page's job in one line, then straight to the board */}
      <div className="border-b border-sand bg-bone py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
            First release:
            {offer.release.map(([home, status]) => (
              <span
                key={home}
                className={
                  status === "Reserving"
                    ? "rounded-full bg-clay px-3 py-0.5 text-xs font-semibold text-white"
                    : "rounded-full bg-taupe px-3 py-0.5 text-xs font-semibold text-ink"
                }
              >
                {home} · {status}
              </span>
            ))}
          </p>
          <Link href="/available-homes#reserve" className="btn-primary !rounded-full !px-5 !py-2">
            Reserve a home
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-bone">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([n, l]) => (
            <div key={l} className="text-center">
              <dt className="sr-only">{l}</dt>
              <dd>
                <p className="text-3xl font-display font-bold tracking-tight text-ink">{n}</p>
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
          <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl">
            Why buyers choose Aspen II Homes
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {advantage.map(([kicker, big, text]) => (
              <div key={kicker} className="rounded-card bg-paper p-8 shadow-soft">
                <p className="label text-clay">{kicker}</p>
                <p className="mt-2 text-3xl font-display font-bold tracking-tight text-ink">{big}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First release */}
      <section className="bg-bone py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-center text-clay">Phase 1 · two homes reserving</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl">
            The Sunset Retreat release
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col justify-center rounded-card bg-paper p-8 shadow-soft">
              <p className="label text-clay">Phase 2 · waitlist</p>
              <p className="mt-3 max-w-xl text-2xl font-display font-bold tracking-tight text-ink">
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
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl">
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
          <p className="eyebrow text-center text-clay">Simple steps</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl">
            How buying works
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="rounded-card bg-card shadow-soft p-8 text-center">
                <p className="text-5xl font-display font-bold tracking-tight text-sand">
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
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq />
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h3 className="text-2xl font-display font-bold tracking-tight text-ink">Ready when you are</h3>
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
