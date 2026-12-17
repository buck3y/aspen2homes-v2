import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { earlyShort, financing, offer, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing & Buyer Incentives",
  description: `0% down option for eligible first-time buyers, up to ${earlyShort} early-buyer savings, FHA, VA and conventional financing for new homes in Tehachapi.`,
};

export default function FinancingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow text-gold">Financing</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        Get into your new home with options that work
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        From 0% down first-time buyer programs to early-buyer credits, we&apos;ll introduce you to
        lenders and explain what may apply to your reservation.
      </p>

      <div className="mt-10 flex flex-wrap gap-2.5">
        {financing.programs.map((p) => (
          <span
            key={p}
            className="rounded-full border border-sand bg-bone px-4 py-2 text-sm font-medium text-ink"
          >
            {p}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {financing.perks.map(([title, text]) => (
          <div key={title} className="rounded-card border border-sand bg-paper p-7">
            <h2 className="font-display text-xl font-semibold text-clay">{title}</h2>
            <p className="mt-2.5 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-8 rounded-card bg-ink p-8 text-bone sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Want to know what you qualify for?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-on-dark-muted">
            We&apos;ll walk you through the programs, current incentives and reservation terms for
            the {offer.community} first release — no obligation, and we put terms in writing.
          </p>
          <p className="mt-4 text-sm text-on-dark-muted">
            Or call <a className="font-semibold text-gold" href={site.phoneHref}>{site.phone}</a> · {site.hours}
          </p>
        </div>
        <div className="[&_input]:!bg-ink [&_input]:!border-ink-2 [&_input]:!text-bone [&_input]:!placeholder:text-on-dark-muted/50">
          <LeadForm intent="financing" compact />
        </div>
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-5 text-muted">{financing.disclaimer}</p>
      <p className="mt-4 text-sm">
        <Link href="/available-homes" className="font-semibold text-clay hover:text-clay-hover">
          See current release details →
        </Link>
      </p>
    </div>
  );
}
