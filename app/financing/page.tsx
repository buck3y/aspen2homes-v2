import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import PaymentEstimator from "@/components/PaymentEstimator";
import PageHero from "@/components/PageHero";
import { earlyShort, financing, offer, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing & Buyer Incentives",
  description: `0% down option for eligible first-time buyers, up to ${earlyShort} early-buyer savings, FHA, VA and conventional financing for new homes in Tehachapi.`,
};

export default function FinancingPage() {
  return (
    <>
      <PageHero
        title="Financing"
        blurb="From 0% down first-time buyer programs to early-buyer credits, we'll introduce you to lenders and explain what may apply to your reservation."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="flex flex-wrap gap-2.5">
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
          <div key={title} className="rounded-card bg-card border border-sand p-7">
            <h2 className="font-display text-xl font-semibold text-clay">{title}</h2>
            <p className="mt-2.5 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-card border border-sand bg-bone p-7">
        <p className="text-base font-semibold text-ink">We are a home builder, not a lender.</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Programs are offered by lenders and are subject to eligibility, approval and terms. Ask us for
          the current warranty document and what it covers, and we put every incentive term in writing
          before you rely on it.
        </p>
        <p className="mt-3 text-sm">
          <Link href="/guides/first-time-buyer-programs-kern-county" className="font-semibold text-clay hover:underline">
            First-time buyer programs
          </Link>{" "}
          &middot;{" "}
          <Link href="/guides/new-home-costs-tehachapi" className="font-semibold text-clay hover:underline">
            What to budget for a new home
          </Link>
        </p>
      </div>

      <PaymentEstimator />

      <div className="mx-auto mt-16 max-w-4xl">
        <LeadForm
          intent="financing"
          title="Send us a message"
          blurb="We&rsquo;ll walk you through the programs, current incentives and reservation terms for the Sunset Retreat first release — no obligation, and we put terms in writing."
        />
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-5 text-muted">{financing.disclaimer}</p>
      <p className="mt-4 text-sm">
        <Link href="/available-homes" className="link-sweep text-clay hover:text-clay-hover">
          See current release details
        </Link>
      </p>
      </div>
    </>
  );
}
