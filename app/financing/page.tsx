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
      <p className="text-sm">
        <Link href="/guides/first-time-buyer-programs-kern-county" className="font-semibold text-clay hover:underline">
          First-time buyer programs
        </Link>{" "}
        &middot;{" "}
        <Link href="/guides/new-home-costs-tehachapi" className="font-semibold text-clay hover:underline">
          What to budget for a new home
        </Link>
      </p>

      <PaymentEstimator />

      <div className="mx-auto mt-16 max-w-4xl">
        <LeadForm
          intent="financing"
          title="Send us a message"
          blurb="We&rsquo;ll walk you through the programs, current incentives and reservation terms for The California Ranch first release — no obligation, and we put terms in writing."
        />
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-5 text-muted">{financing.disclaimer}</p>
      <p className="mt-4 text-sm">
        <Link href="/floor-plans/sunset-retreat" className="link-sweep text-clay hover:text-clay-hover">
          See current release details
        </Link>
      </p>
      </div>
    </>
  );
}
