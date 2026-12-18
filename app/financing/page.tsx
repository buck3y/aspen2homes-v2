import type { Metadata } from "next";
import GuideCard from "@/components/GuideCard";
import PaymentEstimator from "@/components/PaymentEstimator";
import PageHero from "@/components/PageHero";
import { guides } from "@/lib/guides";
import { earlyShort, financing, offer, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing & Buyer Incentives",
  description: `0% down option for eligible first-time buyers, up to ${earlyShort} early-buyer savings, FHA, VA and conventional financing for new homes in Tehachapi.`,
};

export default function FinancingPage() {
  const related = [guides[0], guides[1]];
  return (
    <>
      <PageHero
        title="Financing"
        blurb="From 0% down first-time buyer programs to early-buyer credits, we'll introduce you to lenders and explain what may apply to your reservation."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <PaymentEstimator />

        <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">{financing.disclaimer}</p>

        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-2xl font-semibold text-ink">
            Related reading
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((g) => (
              <GuideCard key={g.href} {...g} cta="Read the guide" />
            ))}
            <GuideCard
              href="/floor-plans/sunset-retreat"
              title={offer.community}
              blurb={`The current release in Tehachapi, from ${usd(offer.from)}.`}
              cta="See current release details"
            />
          </div>
        </section>
      </div>
    </>
  );
}
