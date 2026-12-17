import Link from "next/link";
import { pageMeta, siteConfig } from "@/config/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Apna Labs (apnalabs.ai) collects, uses, and protects your personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const office = siteConfig.officeLocations[0];

  return (
    <div className="bg-paper text-ink">
      <div className="site-container py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="font-sans text-3xl font-medium tracking-tight text-ink max-[239px]:text-[8px] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs uppercase tracking-wider text-muted max-[239px]:text-[8px]">
            Last updated: 11 November 2026
          </p>

          <div className="mt-8 space-y-8 border-t border-line pt-8 text-[14px] leading-relaxed text-muted max-[239px]:break-words max-[239px]:text-[8px]">
            <p>
              This website, apnalabs.ai, is operated by Apna Labs (Lakve
              Technologies Private Limited) (&quot;we&quot;, &quot;us&quot;,
              &quot;our&quot;). This policy explains what information we
              collect, how we use it, and your choices.
            </p>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                1. Information we collect
              </h2>
              <p className="mt-2">
                When you contact us through our website, email, phone, or
                WhatsApp, we may collect your name, email address, phone number,
                company name, and the details of your project enquiry. We may
                also collect basic technical data such as browser type and pages
                visited through analytics tools.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                2. How we use your information
              </h2>
              <p className="mt-2">We use your information to:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>respond to your enquiries and provide project consultation;</li>
                <li>
                  send service-related messages, including via WhatsApp, email,
                  or phone;
                </li>
                <li>improve our website and services;</li>
                <li>meet legal and regulatory obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                3. WhatsApp communication
              </h2>
              <p className="mt-2">
                If you message us on WhatsApp or give us your number, we may
                reply to you or send updates about your enquiry using the
                WhatsApp Business Platform. We only send marketing messages if
                you have agreed to receive them. You can ask us to stop at any
                time by replying &quot;STOP&quot; or contacting us using the
                details below.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                4. Sharing of information
              </h2>
              <p className="mt-2">
                We do not sell your personal information. We share it only with
                service providers that help us operate our business (such as
                hosting, analytics, and messaging providers, including Meta for
                WhatsApp), and where required by law.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                5. Data retention and security
              </h2>
              <p className="mt-2">
                We keep your information only as long as needed for the purposes
                above and take reasonable steps to protect it. No method of
                transmission over the internet is completely secure.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                6. Your rights
              </h2>
              <p className="mt-2">
                You may ask us to access, correct, or delete your personal
                information, or withdraw your consent to messaging, by
                contacting us at the details below.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                7. Changes to this policy
              </h2>
              <p className="mt-2">
                We may update this policy from time to time. The latest version
                will always be available on this page.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                8. Contact us
              </h2>
              <p className="mt-2">
                Apna Labs · Lakve Technologies Private Limited
                <br />
                {office?.address}
                <br />
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink underline decoration-line underline-offset-4 hover:text-terracotta"
                >
                  {siteConfig.email}
                </a>
                <br />
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="text-ink underline decoration-line underline-offset-4 hover:text-terracotta"
                >
                  {siteConfig.phone}
                </a>
              </p>
            </section>

            <div className="border-t border-line pt-6">
              <Link
                href="/terms-of-service"
                className="text-xs uppercase tracking-wider text-ink underline decoration-line underline-offset-4 hover:text-terracotta"
              >
                Read Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
