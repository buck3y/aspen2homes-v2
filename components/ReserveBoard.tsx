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
          <div
            key={name}
            className="flex flex-col rounded-card bg-card p-6 border border-sand transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
              <span className="rounded-full bg-ink px-3 py-0.5 text-xs font-semibold text-paper">
                {status}
              </span>
            </div>
            <p className="tnum mt-4 text-2xl font-semibold tracking-tight text-ink">
              From {usd(offer.from)}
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
          <div
            key={name}
            className="flex flex-col rounded-card bg-bone p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
              <span className="rounded-full bg-taupe px-3 py-0.5 text-xs font-semibold text-ink">
                {status}
              </span>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">Pricing TBA</p>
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

      <div id="reserve-form" ref={formRef} className="mx-auto mt-10 max-w-2xl scroll-mt-24">
        <LeadForm
          key={home || "any"}
          intent="reserve"
          defaultHome={home}
          title="Reserve or ask"
          blurb={`We reply ${site.followUp}.`}
        />
      </div>
    </div>
  );
}
