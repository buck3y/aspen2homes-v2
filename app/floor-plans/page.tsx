import type { Metadata } from "next";
import Link from "next/link";
import PlanCard from "@/components/PlanCard";
import LeadForm from "@/components/LeadForm";
import { bedroomLabel, plansSorted, sqftRange, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Models & Floor Plans",
  description: `Six semi-custom home models in Tehachapi, from ${sqftRange()} sq ft. Photos, specs and downloadable blueprints for every Aspen II Homes plan.`,
};

export default function FloorPlansPage() {
  return (
    <>
      <h1 className="sr-only">Floor plans</h1>
      <div className="mx-auto max-w-6xl px-5 py-16">
      {/* Comparison table */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plansSorted.map((p) => (
          <PlanCard key={p.slug} plan={p} />
        ))}
      </div>

      {/* Side-by-side specs */}
      <h2 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink">
        All six, side by side
      </h2>
      <div className="mt-6 overflow-x-auto rounded-card border border-sand">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sand bg-bone text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              <th className="px-4 py-3">Model</th>
              <th className="px-4 py-3">Sq ft</th>
              <th className="px-4 py-3">Beds</th>
              <th className="px-4 py-3">Baths</th>
              <th className="px-4 py-3">Stories</th>
              <th className="px-4 py-3">Garage</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {plansSorted.map((p) => (
              <tr key={p.slug} className="border-b border-sand bg-card last:border-0">
                <td className="px-4 py-3 font-semibold">
                  <Link
                    href={`/floor-plans/${p.slug}`}
                    className="text-clay hover:text-clay-hover"
                  >
                    {p.name}
                  </Link>
                </td>
                <td className="tnum px-4 py-3 text-ink">{p.sqft.toLocaleString("en-US")}</td>
                <td className="tnum px-4 py-3 text-ink">
                  {p.beds}
                  {p.optionalBeds ? ` + ${p.optionalBeds}` : ""}
                </td>
                <td className="tnum px-4 py-3 text-ink">{p.baths}</td>
                <td className="tnum px-4 py-3 text-ink">{p.stories}</td>
                <td className="px-4 py-3 text-ink">{p.garage ?? "—"}</td>
                <td className="tnum px-4 py-3 text-ink">{p.price ? `From ${usd(p.price)}` : "Contact"}</td>
                <td className="px-4 py-3 text-muted">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
