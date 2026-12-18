"use client";

import { useEffect, useRef, useState } from "react";
import { offer, plans, plansSorted, site } from "@/lib/site";

/** A quick "what can we help with" choice. Sent with the lead as `topic`. */
export type LeadTopic = {
  label: string;
  /** Pre-selects this home when the visitor has not picked one yet. */
  home?: string;
  /** Message box hint while this topic is selected. */
  placeholder: string;
};

type Props = {
  /** Marks the form's intent, e.g. "contact", "plan:sunset-retreat", "financing". */
  intent: string;
  title?: string;
  blurb?: string;
  compact?: boolean;
  /** Pre-selects a home by name ("Sunset Retreat", ...). */
  defaultHome?: string;
  topics?: LeadTopic[];
};

const NOT_SURE = "";
const OTHER = "Other";

// Every plan on the site, the reserving home first. Release homes say so.
const HOME_OPTIONS: [string, string][] = [
  [NOT_SURE, "Not sure yet"],
  ...plansSorted.map((p) => {
    const release = offer.release.find(([name]) => name === p.name);
    const note = release ? (release[1] === "Reserving" ? "reserving now" : "waitlist") : "";
    return [p.name, note ? `${p.name}: ${note}` : p.name] as [string, string];
  }),
  [OTHER, "A different model or custom plan"],
];
const HOME_VALUES = new Set(HOME_OPTIONS.map(([value]) => value));

type Field = "name" | "phone" | "email";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(field: Field, raw: string): string {
  const v = raw.trim();
  if (field === "name") return v ? "" : "Please enter your name.";
  if (field === "phone") {
    if (!v) return "Please enter a phone number.";
    const digits = v.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15 ? "" : "Enter a phone number with area code, like (661) 555-0100.";
  }
  if (!v) return "Please enter your email.";
  return EMAIL_RE.test(v) ? "" : "Enter an email address like you@example.com.";
}

const FIELDS: {
  name: Field;
  label: string;
  type?: "email";
  autoComplete: string;
  inputMode?: "tel";
  placeholder: string;
}[] = [
  { name: "name", label: "Name", autoComplete: "name", placeholder: "e.g. Jordan Reyes" },
  { name: "phone", label: "Phone", autoComplete: "tel", inputMode: "tel", placeholder: "(661) 555-0100" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
];

// Error red, pulled toward the page ink so it holds contrast in both schemes.
const ERROR_TEXT = "text-[color-mix(in_oklab,var(--color-rust)_72%,var(--color-ink))]";

export default function LeadForm({
  intent,
  title = "Tell us about your home",
  blurb,
  compact,
  defaultHome = "",
  topics,
}: Props) {
  const planSlug = /^plan:(.+)$/.exec(intent)?.[1];
  const planHome = plans.find((p) => p.slug === planSlug)?.name ?? "";

  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [home, setHome] = useState(defaultHome || planHome);
  const [msg, setMsg] = useState("");
  const [topic, setTopic] = useState<LeadTopic | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const sending = useRef(false);
  const topicsRef = useRef(topics);
  const okRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  // Support deep links like /available-homes?home=Home%201 and
  // /contact?interest=lot#form for the conversation CTAs around the site.
  // Read after mount (the URL is not known to the server render), then
  // applied from a callback so the form hydrates identically first.
  useEffect(() => {
    topicsRef.current = topics;
  });
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const q = new URLSearchParams(window.location.search);
      const homeParam = q.get("home");
      if (homeParam && HOME_VALUES.has(homeParam)) setHome(homeParam);
      if (q.get("interest") === "financing") {
        const financingTopic = topicsRef.current?.find((t) => t.label === "Ask about financing");
        if (financingTopic) setTopic(financingTopic);
      }
      const est = q.get("est");
      if (est) {
        setMsg(est);
        return;
      }
      const interest = q.get("interest");
      if (!interest) return;
      const starters: Record<string, string> = {
        lot: "I own a lot and want to talk about building on it.",
        tour: "I'd like to schedule a visit or a call.",
        unsure: "I'm not sure yet - help me figure out what fits.",
      };
      setMsg(starters[interest] ?? `Asking about: ${interest}.`);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Move screen-reader and keyboard focus to the outcome.
  useEffect(() => {
    if (state === "ok") okRef.current?.focus();
    if (state === "error") errorRef.current?.focus();
  }, [state]);

  const fieldId = (f: string) => `${intent.replace(/[^a-z0-9]+/gi, "-")}-${f}`;

  function check(field: Field, value: string) {
    setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));
  }

  function pickTopic(t: LeadTopic) {
    if (topic?.label === t.label) {
      setTopic(null);
      return;
    }
    setTopic(t);
    if (t.home && !home) setHome(t.home);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Validate everything, then land on the first field that needs attention.
    const next: Errors = {};
    for (const { name } of FIELDS) {
      const message = validate(name, String(data[name] ?? ""));
      if (message) next[name] = message;
    }
    setErrors(next);
    const firstBad = FIELDS.find(({ name }) => next[name]);
    if (firstBad) {
      (form.elements.namedItem(firstBad.name) as HTMLElement | null)?.focus();
      return;
    }

    sending.current = true;
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, intent, topic: topic?.label ?? "" }),
      });
      if (!res.ok) throw new Error("lead failed");
      setState("ok");
    } catch {
      setState("error");
    } finally {
      sending.current = false;
    }
  }

  if (state === "ok") {
    return (
      <div
        ref={okRef}
        tabIndex={-1}
        role="status"
        className="scroll-mt-24 rounded-card border border-sand bg-sand-2 p-8 text-center outline-none"
      >
        <p className="font-display text-2xl text-ink">Got it. Thank you.</p>
        <p className="mt-3 text-sm text-ink">
          We&rsquo;ll follow up {site.followUp}, by phone or email, using the details you sent.
        </p>
        <p className="mt-3 text-sm text-muted">
          Want to talk right now? Call{" "}
          <a className="whitespace-nowrap font-semibold text-clay hover:text-clay-hover" href={site.phoneHref}>
            {site.phone}
          </a>
          . {site.hours}.
        </p>
      </div>
    );
  }

  const sendingNow = state === "sending";

  return (
    <form
      id="form"
      noValidate
      onSubmit={onSubmit}
      aria-busy={sendingNow}
      className={`scroll-mt-24 ${compact ? "" : "rounded-card bg-card border border-sand p-6 sm:p-8"}`}
    >
      {!compact && (
        <>
          <p className="font-display text-2xl font-semibold text-ink">{title}</p>
          {blurb && <p className="mt-2 text-sm text-muted">{blurb}</p>}
        </>
      )}
      <div className="mt-6 space-y-5">
        {topics && topics.length > 0 && (
          <fieldset>
            <legend className="text-sm font-semibold text-ink">
              What can we help with? <span className="font-normal text-muted">(optional)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {topics.map((t) => {
                const on = topic?.label === t.label;
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pickTopic(t)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      on
                        ? "border-ink bg-ink text-paper"
                        : "border-sand bg-paper text-ink hover:border-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {FIELDS.map(({ name, label, type, autoComplete, inputMode, placeholder }) => {
          const id = fieldId(name);
          const error = errors[name];
          return (
            <div key={name}>
              <label htmlFor={id} className="text-sm font-semibold text-ink">
                {label}
                <span aria-hidden className="ml-0.5 text-clay">*</span>
              </label>
              <input
                id={id}
                name={name}
                type={type}
                required
                autoComplete={autoComplete}
                inputMode={inputMode}
                spellCheck={name === "name" ? undefined : false}
                placeholder={placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                onBlur={(e) => check(name, e.currentTarget.value)}
                onChange={(e) => {
                  // Don't scold while typing; once an error shows, clear it as soon as it's fixed.
                  if (errors[name]) check(name, e.currentTarget.value);
                }}
                className="field mt-1.5 aria-invalid:border-rust!"
              />
              {error && (
                <p id={`${id}-error`} className={`mt-1.5 text-sm ${ERROR_TEXT}`}>
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <div>
          <label htmlFor={fieldId("home")} className="text-sm font-semibold text-ink">Which home?</label>
          <select id={fieldId("home")} name="home" value={home} onChange={(e) => setHome(e.target.value)} className="field mt-1.5">
            {HOME_OPTIONS.map(([value, label]) => (
              <option key={value || "any"} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {!compact && (
          <div>
            <label htmlFor={fieldId("message")} className="text-sm font-semibold text-ink">
              Message <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id={fieldId("message")}
              name="message"
              rows={4}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder={topic?.placeholder ?? "Budget, timeline, or questions"}
              className="field mt-1.5 resize-y"
            />
          </div>
        )}
        <input type="hidden" name="website" value="" tabIndex={-1} autoComplete="off" />
        {state === "error" && (
          <div
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            className={`rounded-[10px] border border-rust/50 bg-sand-2 px-4 py-3 text-sm outline-none ${ERROR_TEXT}`}
          >
            <p className="font-semibold">That didn&rsquo;t go through.</p>
            <p className="mt-1 text-ink">
              Your details are still here, so you can try again. Or call us at{" "}
              <a className="whitespace-nowrap font-semibold underline" href={site.phoneHref}>{site.phone}</a>{" "}
              and we&rsquo;ll take it from there.
            </p>
          </div>
        )}
        <button type="submit" disabled={sendingNow} className="btn-primary w-full disabled:cursor-wait disabled:opacity-60">
          {sendingNow ? "Sending…" : "Send"}
        </button>
        <p className="text-xs leading-5 text-muted">
          By sending, you agree we may call or email you about this request. Sending this form
          does not sign you up for text messages. We text only people who text us first, and we
          send no marketing texts. See our{" "}
          <a href="/terms" className="underline">terms</a>,{" "}
          <a href="/privacy" className="underline">privacy notice</a>, and{" "}
          <a href="/sms-terms" className="underline">text terms</a>.
        </p>
      </div>
    </form>
  );
}
