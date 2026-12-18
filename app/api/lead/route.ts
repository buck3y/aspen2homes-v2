import { NextResponse } from "next/server";
import { insertLead } from "@/lib/db";

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  intent?: string;
  topic?: string; // "What can we help with?" chip on the contact form
  home?: string; // which release home they want to reserve
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Leads land in self-hosted Postgres (sql/schema.sql). message -> notes,
// intent -> interest, and the release home rides along in interest and raw.
// The optional topic chip is stored as a first line of the message, so no schema change.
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
  const topic = clean(body.topic, 60);
  const typed = clean(body.message, 3000);
  const message = topic ? `Topic: ${topic}${typed ? `\n\n${typed}` : ""}` : typed;
  const intent = clean(body.intent, 60) || "contact";
  const home = clean(body.home, 60);
  const interest = home ? `${intent} — ${home}` : intent;

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "missing fields", field: !name ? "name" : "phone" },
      { status: 400 },
    );
  }
  const phoneDigits = phone.replace(/\D/g, "").length;
  if (phoneDigits < 10 || phoneDigits > 15) {
    return NextResponse.json({ ok: false, error: "invalid phone", field: "phone" }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid email", field: "email" }, { status: 400 });
  }

  const planMatch = /^plan:(.+)$/.exec(intent);
  const origin = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aspen2homes.com").host;
    } catch {
      return null;
    }
  })();

  // 1) Postgres is the source of truth.
  let stored = false;
  try {
    await insertLead({
      name,
      phone,
      email: email || null,
      notes: message || null,
      interest,
      plan: planMatch ? planMatch[1] : null,
      source: "Website",
      originDomain: origin,
      raw: {
        name,
        phone,
        email,
        message: typed,
        topic: topic || null,
        intent,
        home: home || null,
        receivedAt: new Date().toISOString(),
      },
    });
    stored = true;
  } catch (err) {
    console.error("lead: postgres insert failed", err);
  }

  // 2) Optional email notification via Resend (not required to store).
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
