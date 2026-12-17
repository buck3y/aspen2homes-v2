import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { buyingSteps, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process — From First Call to Keys",
  description: `How buying a new Aspen II Homes home works: share your goals, review financing options, reserve and customize your finishes before construction.`,
};

const detailSteps: [string, string][] = [
  [
    "Tell us your goals",
    "Share what you're looking for — budget range, timeline, financing questions. A quick call or form is all it takes.",
  ],
  [
    "We explain your options",
    "We introduce you to lenders and explain what may apply to you: 0% down eligibility, early-buyer credit, rate buydowns, FHA, VA and conventional.",
  ],
  [
    "Reserve & customize",
    "Reserve the home, choose your model and select finishes. Pricing terms go in your reservation agreement, and you get construction updates along the way.",
  ],
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="How it works"
        blurb="Buying a new home shouldn't feel like a black box. Here's exactly how it works with Aspen II Homes — and we put the terms in writing at every step."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-10 sm:grid-cols-3">
        {detailSteps.map(([title, text], i) => (
          <div key={title}>
            <h2 className="font-display text-xl font-semibold text-ink">
              {i + 1}. {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Words we use</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          {(
            [
              ["Earnest money", "A small deposit that shows you mean it. It goes toward the purchase at closing."],
              ["Escrow", "A neutral company holds the money and paperwork until everything is signed and recorded."],
              ["Closing", "The final step: money changes hands, the title transfers, you get the keys."],
              ["Walk-through", "One last look before closing to check the home is complete and nothing is damaged."],
            ] as [string, string][]
          ).map(([term, def]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">{def}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto mt-16 max-w-4xl">
        <LeadForm
          intent="process"
          title="Send us a message"
          blurb={`A quick call or the form — that's it. We follow up ${site.followUp}.`}
        />
      </div>
      </div>
    </>
  );
}
