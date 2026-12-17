import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "New homes in Tehachapi, CA",
  description:
    "Aspen II Homes is based in Tehachapi, CA. The The California Ranch first release is reserving now, from $459,000, with six semi-custom floor plans to ask about.",
};

export default function TehachapiPage() {
  return (
    <>
      <PageHero
        title="New homes in Tehachapi"
        blurb="Tehachapi is where we build. The The California Ranch first release is reserving now, from $459,000."
      />

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5">
          <ul className="space-y-3 text-base leading-7 text-muted">
            <li>
              <strong className="text-ink">The California Ranch first release</strong>, one home reserving.
            </li>
            <li>
              <strong className="text-ink">Six floor plans</strong>, 1,507 to 2,348 sq ft, to ask about for
              other homesites.
            </li>
            <li>
              <strong className="text-ink">Building here since 1994.</strong> We know the local regulations,
              suppliers and subcontractors.
            </li>
          </ul>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-card border border-sand bg-card p-8 text-center">
            <p className="text-lg font-semibold text-ink">Are homes available in Tehachapi now?</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Yes. The California Ranch is reserving now, from $459,000. Call us and we&rsquo;ll confirm the
              current status.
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
          <p className="mt-6 text-center text-sm text-muted">
            Inquiries welcome from Golden Hills, Bear Valley Springs, Stallion Springs, Cummings Valley,
            California City, Mojave and Ridgecrest.{" "}
            <Link href="/areas" className="font-semibold text-clay hover:underline">
              See areas we serve
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
