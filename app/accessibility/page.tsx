import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility statement",
  description:
    "Aspen II Homes aims to meet WCAG 2.2 level AA. What is in place today, known limitations, and how to report a problem.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        title="Built to be usable by everyone"
        blurb="Last reviewed October 2026. We aim to meet WCAG 2.2 level AA and fix problems as we find them. This site has not had an independent audit."
      />
      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">What is in place today</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li>A skip-to-content link, full keyboard navigation and a visible focus outline.</li>
            <li>Labeled form fields, with error messages announced to screen readers.</li>
            <li>Reduced motion when your device asks for it.</li>
            <li>
              Text alternatives for photos, plus bedroom, bathroom and square-foot details on every plan
              page.
            </li>
            <li>
              A written room-by-room description of the Sunset Retreat layout beside its blueprint.
            </li>
          </ul>

          <h2 className="mt-10 text-xl font-semibold tracking-tight text-ink">Known limitations</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li>
              Floor plan images are scans without embedded text, so screen readers cannot read them. Only
              the Sunset Retreat plan page has a written layout description so far. For any other plan or
              room size, tell us which plan and we will give you the information another way.
            </li>
          </ul>

          <h2 className="mt-10 text-xl font-semibold tracking-tight text-ink">Found a problem?</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Tell us what page and what happened, and we will fix it or get you the information another
            way. Call{" "}
            <a className="font-semibold text-clay" href={site.phoneHref}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className="font-semibold text-clay" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
