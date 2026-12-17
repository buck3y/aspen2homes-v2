import { NextResponse } from "next/server";

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  intent?: string;
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: LeadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 200);
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 200);
  const message = clean(body.message);
  const intent = clean(body.intent, 60) || "contact";

  if (!name || !phone || !email) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  const row = {
    name,
    phone: phone || "not provided",
    email,
    message: message || null,
    intent,
    source: "aspen2homes-v2",
    created_at: new Date().toISOString(),
  };

  // 1) Supabase (same public.leads table the previous sites used).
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
    } catch {
      stored = false;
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
          subject: `New lead (${intent}): ${name}`,
          text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nIntent: ${intent}\n\n${message}`,
        }),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }

  // A lead must land somewhere, or we fail loudly so the form shows the error state.
  if (!stored && !emailed) {
    console.error("lead: no delivery configured or all failed", { hasSupabase: !!stored, hasResend: emailed });
    return NextResponse.json({ ok: false, error: "delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, stored, emailed });
}
