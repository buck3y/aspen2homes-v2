import { NextResponse } from "next/server";

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  intent?: string;
  home?: string; // which release home they want to reserve
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Maps the form onto the shared public.leads schema
// (apen2website/supabase/migrations/20261006000000_create_leads.sql).
// Columns that don't exist on that table (message, intent) are mapped:
// message -> notes, intent -> interest (+ plan when it's a model page).
export async function POST(req: Request) {
  let body: LeadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 150);
  const message = clean(body.message, 3000);
  const intent = clean(body.intent, 60) || "contact";
  const home = clean(body.home, 60);
  const interest = home ? `${intent} — ${home}` : intent;

  if (!name || !phone) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  const planMatch = /^plan:(.+)$/.exec(intent);
  const origin = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aspen2homes.com").host;
    } catch {
      return null;
    }
  })();

  const row = {
    name,
    phone: phone || "not provided",
    email: email || null,
    notes: message || null,
    interest,
    plan: planMatch ? planMatch[1] : null,
    source: "Website",
    origin_domain: origin,
    raw: {
      name,
      phone,
      email,
      message,
      intent,
      home: home || null,
      receivedAt: new Date().toISOString(),
    },
  };

  // 1) Supabase (shared public.leads table; service-role key, server only).
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let stored = false;
  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
      });
      stored = res.ok;
      if (!res.ok) console.error("lead: supabase rejected", res.status, await res.text());
    } catch (err) {
      console.error("lead: supabase error", err);
    }
  }

  // 2) Optional email notification via Resend.
  let emailed = false;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL;
  if (resendKey && notifyTo) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL ?? "Aspen II Homes Website <onboarding@resend.dev>",
          to: [notifyTo],
          subject: `New lead (${interest}): ${name}`,
          text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nIntent: ${intent}\nHome: ${home || "-"}\n\n${message}`,
        }),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }

  // A lead must land somewhere, or we fail loudly so the form shows the error state.
  if (!stored && !emailed) {
    console.error("lead: no delivery configured or all failed");
    return NextResponse.json({ ok: false, error: "delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, stored, emailed });
}
