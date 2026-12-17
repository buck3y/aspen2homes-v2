"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Props = {
  /** Marks the form's intent, e.g. "contact", "sunset-retreat", "financing". */
  intent: string;
  title?: string;
  blurb?: string;
  compact?: boolean;
};

export default function LeadForm({ intent, title = "Tell us about your home", blurb, compact }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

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
        <p className="font-display text-2xl text-ink">Got it — thank you.</p>
        <p className="mt-2 text-sm text-muted">
          We&apos;ll follow up {site.followUp}. Prefer to talk now? Call{" "}
          <a className="font-semibold text-clay" href={site.phoneHref}>
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "" : "rounded-card border border-sand bg-paper p-6 sm:p-8"}>
      {!compact && (
        <>
          <p className="font-display text-2xl font-semibold text-ink">{title}</p>
          {blurb && <p className="mt-2 text-sm text-muted">{blurb}</p>}
        </>
      )}
      <div className="mt-5 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="sr-only" htmlFor={`${intent}-name`}>Name</label>
          <input id={`${intent}-name`} name="name" required autoComplete="name" placeholder="Name" className="field" />
          <label className="sr-only" htmlFor={`${intent}-phone`}>Phone</label>
          <input id={`${intent}-phone`} name="phone" required autoComplete="tel" inputMode="tel" placeholder="Phone" className="field" />
        </div>
        <label className="sr-only" htmlFor={`${intent}-email`}>Email</label>
        <input id={`${intent}-email`} name="email" type="email" required autoComplete="email" placeholder="Email" className="field" />
        {!compact && (
          <>
            <label className="sr-only" htmlFor={`${intent}-message`}>Message</label>
            <textarea
              id={`${intent}-message`}
              name="message"
              rows={4}
              placeholder="Budget, timeline, first-time buyer? Anything we should know."
              className="field resize-y"
            />
          </>
        )}
        <input type="hidden" name="website" value="" tabIndex={-1} autoComplete="off" />
        <button type="submit" disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send"}
        </button>
        {state === "error" && (
          <p className="text-sm text-rust" role="alert">
            Something went wrong. Please call us at{" "}
            <a className="font-semibold underline" href={site.phoneHref}>{site.phone}</a>{" "}
            and we&apos;ll take it from there.
          </p>
        )}
        <p className="text-xs leading-5 text-muted">
          By sending, you agree to be contacted about your inquiry. See our{" "}
          <a href="/privacy" className="underline">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}
