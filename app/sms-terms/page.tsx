import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Text messaging terms — Aspen II Homes",
  description:
    "How texting the Aspen II Homes text assistant works: how to start, message frequency, costs, how to stop, and how we handle your information.",
};

export default function SmsTermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
        Texting Aspen II Homes
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: October 26, 2026</p>

      <p className="mt-6 rounded-card border border-sand bg-card px-5 py-4 text-sm leading-6 text-ink">
        <strong>Status:</strong> our text line is not live yet. Until it is, please call{" "}
        <a className="font-semibold text-clay" href="tel:+16617768635">
          (661) 776-8635
        </a>{" "}
        or use the <Link href="/contact" className="font-semibold text-clay hover:underline">contact form</Link>.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">What this is</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Program name: Aspen II Homes text assistant. Operator: Aspen II Homes, Inc., a licensed
        California home builder (CSLB #1004058). You can text our number to ask about our homes,
        floor plans, financing programs and tours. An automated assistant (an AI, not a person)
        answers your texts, can take your name and a message for our team, and our staff follow up
        by phone, text or email. See also our{" "}
        <Link href="/privacy" className="font-semibold text-clay hover:underline">
          privacy notice
        </Link>
        .
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">How you start</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        You start by texting us first: text the word <strong className="text-ink">HOMES</strong>, or
        any question, to (661) 776-8635. We only reply to texts you send. We do not text you first,
        and we do not sign you up for a list. Filling in a form on our website does not sign you up
        for text messages. Agreeing to text with us is not a condition of buying a home or of any
        service.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">
        What we send and how often
      </h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Our texts are replies to the messages you send us: answers to your questions, confirmation
        that your message or tour request reached our team, and follow-up from our staff about what
        you asked. We do not send marketing or promotional texts through this program. Message
        frequency varies: it depends on how many texts you send us, and the assistant stops after a
        short conversation and hands you to our team.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Cost</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Message and data rates may apply, according to your mobile carrier plan. We do not charge
        for texting.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">
        How to stop or get help
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-muted">
        <li>
          Reply <strong className="text-ink">STOP</strong> (or UNSUBSCRIBE, CANCEL, END or QUIT) at
          any time. We confirm once and then send nothing more. Reply <strong className="text-ink">START</strong>{" "}
          to turn texts back on.
        </li>
        <li>
          Reply <strong className="text-ink">HELP</strong> for help. We answer with our company
          name, license number, phone number and hours, or call (661) 776-8635. We are open daily,
          7:00 AM – 7:00 PM.
        </li>
      </ul>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Your information</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Your phone number and what you text us are used to answer you and to follow up. We do not
        sell your information, and we do not share mobile information, including phone numbers and
        text-messaging consent, with third parties for their marketing or promotional purposes. We
        do use service providers to run the program: our text-message carrier, the database that
        stores your conversation, our email service, and the AI service that writes the
        assistant&rsquo;s replies. Do not text us Social Security, bank or card numbers.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Carriers</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Mobile carriers are not liable for delayed or undelivered messages. Texting works only where
        your carrier supports it, and only for U.S. numbers.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Contact</h2>
      <p className="mt-3 text-base leading-7 text-muted">
        Aspen II Homes, Inc. (CSLB #1004058), 30330 Horsethief Dr, Tehachapi, CA 93561. Phone
        (661) 776-8635. Email{" "}
        <a className="font-semibold text-clay" href="mailto:Aspen2homes@gmail.com">
          Aspen2homes@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
