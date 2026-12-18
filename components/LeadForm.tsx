"use client";

import { useEffect, useState } from "react";
import { offer, site } from "@/lib/site";

type Props = {
  /** Marks the form's intent, e.g. "contact", "sunset-retreat", "financing". */
  intent: string;
  title?: string;
  blurb?: string;
  compact?: boolean;
  /** Pre-selects a release home ("The California Ranch", ...). */
  defaultHome?: string;
};

const HOME_OPTIONS: [string, string][] = [
  ["", "Which home? (not sure yet)"],
  ...offer.release.map(
    ([name, status]) =>
      [name, `${name}: ${status === "Reserving" ? "reserving now" : "waitlist"}`] as [string, string],
  ),
  ["Other", "A different model / not a release home"],
];

export default function LeadForm({
  intent,
  title = "Tell us about your home",
  blurb,
  compact,
  defaultHome = "",
}: Props) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [home, setHome] = useState(defaultHome);
  const [msg, setMsg] = useState("");

  // Support deep links like /available-homes?home=Home%201 and
  // /contact?interest=lot#form for the conversation CTAs around the site.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const homeParam = q.get("home");
    if (homeParam) setHome(homeParam);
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
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, intent }),
      });
      if (!res.ok) throw new Error("lead failed");
      setState("ok");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className="rounded-card border border-sand bg-sand-2 p-8 text-center" role="status">
        <p className="font-display text-2xl text-ink">Got it. Thank you.</p>
        <p className="mt-2 text-sm text-muted">
          We&rsquo;ll follow up {site.followUp}. Prefer to talk now? Call{" "}
          <a className="font-semibold text-clay" href={site.phoneHref}>
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      id="form"
      onSubmit={onSubmit}
      className={`scroll-mt-24 ${compact ? "" : "rounded-card bg-card border border-sand p-6 sm:p-8"}`}
    >
      {!compact && (
        <>
          <p className="font-display text-2xl font-semibold text-ink">{title}</p>
          {blurb && <p className="mt-2 text-sm text-muted">{blurb}</p>}
        </>
      )}
      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${intent}-name`} className="text-sm font-semibold text-ink">Name</label>
          <input id={`${intent}-name`} name="name" required autoComplete="name" placeholder="e.g. Jordan Reyes…" className="field mt-1.5" />
        </div>
        <div>
          <label htmlFor={`${intent}-phone`} className="text-sm font-semibold text-ink">Phone</label>
          <input id={`${intent}-phone`} name="phone" required autoComplete="tel" inputMode="tel" placeholder="(661) 555-0100…" className="field mt-1.5" />
        </div>
        <div>
          <label htmlFor={`${intent}-email`} className="text-sm font-semibold text-ink">Email</label>
          <input id={`${intent}-email`} name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@example.com…" className="field mt-1.5" />
        </div>
        <div>
          <label htmlFor={`${intent}-home`} className="text-sm font-semibold text-ink">Which home?</label>
          <select id={`${intent}-home`} name="home" value={home} onChange={(e) => setHome(e.target.value)} className="field mt-1.5">
            {HOME_OPTIONS.map(([value, label]) => (
              <option key={value || "any"} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {!compact && (
          <div>
            <label htmlFor={`${intent}-message`} className="text-sm font-semibold text-ink">Message (optional)</label>
            <textarea id={`${intent}-message`} name="message" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Budget, timeline, or questions…" className="field mt-1.5 resize-y" />
          </div>
        )}
        <input type="hidden" name="website" value="" tabIndex={-1} autoComplete="off" />
        <button type="submit" disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send"}
        </button>
        {state === "error" && (
          <p className="text-sm text-rust" role="alert">
            Something went wrong. Please call us at{" "}
            <a className="font-semibold underline" href={site.phoneHref}>{site.phone}</a>{" "}
            and we&rsquo;ll take it from there.
          </p>
        )}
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
