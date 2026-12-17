"use client";

import { useRef, useState } from "react";
import LeadForm from "./LeadForm";
import { offer, site, usd } from "@/lib/site";

const releaseHomes = offer.release.filter(([home]) => /^Home /.test(home));
const waitlistRows = offer.release.filter(([home]) => !/^Home /.test(home));

/**
 * The reservation board: one card per release home plus the waitlist,
 * each button pre-selects the home in the form below and scrolls to it.
 * This is the page's whole job — turning a visitor into a reservation.
 */
export default function ReserveBoard() {
  const [home, setHome] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  function pick(value: string) {
    setHome(value);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {releaseHomes.map(([name, status]) => (
          <div key={name} className="flex flex-col rounded-card bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
              <span className="rounded-full bg-clay px-3 py-0.5 text-xs font-semibold text-white">
                {status}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              {offer.community} model · {offer.sqft.toLocaleString("en-US")} sq ft · 3 bed / 2 bath
            </p>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">
              From {usd(offer.from)}
            </p>
            <p className="mt-1 text-xs text-muted">
              {offer.moveIn} to move-in · pick finishes before it&apos;s built
            </p>
            <button
              type="button"
              onClick={() => pick(name)}
              className="btn-primary mt-5 w-full !rounded-full"
            >
              Reserve {name}
            </button>
          </div>
        ))}

        {waitlistRows.map(([name, status]) => (
          <div key={name} className="flex flex-col rounded-card bg-bone p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
              <span className="rounded-full bg-taupe px-3 py-0.5 text-xs font-semibold text-ink">
                {status}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              Not broken ground yet. On the list, you hear first.
            </p>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">Pricing TBA</p>
            <p className="mt-1 text-xs text-muted">
              Early credit applies when this phase opens.
            </p>
            <button
              type="button"
              onClick={() => pick(name)}
              className="btn-gold mt-5 w-full !rounded-full"
            >
              Join the {name} waitlist
            </button>
          </div>
        ))}
      </div>

      <div id="reserve-form" ref={formRef} className="mt-10 scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <LeadForm
            key={home || "any"}
            intent="reserve"
            defaultHome={home}
            title="Reserve or ask"
            blurb={`Reserve a home, ask what's included, or schedule a call. We reply ${site.followUp}.`}
          />
          <div className="rounded-card bg-card p-6 shadow-soft">
            <p className="font-semibold text-ink">How reserving works</p>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li className="flex gap-3">
                <span className="font-bold text-clay">1</span>
                Tell us which home. No deposit, no commitment.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-clay">2</span>
                We walk you through the reservation steps and what comes next.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-clay">3</span>
                Reserve early and apply up to {usd(offer.earlyCredit)} toward selections or a rate
                buydown.
              </li>
            </ol>
            <p className="mt-5 border-t border-sand pt-4 text-sm text-muted">
              Prefer to talk? Call{" "}
              <a className="font-semibold text-clay" href={site.phoneHref}>
                {site.phone}
              </a>{" "}
              · {site.hours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
