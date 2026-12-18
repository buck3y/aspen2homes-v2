import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the information you share through this website.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" blurb="Last updated: December 2026" />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="max-w-[42rem] space-y-10 text-base leading-7 text-ink/80 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_a]:text-clay [&_a:hover]:text-clay-hover">
        <section>
          <h2>What we collect</h2>
          <p>
            When you submit a form on this website we collect the information you give us: typically your name, phone number, email address and message. If you call or email us,
            we keep that correspondence too.
          </p>
        </section>

        <section>
          <h2>How we use it</h2>
          <p>
            We use your information to respond to your inquiry about homes, availability,
            financing and reservations, and to follow up with you about The California Ranch release.
            We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2>Who sees it</h2>
          <p>
            Your information is stored in our own database, on our own server, solely to run our
            business. We do not use third-party form services or marketing platforms. We may share
            it with a lender you ask us to contact, only with your direction.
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
          <h2>Cookies and analytics</h2>
          <p>
            On a first visit a consent bar asks whether measurement tools may run. If you accept,
            we load Google Analytics and, when configured, Microsoft Clarity and a Meta pixel;
            those services set their own cookies and device identifiers under their own terms. If
            you choose &ldquo;Essential only&rdquo;, nothing but the bare minimum to run this site
            loads, and we collect no analytics at all. Your choice stays in your browser until you
            clear it, and you can withdraw it any time by clearing site data or contacting us.
          </p>
        </section>

        <section>
          <h2>California residents</h2>
          <p>
            Under the California Consumer Privacy Act (as amended by the CPRA) you can ask us what
            personal information we collect, have it deleted, or have it corrected. We do not sell
            or share personal information, and we do not collect or sell sensitive personal
            information. Call, email or write to us using the details below and we will answer
            within 30 days. We will never discriminate against you for exercising these rights.
            Analytics consent is asked on first visit and can be withdrawn at any time.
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
    </>
  );
}
