"use client";

import Link from "next/link";
import { useState } from "react";
import { usd } from "@/lib/site";

const round0 = (n: number) => usd(Math.round(n));

const field =
  "mt-1.5 w-full rounded-card border border-sand bg-paper px-3 py-2 text-sm text-ink";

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
    <section className="mt-16">
      <h2 className="font-display text-2xl font-semibold text-ink">Payment estimator</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Type your numbers for a rough monthly payment. Example only — taxes, insurance and HOA are
        not included, and your rate and approval come from a lender. 0% down may be available for
        eligible first-time buyers.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="text-sm font-semibold text-ink">Home price ($)</span>
          <input
            type="number"
            min={0}
            step={5000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className={field}
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-ink">Down payment (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className={field}
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-ink">Loan term</span>
          <select
            value={term}
            onChange={(e) => setTerm(Number(e.target.value))}
            className={field}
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
            className={field}
          />
        </label>
      </div>
      <p className="mt-6 text-lg font-semibold text-ink">
        About {round0(monthly)} per month, principal and interest.
      </p>
      <p className="mt-1 text-sm text-muted">
        Loan of {round0(loan)} after {downPct}% down ({round0(down)}), {term}-year at {rate}%.
      </p>
      <Link
        href={`/contact?interest=financing&est=${encodeURIComponent(summary)}#form`}
        className="link-sweep mt-4 inline-block text-sm font-medium text-clay hover:text-clay-hover"
      >
        Send this estimate
      </Link>
    </section>
  );
}