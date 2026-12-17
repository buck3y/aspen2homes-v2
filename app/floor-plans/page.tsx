import type { Metadata } from "next";
import PlanCard from "@/components/PlanCard";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { bedroomLabel, plans, sqftRange, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Models & Floor Plans",
  description: `Six semi-custom home models in Tehachapi, from ${sqftRange()} sq ft. Photos, specs and downloadable blueprints for every Aspen II Homes plan.`,
};

export default function FloorPlansPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Six home models, <span className="text-clay">{sqftRange()} sq ft</span>
          </>
        }
        blurb="Every model has a floor plan blueprint and photo gallery. Pricing, availability and customization options vary by model and construction stage — contact us for a current quote."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      {/* Comparison table */}
      <div className="mt-10 overflow-x-auto rounded-card bg-card border border-sand">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-sand bg-bone text-xs tracking-wide text-muted uppercase">
              <th className="px-5 py-3 font-semibold">Model</th>
              <th className="px-5 py-3 font-semibold">Sq ft</th>
              <th className="px-5 py-3 font-semibold">Beds</th>
              <th className="px-5 py-3 font-semibold">Baths</th>
              <th className="px-5 py-3 font-semibold">Stories</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand">
            {plans.map((p) => (
              <tr key={p.slug} className="hover:bg-bone/60">
                <td className="px-5 py-3.5 font-medium text-ink">{p.name}</td>
                <td className="px-5 py-3.5 text-muted">{p.sqft.toLocaleString("en-US")}</td>
                <td className="px-5 py-3.5 text-muted">{bedroomLabel(p)}</td>
                <td className="px-5 py-3.5 text-muted">{p.baths}</td>
                <td className="px-5 py-3.5 text-muted">{p.stories === 1 ? "Single" : "Two"}</td>
                <td className="px-5 py-3.5">
                  {p.firstRelease ? (
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-paper">
                      Reserving now
                    </span>
                  ) : (
                    <span className="text-xs text-muted">Ask us</span>
                  )}
                </td>
                <td className="px-5 py-3.5 font-semibold text-clay">
                  {p.price ? `From ${usd(p.price)}` : "Ask us"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <PlanCard key={p.slug} plan={p} />
        ))}
      </div>

      <div className="mt-16 grid gap-8 rounded-card bg-bone border border-sand p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Not sure which model fits?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Tell us your budget, timeline and how you plan to use the space. We&rsquo;ll walk you
            through the models that fit, current pricing, and what customization is still
            available at each construction stage.
          </p>
        </div>
        <LeadForm intent="floor-plans" compact />
      </div>
      </div>
    </>
  );
}
