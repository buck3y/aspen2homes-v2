import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${site.name} website.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Use" blurb="Last updated: December 2026" />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="max-w-[42rem] space-y-10 text-base leading-7 text-ink/80 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_a]:text-clay [&_a:hover]:text-clay-hover">
        <section>
          <h2>About this site</h2>
          <p>
            This website is provided by {site.currentEntity} ({site.license}) to market new and
            semi-custom homes in Tehachapi, California and eastern Kern County.
          </p>
        </section>

        <section>
          <h2>No offers, estimates only</h2>
          <p>
            Pricing, availability, square footage, incentives, renderings and photos on this site
            are estimates and marketing material, not offers or commitments. Renderings are artist
            concepts and may differ from completed construction. Photos may show optional upgrades,
            furnishings or finishes that are not standard. Everything is subject to change and
            buyer verification; the reservation agreement controls.
          </p>
        </section>

        <section>
          <h2>Financing</h2>
          <p>
            Financing programs mentioned on this site are subject to eligibility, lender approval
            and program terms. Nothing here is a commitment to lend, or legal, tax or financial
            advice.
          </p>
        </section>

        <section>
          <h2>Intellectual property</h2>
          <p>
            The content on this site, including text, images, floor plans and branding, belongs to{" "}
            {site.currentEntity} or its licensors. Don&rsquo;t reuse it commercially without
            permission.
          </p>
        </section>

        <section>
          <h2>California law</h2>
          <p>
            These terms are governed by California law, and any dispute goes to the courts of Kern
            County, California. Nothing here limits rights you have under California law that
            cannot be waived, including consumer protection statutes, and nothing here limits
            liability for fraud or willful harm, which California law does not allow us to limit.
          </p>
        </section>

        <section>
          <h2>Liability</h2>
          <p>
            To the maximum extent permitted by law, {site.currentEntity} is not liable for indirect
            or incidental damages arising from use of this website. This site is a marketing
            channel: the binding agreement for any home is the written reservation or purchase
            contract, not anything on this page.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions? Call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>{" "}
            or email <a className="font-semibold text-clay" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
        </div>
      </div>
    </>
  );
}
