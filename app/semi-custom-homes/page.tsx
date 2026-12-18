import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Semi-custom homes: a proven plan, your finishes",
  description:
    "Pick one of six proven floor plans in Tehachapi, 1,507-2,348 sq ft, and personalize the finishes that matter: flooring, paint, cabinetry.",
};

export default function SemiCustomPage() {
  return (
    <>
      <PageHero
        title="Semi-custom homes"
        blurb="Pick one of six floor plans and personalize the details that matter most. A guided path to a brand-new home without designing from a blank page."
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          <section className="rounded-card border border-sand bg-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink">What you can choose</h2>
            <ul className="mt-4 divide-y divide-sand border-y border-sand text-base leading-7 text-ink">
              <li className="py-3">Flooring</li>
              <li className="py-3">Paint colors</li>
              <li className="py-3">Cabinetry</li>
              <li className="py-3">Kitchen layout details on plans that allow it</li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-muted">
              We confirm the full list of choices for your plan and homesite during your consultation.
            </p>
          </section>
          <section className="rounded-card border border-sand bg-bone p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink">What affects your choices</h2>
            <ul className="mt-4 divide-y divide-sand border-y border-sand text-base leading-7 text-ink">
              <li className="py-3">
                Available choices depend on the plan and the construction stage. Earlier means more options.
              </li>
              <li className="py-3">
                Structural changes are discussed case by case and may change price and timing.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className="flex flex-col rounded-card border border-sand bg-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink">Six plans, made yours</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              The California Ranch is reserving now, from $459,000. The other five models are
              available to ask about.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <Link href="/floor-plans" className="btn-primary !rounded-full !px-6 !py-3">
                Compare the six plans
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </section>

          <section className="flex flex-col rounded-card border border-sand p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink">Already own a lot?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tell us where your parcel is and when you hope to build. We will walk you through what a
              feasibility review would involve.
            </p>
            <p className="mt-3 text-xs leading-5 text-muted">
              That is an initial conversation, not a determination that your lot is buildable. Zoning,
              access, utilities, permits and site conditions need review first.
            </p>
            <div className="mt-auto pt-6">
              <Link href="/contact?interest=lot#form" className="btn-quiet !rounded-full !px-6 !py-3">
                Ask about my lot
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
