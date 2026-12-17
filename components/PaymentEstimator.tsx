"use client";

import Link from "next/link";
import { useState } from "react";
import { usd } from "@/lib/site";

const round0 = (n: number) => usd(Math.round(n));

export default function PaymentEstimator() {
  const [price, setPrice] = useState(459000);
  const [downPct, setDownPct] = useState(0);
  const [term, setTerm] = useState(30);
  const [rate, setRate] = useState(6.5);

  const down = price * (downPct / 100);
  const loan = price - down;
  const r = rate / 100 / 12;
  const n = term * 12;
  const monthly = r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;

  const summary =
    `Home ${round0(price)}, ${downPct}% down, ${term}-year at ${rate}%: ` +
    `about ${round0(monthly)} per month in principal and interest. ` +
    `Please confirm what I would actually qualify for.`;

  return (
    <section className="mt-16 rounded-card border border-sand bg-card p-8 sm:p-10">
      <h2 className="font-display text-2xl font-semibold text-ink">Payment estimator</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Move the sliders for a rough monthly payment. Example only — taxes, insurance and HOA are
        not included, and your rate and approval come from a lender.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="space-y-6">
          <label className="block">
            <span className="text-sm font-semibold text-ink">Home price — {round0(price)}</span>
            <input
              type="range"
              min={350000}
              max={800000}
              step={5000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              style={{ accentColor: "var(--color-clay)" }}
              className="mt-2 w-full"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">
              Down payment — {downPct}% ({round0(down)})
            </span>
            <input
              type="range"
              min={0}
              max={20}
              step={0.5}
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value))}
              style={{ accentColor: "var(--color-clay)" }}
              className="mt-2 w-full"
            />
            <span className="mt-1 block text-xs text-muted">
              0% down may be available for eligible first-time buyers.
            </span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-ink">Loan term</span>
              <select
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="mt-2 w-full rounded-card border border-sand bg-paper px-3 py-2 text-sm text-ink"
              >
                <option value={15}>15 years</option>
                <option value={20}>20 years</option>
                <option value={30}>30 years</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Interest rate (%)</span>
              <input
                type="number"
                min={0}
                max={15}
                step={0.125}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2 w-full rounded-card border border-sand bg-paper px-3 py-2 text-sm text-ink"
              />
            </label>
          </div>
        </div>
        <div className="rounded-card border border-sand bg-bone p-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Est. monthly, principal &amp; interest
          </p>
          <p className="tnum mt-2 font-display text-4xl font-semibold text-ink">
            {round0(monthly)}
          </p>
          <dl className="mt-4 space-y-1.5 text-sm">
            {(
              [
                ["Loan amount", round0(loan)],
                ["Down payment", `${downPct}% · ${round0(down)}`],
                ["Term", `${term} years`],
                ["Rate", `${rate}%`],
              ] as [string, string][]
            ).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4">
                <dt className="text-muted">{k}</dt>
                <dd className="tnum font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <Link
            href={`/contact?interest=financing&est=${encodeURIComponent(summary)}#form`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/90"
          >
            Send this estimate
          </Link>
        </div>
      </div>
    </section>
  );
}