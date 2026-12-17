import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the information you share through this website.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-semibold text-ink">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

      <div className="prose-sm mt-8 space-y-6 text-sm leading-7 text-muted [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink">
        <section>
          <h2>What we collect</h2>
          <p>
            When you submit a form on this website we collect the information you give us —
            typically your name, phone number, email address and message. If you call or email us,
            we keep that correspondence too.
          </p>
        </section>

        <section>
          <h2>How we use it</h2>
          <p>
            We use your information to respond to your inquiry about homes, availability,
            financing and reservations, and to follow up with you about the The California Ranch release.
            We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2>Who sees it</h2>
          <p>
            Your information is stored with our website and lead-management providers (including
            our form service and database provider) solely to run our business. We may share it
            with a lender you ask us to contact, only with your direction.
          </p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>
            We keep your contact details for up to 2 years after your last contact with us, then
            delete them. Purchase records are kept as long as the law requires.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can ask us to delete your information, correct it, or stop contacting you at any
            time. We answer data requests within 30 days. To opt out of messages, reply to our
            texts or emails, or contact us directly.
          </p>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            We take reasonable steps to protect your information, including encrypted connections
            and access-controlled storage. No system is perfect, but we don&rsquo;t store payment
            card numbers on this site.
          </p>
        </section>

        <section>
          <h2>Contact us</h2>
          <p>
            Questions about this policy or your data? Call{" "}
            <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>, email{" "}
            <a className="font-semibold text-clay" href={`mailto:${site.email}`}>{site.email}</a>,
            or write to {site.address}.
          </p>
        </section>
      </div>
    </div>
  );
}
