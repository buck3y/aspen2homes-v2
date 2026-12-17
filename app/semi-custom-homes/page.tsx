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
        title="A proven plan, your finishes"
        blurb="Pick one of six floor plans and personalize the details that matter most. A guided path to a brand-new home without designing from a blank page."
      />

      <section className="py-14">
        <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink">What you can choose</h2>
            <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
              <li>Flooring</li>
              <li>Paint colors</li>
              <li>Cabinetry</li>
              <li>Kitchen layout details on plans that allow it</li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-muted">
              We confirm the full list of choices for your plan and homesite during your consultation.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink">The limits</h2>
            <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
              <li>Available choices depend on the plan and the construction stage. Earlier means more options.</li>
              <li>Structural changes are discussed case by case and may change price and timing.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-card border border-sand bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">Six plans, made yours</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              The Sunset Retreat first release is reserving now, from $459,000. The other five models are
              available to ask about.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/floor-plans" className="btn-primary !rounded-full !px-6 !py-3">
                Compare the six plans
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </div>

          <div className="mt-10 rounded-card border border-sand p-8 text-center">
            <h2 className="text-lg font-semibold text-ink">Already own a lot?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tell us where your parcel is and when you hope to build. We will walk you through what a
              feasibility review would involve.
            </p>
            <p className="mt-3 text-xs leading-5 text-muted">
              That is an initial conversation, not a determination that your lot is buildable. Zoning,
              access, utilities, permits and site conditions need review first.
            </p>
            <Link
              href="/contact?interest=lot#form"
              className="btn-quiet mt-6 inline-flex !rounded-full !px-6 !py-3"
            >
              Ask about my lot
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
