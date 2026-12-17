import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "First-time home buyer programs in Kern County, 2026",
  description:
    "CalHFA MyHome, Dream For All, VA and FHA loans for first-time buyers in Tehachapi, with example amounts on a $459,000 home.",
};

export default function FirstTimeBuyerGuide() {
  return (
    <>
      <PageHero
        title="First-time buyer programs in Kern County"
        blurb="Reviewed October 2026. Program figures change; your lender confirms the exact numbers."
      />

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">The short answer</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li>
              Most buyers pair a low-down first loan (FHA, VA for veterans, or conventional) with state
              help from CalHFA.
            </li>
            <li>
              CalHFA <strong className="text-ink">MyHome</strong> adds a deferred-payment second loan of up to
              3.5% of the price with FHA, or 3% conventional. On a $459,000 home that is about $16,065 or
              $13,770.
            </li>
            <li>
              CalHFA <strong className="text-ink">Dream For All</strong> gives up to 20% of the price, capped
              at $150,000, by random drawing. You repay it plus a share of appreciation when you sell.
            </li>
            <li>
              A <strong className="text-ink">VA loan</strong> needs no down payment for eligible veterans,
              with no mortgage insurance.
            </li>
            <li>
              On top of loans, we offer up to <strong className="text-ink">$15,000</strong> in early-buyer
              savings at The California Ranch. Terms apply.
            </li>
          </ul>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">The programs at a glance</h2>
          <div className="mt-4 overflow-x-auto rounded-card border border-sand">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-sand text-muted">
                  <th className="px-4 py-3 font-semibold">Program</th>
                  <th className="px-4 py-3 font-semibold">What you get</th>
                  <th className="px-4 py-3 font-semibold">The catch</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">CalHFA MyHome</td>
                  <td className="px-4 py-3">Up to 3.5% (FHA) or 3% (conventional), deferred second loan</td>
                  <td className="px-4 py-3">Needs a CalHFA first mortgage and a homebuyer education course</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">CalHFA Dream For All</td>
                  <td className="px-4 py-3">Up to 20% of price, max $150,000</td>
                  <td className="px-4 py-3">Random drawing; repaid plus 20% of appreciation (15% at lower incomes)</td>
                </tr>
                <tr className="border-b border-sand">
                  <td className="px-4 py-3 font-semibold">VA purchase loan</td>
                  <td className="px-4 py-3">No down payment, no mortgage insurance</td>
                  <td className="px-4 py-3">A VA funding fee may apply</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">FHA loan</td>
                  <td className="px-4 py-3">Low down payment first loan</td>
                  <td className="px-4 py-3">Mortgage insurance is added</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            USDA loans exist for designated rural areas; eligibility depends on the exact address, so check
            USDA&apos;s map or ask your lender.
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">What that looks like on a $459,000 home</h2>
          <div className="mt-4 overflow-x-auto rounded-card border border-sand">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-sand text-muted">
                  <th className="px-4 py-3 font-semibold">First loan</th>
                  <th className="px-4 py-3 font-semibold">MyHome covers up to</th>
                  <th className="px-4 py-3 font-semibold">Example amount</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                <tr className="border-b border-sand">
                  <td className="px-4 py-3">FHA</td>
                  <td className="px-4 py-3">3.5% of price</td>
                  <td className="px-4 py-3 tnum">$16,065</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Conventional</td>
                  <td className="px-4 py-3">3% of price</td>
                  <td className="px-4 py-3 tnum">$13,770</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Four steps</h2>
          <ol className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li>
              <strong className="text-ink">1. Take a homebuyer education course</strong> if you will use
              CalHFA help. One borrower on the loan completes it.
            </li>
            <li>
              <strong className="text-ink">2. Talk to a CalHFA-approved lender</strong> and get pre-approved
              so you know your range.
            </li>
            <li>
              <strong className="text-ink">3. Compare plans</strong> and pick the home that fits.
            </li>
            <li>
              <strong className="text-ink">4. Reserve early.</strong> At The California Ranch, early buyers can
              apply up to $15,000 toward their home. Terms apply.
            </li>
          </ol>
        </div>
      </section>

      <section className="pb-20 pt-6">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-card border border-sand bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">Want the numbers for your home?</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tell us your budget and timeline and we will walk through which programs fit.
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
          <p className="mt-4 text-xs leading-5 text-muted">
            We are a home builder, not a lender. Programs are offered by lenders and are subject to
            eligibility, approval and terms. Figures checked against CalHFA pages in October 2026.
          </p>
        </div>
      </section>
    </>
  );
}
