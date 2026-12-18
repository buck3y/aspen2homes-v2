"use client";

import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type Ref,
} from "react";
import { offer, usd } from "@/lib/site";

const PRICE_MIN = 50_000;
const PRICE_MAX = 5_000_000;
const DOWN_MAX = 99;
const RATE_MAX = 15;

const DOWN_PRESETS = ["0", "3.5", "5", "10", "20"];
const OTHER = "other";
const DOWN_OPTIONS = [...DOWN_PRESETS.map((v) => ({ value: v, label: `${v}%` })), { value: OTHER, label: "Other" }];
const TERM_OPTIONS = ["15", "20", "30"].map((v) => ({ value: v, label: `${v} years` }));

// .field is unlayered global CSS, so size overrides need `!`. 16px keeps iOS from zooming on focus.
const field = "field !min-h-11 !py-2.5 !text-base tnum";
const labelCls = "text-sm font-semibold text-ink";
const noteCls = "mt-2 text-sm leading-5 text-muted";
// Error red pulled toward the page ink so it holds contrast in both schemes (same recipe as LeadForm).
const errCls =
  "mt-2 text-sm leading-5 font-medium text-[color-mix(in_oklab,var(--color-rust)_72%,var(--color-ink))]";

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
  describedBy?: string;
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
    <div className="relative mt-2">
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
  ariaLabel,
  inputRef,
  selectOnFocus,
  className = "mt-2",
}: {
  id: string;
  value: string;
  onChange: (s: string) => void;
  invalid: boolean;
  describedBy?: string;
  placeholder: string;
  ariaLabel?: string;
  inputRef?: Ref<HTMLInputElement>;
  selectOnFocus?: boolean;
  className?: string;
}) {
  function handle(e: ChangeEvent<HTMLInputElement>) {
    let s = e.target.value.replace(/[^\d.]/g, "");
    const dot = s.indexOf(".");
    if (dot >= 0) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, "").slice(0, 3);
    onChange(s.slice(0, 7));
  }
  return (
    <div className={`relative ${className}`}>
      <input
        ref={inputRef}
        id={id}
        aria-label={ariaLabel}
        onFocus={selectOnFocus ? (e) => e.currentTarget.select() : undefined}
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

/**
 * Pill radio group. One tab stop (the checked pill); arrow keys, Home and End move the
 * selection, as with native radios.
 */
function Segmented({
  labelId,
  describedBy,
  options,
  value,
  onChange,
  onPick,
  cols,
}: {
  labelId: string;
  describedBy?: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  /** Fires only for pointer/Enter/Space picks, not arrow-key moves. */
  onPick?: (v: string) => void;
  cols: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = options.length - 1;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      className={`mt-2 grid gap-2 sm:flex sm:flex-wrap ${cols}`}
    >
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => {
              onChange(o.value);
              onPick?.(o.value);
            }}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`tnum inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-[0.9375rem] font-medium transition-colors sm:min-w-[4.25rem] ${
              on
                ? "border-ink bg-ink text-paper"
                : "border-sand bg-paper text-ink hover:border-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

const parseDecimal = (s: string) => (s === "" || s === "." ? null : Number(s));

export default function PaymentEstimator() {
  const [price, setPrice] = useState<number | null>(offer.from);
  const [downText, setDownText] = useState("0");
  const [downOther, setDownOther] = useState(false);
  const [term, setTerm] = useState("30");
  const [rateText, setRateText] = useState("6.5");
  const otherRef = useRef<HTMLInputElement>(null);
  const focusOther = useRef(false);

  // After a pointer pick of "Other", move into the percent field that just appeared.
  useEffect(() => {
    if (downOther && focusOther.current) otherRef.current?.focus();
    focusOther.current = false;
  }, [downOther]);

  const downPct = parseDecimal(downText);
  const rate = parseDecimal(rateText);
  const years = Number(term);

  const priceErr =
    price == null
      ? "Enter a home price."
      : price < PRICE_MIN || price > PRICE_MAX
        ? `Enter a price between ${usd(PRICE_MIN)} and ${usd(PRICE_MAX)}.`
        : null;
  const downErr =
    downPct == null ? "Enter a down payment percent, or 0." : downPct > DOWN_MAX ? `Enter ${DOWN_MAX}% or less.` : null;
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
    const n = years * 12;
    monthly = r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
  }
  const money = (n: number) => usd(Math.round(n));

  const summary = ready
    ? `Home ${money(price)}, ${downPct}% down, ${years}-year at ${rate}%: ` +
      `about ${money(monthly)} per month in principal and interest. ` +
      `Please confirm what I would actually qualify for.`
    : "";

  function pickDown(v: string) {
    if (v === OTHER) {
      setDownOther(true);
      return;
    }
    setDownOther(false);
    setDownText(v);
  }

  const downLine = downErr
    ? null
    : downPct === 0
      ? "0% down may be available for eligible first-time buyers"
      : ready
        ? `${money(down)} down`
        : `${downPct}% down`;

  const emptyMsg = priceErr ? "Enter a home price to see a payment" : "Check your entries to see a payment";

  return (
    <section className="scroll-mt-24" aria-labelledby="estimator-heading">
      <div className="grid overflow-hidden rounded-card border border-sand bg-card lg:grid-cols-[1fr_22rem] lg:grid-rows-[auto_1fr]">
        <div className="p-5 pb-4 sm:p-8 sm:pb-6 lg:pb-0">
          <h2 id="estimator-heading" className="font-display text-2xl font-semibold text-ink">
            Estimate your monthly payment
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Principal and interest only. Taxes, insurance and HOA are extra.
          </p>
        </div>

        {/* Result first on phones, since the number is the point; right column on desktop. */}
        <div className="flex flex-col border-y border-sand bg-bone p-5 sm:p-8 lg:justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-y-0 lg:border-l">
          <p className="text-sm font-semibold text-muted">Estimated monthly payment</p>
          <div aria-live="polite" aria-atomic="true" className="mt-2 min-h-[5.5rem]">
            {ready ? (
              <>
                <p className="tnum text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-5xl">
                  {money(monthly)}
                  <span className="ml-1 text-lg font-medium text-muted">/mo</span>
                </p>
                <p className="mt-2 text-sm text-muted">On a {money(loan)} loan</p>
              </>
            ) : (
              <p className="pt-1 text-xl font-medium leading-snug text-muted">{emptyMsg}</p>
            )}
          </div>
          <div className="pt-5 lg:pt-8">
            {ready ? (
              <Link
                href={`/contact?interest=financing&est=${encodeURIComponent(summary)}#form`}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-[0.9375rem] font-semibold text-paper transition-opacity hover:opacity-90"
              >
                Talk to us about financing
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-ink/20 px-6 py-3 text-[0.9375rem] font-semibold text-muted"
              >
                Talk to us about financing
              </span>
            )}
          </div>
        </div>

        <div className="grid content-start gap-6 p-5 sm:p-8 lg:pt-6">
          <div>
            <label htmlFor="est-price" className={labelCls}>
              Home price
            </label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <div className="w-full sm:w-64">
                <CurrencyInput
                  id="est-price"
                  value={price}
                  onChange={setPrice}
                  invalid={!!priceErr}
                  describedBy={priceErr ? "est-price-err" : undefined}
                />
              </div>
              {price !== offer.from && (
                <button
                  type="button"
                  onClick={() => setPrice(offer.from)}
                  className="tnum relative mt-2 inline-flex h-8 items-center rounded-full border border-sand px-3 text-sm text-muted transition-colors before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] hover:border-ink hover:text-ink"
                >
                  {offer.community} · {usd(offer.from)}
                </button>
              )}
            </div>
            {priceErr && (
              <p id="est-price-err" className={errCls}>
                {priceErr}
              </p>
            )}
          </div>

          <div>
            <span id="est-down-label" className={labelCls}>
              Down payment
            </span>
            <Segmented
              labelId="est-down-label"
              describedBy="est-down-note"
              options={DOWN_OPTIONS}
              value={downOther ? OTHER : downText}
              onChange={pickDown}
              onPick={(v) => {
                focusOther.current = v === OTHER;
              }}
              cols="grid-cols-3"
            />
            {downOther && (
              <DecimalInput
                id="est-down-other"
                inputRef={otherRef}
                selectOnFocus
                ariaLabel="Down payment percent"
                value={downText}
                onChange={setDownText}
                invalid={!!downErr}
                describedBy="est-down-note"
                placeholder="7"
                className="mt-3 w-32"
              />
            )}
            <p id="est-down-note" className={downErr ? errCls : noteCls}>
              {downErr ?? downLine}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-x-10">
            <div>
              <span id="est-term-label" className={labelCls}>
                Loan term
              </span>
              <Segmented
                labelId="est-term-label"
                options={TERM_OPTIONS}
                value={term}
                onChange={setTerm}
                cols="grid-cols-3"
              />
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
                className="mt-2 w-32"
              />
              <p id="est-rate-note" className={rateErr ? errCls : noteCls}>
                {rateErr ?? "Use the rate your lender quotes."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
