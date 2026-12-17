import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "What to budget for a new home in Tehachapi",
  description:
    "Price per square foot, property tax, the supplemental tax bill and the homeowners' exemption for new homes in Tehachapi, CA.",
};

export default function BudgetGuide() {
  return (
    <>
      <PageHero
        title="What to budget for a new home in Tehachapi"
        blurb="Reviewed October 2026. Examples use The California Ranch starting price; your figures depend on your loan and address."
      />

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">The short answer</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li>
              A The California Ranch home starts at <strong className="text-ink">$459,000</strong> for 1,715 sq ft,
              about <strong className="text-ink">$268 per square foot</strong> (starting price divided by
              square feet). Ask what the price includes.
            </li>
            <li>Beyond the price: down payment, closing costs, homeowners insurance and property tax.</li>
            <li>
              California property tax is <strong className="text-ink">1% of assessed value</strong> plus
              voter-approved bonds.
            </li>
            <li>
              You may get a <strong className="text-ink">supplemental tax bill</strong> after buying new
              construction. It is separate from your regular bill. Plan for it.
            </li>
            <li>
              File the <strong className="text-ink">homeowners&apos; exemption</strong> (form BOE-266) with
              the Kern County Assessor by February 15 to take $7,000 off the taxable value.
            </li>
          </ul>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Costs beyond the price</h2>
          <div className="mt-4 overflow-x-auto rounded-card border border-sand">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-sand text-muted">
                  <th className="px-4 py-3 font-semibold">Cost</th>
                  <th className="px-4 py-3 font-semibold">When</th>
                  <th className="px-4 py-3 font-semibold">What to know</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">Down payment</td>
                  <td className="px-4 py-3">At closing</td>
                  <td className="px-4 py-3">Programs can lower it to little or nothing</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">Closing costs</td>
                  <td className="px-4 py-3">At closing</td>
                  <td className="px-4 py-3">Your lender&apos;s Loan Estimate lists them</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">Property tax</td>
                  <td className="px-4 py-3">Twice a year</td>
                  <td className="px-4 py-3">1% plus bonds, usually through your mortgage</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">Supplemental tax bill</td>
                  <td className="px-4 py-3">After you buy</td>
                  <td className="px-4 py-3">Reassessment for new construction; ask whether escrow pays it</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Homeowners insurance</td>
                  <td className="px-4 py-3">Yearly or monthly</td>
                  <td className="px-4 py-3">Your lender requires it; quote early</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Property tax, with an example</h2>
          <div className="mt-4 overflow-x-auto rounded-card border border-sand">
            <table className="w-full text-left text-sm">
              <tbody className="text-ink">
                <tr className="border-b border-sand">
                  <td className="px-4 py-3">Assumed assessed value (the starting price)</td>
                  <td className="px-4 py-3 tnum text-right">$459,000</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3">Minus homeowners&apos; exemption</td>
                  <td className="px-4 py-3 tnum text-right">&minus;$7,000</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3">Taxable value</td>
                  <td className="px-4 py-3 tnum text-right">$452,000</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">1% base tax per year</td>
                  <td className="px-4 py-3 tnum text-right font-semibold">$4,520</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            An example, not a quote. Assessed value can differ from the purchase price, and bonds and
            special assessments add to the 1% base.
          </p>
        </div>
      </section>

      <section className="pb-20 pt-6">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-card border border-sand bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">Want the full budget for your home?</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Ask us what the starting price includes for the home you are considering.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/floor-plans/sunset-retreat#reserve" className="btn-primary !rounded-full !px-6 !py-3">
                Reserve a home
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
