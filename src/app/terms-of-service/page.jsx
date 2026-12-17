import Link from "next/link";
import { pageMeta, siteConfig } from "@/config/site";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description:
    "Terms of Service for using the apnalabs.ai website and services, operated by Apna Labs (Lakve Technologies Private Limited).",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  const office = siteConfig.officeLocations[0];

  return (
    <div className="bg-paper text-ink">
      <div className="site-container py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="font-sans text-3xl font-medium tracking-tight text-ink max-[239px]:text-[8px] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs uppercase tracking-wider text-muted max-[239px]:text-[8px]">
            Last updated: 11 November 2026
          </p>

          <div className="mt-8 space-y-8 border-t border-line pt-8 text-[14px] leading-relaxed text-muted max-[239px]:break-words max-[239px]:text-[8px]">
            <p>
              These terms apply to your use of apnalabs.ai, operated by Apna
              Labs (Lakve Technologies Private Limited) (&quot;we&quot;,
              &quot;us&quot;, &quot;our&quot;). By using this website you agree
              to these terms.
            </p>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                1. Our services
              </h2>
              <p className="mt-2">
                We provide software development services, including website,
                mobile app, and web application development, cloud
                architecture, DevOps, and technical consulting. The scope,
                timeline, and fees for each project are agreed in writing before
                work begins.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                2. Use of the website
              </h2>
              <p className="mt-2">
                You agree to use this website lawfully and not to misuse it,
                attempt to gain unauthorised access, or submit false or
                misleading information through our forms.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                3. Communication and messaging
              </h2>
              <p className="mt-2">
                By contacting us or sharing your phone number, you agree that we
                may reply to you by email, phone, or WhatsApp about your
                enquiry. You can opt out of messages at any time by telling us.
                Our handling of your data is described in our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-ink underline decoration-line underline-offset-4 hover:text-terracotta"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                4. Intellectual property
              </h2>
              <p className="mt-2">
                The content on this website, including text, logos, and design,
                belongs to Apna Labs / Lakve Technologies Private Limited unless
                stated otherwise. Ownership of project deliverables is governed
                by the agreement for that project.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                5. Limitation of liability
              </h2>
              <p className="mt-2">
                The website is provided &quot;as is&quot;. To the extent
                permitted by law, we are not liable for indirect or
                consequential losses arising from your use of the website.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                6. Governing law
              </h2>
              <p className="mt-2">
                These terms are governed by the laws of India. Disputes are
                subject to the courts at Rajamahendravaram, Andhra Pradesh.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-medium text-ink">
                7. Changes to these terms
              </h2>
              <p className="mt-2">
                We may update these terms from time to time. The latest version
                will always be on this page.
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
          </div>
        </div>
      </div>
    </div>
  );
}
