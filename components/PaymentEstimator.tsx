"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import { usd } from "@/lib/site";

const PRICE_MIN = 50_000;
const PRICE_MAX = 5_000_000;
const DOWN_MAX = 99;
const RATE_MAX = 15;

// .field is unlayered global CSS, so size overrides need `!`. 16px keeps iOS from zooming on focus.
const field = "field !py-2.5 !text-base tnum";
const labelCls = "text-sm font-semibold text-ink";
const hintCls = "mt-1.5 min-h-5 text-xs leading-5 text-muted";
const errCls = "mt-1.5 min-h-5 text-xs leading-5 font-medium text-rust";

/** Text input that shows "$459,000"-style grouping but hands the parent a real number (or null when empty). */
function CurrencyInput({
  id,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string;
  value: number | null;
  onChange: (n: number | null) => void;
  invalid: boolean;
  describedBy: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  const [, bump] = useState(0);
  const text = value == null ? "" : value.toLocaleString("en-US");

  // Re-seat the caret after formatting so typing mid-number does not jump to the end.
  useLayoutEffect(() => {
    if (caret.current != null && ref.current && document.activeElement === ref.current) {
      ref.current.setSelectionRange(caret.current, caret.current);
    }
    caret.current = null;
  });

  function handle(e: ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    const pos = e.target.selectionStart ?? raw.length;
    // Drop cents from pasted values like "$459,000.50"; keep digits only.
    const intPart = raw.split(".")[0];
    const digits = intPart.replace(/\D/g, "").slice(0, 8);
    const digitsBefore = Math.min(intPart.slice(0, pos).replace(/\D/g, "").length, digits.length);
    const next = digits ? Number(digits) : null;
    const nextText = next == null ? "" : next.toLocaleString("en-US");
    let seen = 0;
    let idx = 0;
    while (idx < nextText.length && seen < digitsBefore) {
      if (/\d/.test(nextText[idx])) seen++;
      idx++;
    }
    caret.current = idx;
    onChange(next);
    bump((n) => n + 1);
  }

  return (
    <div className="relative mt-1.5">
      <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted">
        $
      </span>
      <input
        ref={ref}
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="459,000"
        value={text}
        onChange={handle}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${field} !pl-7`}
      />
    </div>
  );
}

/** Decimal text input kept as a string so "6." and "6.5" can be typed naturally. */
function DecimalInput({
  id,
  value,
  onChange,
  invalid,
  describedBy,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (s: string) => void;
  invalid: boolean;
  describedBy: string;
  placeholder: string;
}) {
  function handle(e: ChangeEvent<HTMLInputElement>) {
    let s = e.target.value.replace(/[^\d.]/g, "");
    const dot = s.indexOf(".");
    if (dot >= 0) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, "").slice(0, 3);
    onChange(s.slice(0, 7));
  }
  return (
    <div className="relative mt-1.5">
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={handle}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${field} !pr-8`}
      />
      <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-base text-muted">
        %
      </span>
    </div>
  );
}

const parseDecimal = (s: string) => (s === "" || s === "." ? null : Number(s));

export default function PaymentEstimator() {
  const [price, setPrice] = useState<number | null>(459000);
  const [downText, setDownText] = useState("0");
  const [term, setTerm] = useState(30);
  const [rateText, setRateText] = useState("6.5");

  const downPct = parseDecimal(downText);
  const rate = parseDecimal(rateText);

  const priceErr =
    price == null
      ? "Enter a home price."
      : price < PRICE_MIN || price > PRICE_MAX
        ? `Enter a price between ${usd(PRICE_MIN)} and ${usd(PRICE_MAX)}.`
        : null;
  const downErr =
    downPct == null ? "Enter a down payment, or 0." : downPct > DOWN_MAX ? `Enter ${DOWN_MAX}% or less.` : null;
  const rateErr =
    rate == null ? "Enter an interest rate." : rate > RATE_MAX ? `Enter ${RATE_MAX}% or less.` : null;

  const ready = !priceErr && !downErr && !rateErr && price != null && downPct != null && rate != null;

  let monthly = 0;
  let down = 0;
  let loan = 0;
  if (ready) {
    down = price * (downPct / 100);
    loan = price - down;
    const r = rate / 100 / 12;
    const n = term * 12;
    monthly = r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
  }
  const money = (n: number) => usd(Math.round(n));

  const summary = ready
    ? `Home ${money(price)}, ${downPct}% down, ${term}-year at ${rate}%: ` +
      `about ${money(monthly)} per month in principal and interest. ` +
      `Please confirm what I would actually qualify for.`
    : "";

  return (
    <section className="scroll-mt-24" aria-labelledby="estimator-heading">
      <div className="grid gap-6 rounded-card border border-sand bg-card p-5 sm:p-7 lg:grid-cols-[1fr_21rem] lg:gap-8">
        <div>
          <h2 id="estimator-heading" className="font-display text-2xl font-semibold text-ink">
            Payment estimator
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Type your numbers for a rough monthly payment. Example only: taxes, insurance and HOA are not
            included, and your rate and approval come from a lender. 0% down may be available for eligible
            first-time buyers.
          </p>

          <div className="mt-6 grid content-start gap-x-5 gap-y-4 sm:grid-cols-2">
            <div>
              <label htmlFor="est-price" className={labelCls}>
                Home price
              </label>
              <CurrencyInput
                id="est-price"
                value={price}
                onChange={setPrice}
                invalid={!!priceErr}
                describedBy="est-price-note"
              />
              <p id="est-price-note" className={priceErr ? errCls : hintCls}>
                {priceErr ?? `${usd(PRICE_MIN)} to ${usd(PRICE_MAX)}`}
              </p>
            </div>

            <div>
              <label htmlFor="est-down" className={labelCls}>
                Down payment
              </label>
              <DecimalInput
                id="est-down"
                value={downText}
                onChange={setDownText}
                invalid={!!downErr}
                describedBy="est-down-note"
                placeholder="0"
              />
              <p id="est-down-note" className={downErr ? errCls : hintCls}>
                {downErr ?? (ready ? `${money(down)} down` : "")}
              </p>
            </div>

            <div>
              <label htmlFor="est-term" className={labelCls}>
                Loan term
              </label>
              <select
                id="est-term"
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className={`${field} mt-1.5`}
              >
                <option value={15}>15 years</option>
                <option value={20}>20 years</option>
                <option value={30}>30 years</option>
              </select>
              <p className={`${hintCls} hidden sm:block`} />
            </div>

            <div>
              <label htmlFor="est-rate" className={labelCls}>
                Interest rate
              </label>
              <DecimalInput
                id="est-rate"
                value={rateText}
                onChange={setRateText}
                invalid={!!rateErr}
                describedBy="est-rate-note"
                placeholder="6.5"
              />
              <p id="est-rate-note" className={rateErr ? errCls : hintCls}>
                {rateErr ?? `0% to ${RATE_MAX}%`}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-card bg-ink p-6 text-paper">
          <p className="text-sm font-semibold text-paper/80">Estimated monthly payment</p>
          <div aria-live="polite" aria-atomic="true">
            {ready ? (
              <>
                <p className="tnum mt-2 text-5xl font-semibold tracking-tight">
                  {money(monthly)}
                  <span className="ml-1 text-lg font-medium text-paper/70">/mo</span>
                </p>
                <p className="mt-1 text-sm text-paper/80">Principal and interest only</p>
                <dl className="mt-5 space-y-2 border-t border-paper/20 pt-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-paper/80">Loan amount</dt>
                    <dd className="tnum font-semibold">{money(loan)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-paper/80">Down payment</dt>
                    <dd className="tnum font-semibold">
                      {money(down)} ({downPct}%)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-paper/80">Term and rate</dt>
                    <dd className="tnum font-semibold">
                      {term} years at {rate}%
                    </dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <p className="tnum mt-2 text-5xl font-semibold tracking-tight text-paper/40">
                  <span aria-hidden>$0</span>
                  <span className="sr-only">No estimate yet</span>
                </p>
                <p className="mt-1 text-sm text-paper/80">Fix the highlighted fields to see an estimate.</p>
              </>
            )}
          </div>
          <div className="mt-auto pt-6">
            {ready ? (
              <Link
                href={`/contact?interest=financing&est=${encodeURIComponent(summary)}#form`}
                className="inline-flex w-full items-center justify-center rounded-full bg-paper px-6 py-3 text-[0.9375rem] font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Send this estimate
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-paper/30 px-6 py-3 text-[0.9375rem] font-semibold text-paper/70"
              >
                Send this estimate
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
