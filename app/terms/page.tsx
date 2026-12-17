import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${site.name} website.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold text-ink">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-muted">
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">About this site</h2>
          <p>
            This website is provided by {site.currentEntity} ({site.license}) to market new and
            semi-custom homes in Tehachapi, California and eastern Kern County.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">No offers, estimates only</h2>
          <p>
            Pricing, availability, square footage, incentives, renderings and photos on this site
            are estimates and marketing material, not offers or commitments. Renderings are artist
            concepts and may differ from completed construction. Photos may show optional upgrades,
            furnishings or finishes that are not standard. Everything is subject to change and
            buyer verification; the reservation agreement controls.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">Financing</h2>
          <p>
            Financing programs mentioned on this site are subject to eligibility, lender approval
            and program terms. Nothing here is a commitment to lend, or legal, tax or financial
            advice.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">Intellectual property</h2>
          <p>
            The content on this site — text, images, floor plans and branding — belongs to{" "}
            {site.currentEntity} or its licensors. Don&rsquo;t reuse it commercially without
            permission.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">Contact</h2>
          <p>
            Questions? Call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>{" "}
            or email <a className="font-semibold text-clay" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
