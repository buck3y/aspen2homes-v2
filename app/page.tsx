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
      {/* Hero — learn.chatgpt.com: white canvas, centered medium-weight type, pill row */}
      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-20 text-center md:pb-28 md:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full bg-sand-2 px-4 py-1.5 text-xs font-semibold text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-clay" />
            </span>
            Now reserving · {offer.community}, {offer.city}
          </p>
          <h1 className="mt-8 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Two new homes in Tehachapi, reserving now.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
            The first release at {offer.community}: {offer.sqft.toLocaleString("en-US")} square
            feet, three bedrooms, from {usd(offer.from)}. Reserve one and pick your finishes
            before it&apos;s built.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/available-homes#reserve" className="btn-primary !rounded-full !px-6">
              Reserve a home →
            </Link>
            <Link href="/floor-plans" className="btn-quiet !rounded-full !px-6">
              See floor plans
            </Link>
          </div>
          <p className="mt-5 text-sm font-medium text-muted">
            From {usd(offer.from)} · {offer.moveIn} to move-in · 0% down eligible · call{" "}
            <a href={site.phoneHref} className="font-semibold text-ink underline decoration-sand underline-offset-2">
              {site.phone}
            </a>
          </p>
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

      {/* Dark banner card, gpt-style: the release in one rounded block */}
      <section className="bg-paper pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-3xl bg-ink">
            <div className="absolute inset-y-0 right-0 w-full opacity-45 sm:w-2/3">
              <Image
                src={cardKitchenPhoto}
                alt=""
                fill
                sizes="(min-width: 640px) 66vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
            </div>
            <div className="relative flex flex-col gap-8 p-8 sm:p-12 md:flex-row md:items-center md:justify-between md:p-16">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                  First release · {offer.city}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Home 1 and Home 2 are reserving now.
                </h2>
                <p className="mt-3 leading-7 text-white/75">
                  The {offer.sqft.toLocaleString("en-US")} sq ft {offer.community} model from{" "}
                  {usd(offer.from)}. Phase 2 hasn&apos;t broken ground — the waitlist opens when it
                  does.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {offer.release.map(([home, status]) => (
                    <span
                      key={home}
                      className={
                        status === "Reserving"
                          ? "rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                          : "rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70"
                      }
                    >
                      {home} · {status}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/available-homes#reserve"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand-2"
              >
                Reserve a home →
              </Link>
            </div>
          </div>
        </div>
      </section>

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
          <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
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
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            The Sunset Retreat release
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {firstRelease.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
            <div className="flex flex-col justify-center rounded-card bg-paper p-8 shadow-soft">
              <p className="label text-clay">Phase 2 · waitlist</p>
              <p className="mt-3 max-w-xl text-2xl font-display font-semibold tracking-tight text-ink">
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
          <p className="eyebrow text-center text-clay">Simple steps</p>
          <h2 className="mx-auto mt-3 text-center text-3xl font-display font-semibold tracking-tight text-ink sm:text-4xl">
            How buying works
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {buyingSteps.map(([title, text], i) => (
              <li key={title} className="rounded-card bg-card shadow-soft p-8 text-center">
                <p className="text-5xl font-display font-semibold tracking-tight text-sand">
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
