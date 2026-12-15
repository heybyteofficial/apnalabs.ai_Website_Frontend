import Link from "next/link";
import { siteConfig } from "@/config/site";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Platform", href: "/platform" },
      { label: "Research", href: "/research" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Team", href: "/team" },
      { label: "Leadership", href: "/team#founders-title" },
      { label: "The Team", href: "/team#team-title" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: siteConfig.email,
        href: `mailto:${siteConfig.email}`,
        external: true,
      },
      {
        label: siteConfig.phone,
        href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
        external: true,
      },
      { label: "WhatsApp", href: siteConfig.whatsappUrl, external: true },
      { label: "LinkedIn", href: siteConfig.socialLinks.linkedin, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-of-service" },
      { label: "Careers", href: "/team" },
    ],
  },
];

function SocialLinks({ iconClass }) {
  const linkClass =
    "inline-flex items-center justify-center text-muted transition-colors hover:text-ink";

  return (
    <>
      <a
        href={siteConfig.socialLinks.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X"
        className={linkClass}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      <a
        href={siteConfig.socialLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={linkClass}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </a>

      <a
        href={siteConfig.socialLinks.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className={linkClass}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      </a>

      <a
        href={siteConfig.socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={linkClass}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>

      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={linkClass}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </>
  );
}

export default function SiteFooter() {
  const office = siteConfig.officeLocations[0];

  return (
    <footer className="font-logo overflow-hidden border-t border-line bg-paper">
      <div className="site-container pt-14 pb-8 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left brand, socials, copyright & address */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="apnalabs.ai, home"
              className="inline-flex items-center"
            >
              <span className="logo-wordmark">apnalabs.ai</span>
            </Link>

            <div className="mt-4 flex items-center gap-3.5">
              <SocialLinks iconClass="h-4 w-4" />
            </div>

            <div className="mt-7 space-y-1 text-[11px] leading-relaxed text-muted">
              <p>© 2026 Apna Labs Pvt Ltd.</p>
              <p>All rights reserved.</p>
            </div>

            {office && (
              <a
                href={office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block max-w-[260px] text-[11px] leading-relaxed text-muted transition-colors hover:text-ink"
              >
                {office.address}
              </a>
            )}
          </div>

          {/* Right link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-logo text-[10px] font-medium uppercase tracking-[0.14em] text-muted/75">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="text-[13px] text-ink/80 transition-colors hover:text-ink"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-[13px] text-ink/80 transition-colors hover:text-ink"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Monumental Sarvam-style full-width wordmark in Josefin Sans */}
      <div
        aria-hidden="true"
        className="site-container overflow-hidden pt-2 pb-14 select-none lg:pt-4 lg:pb-0"
      >
        <p className="footer-wordmark-display w-full translate-y-[0.06em] whitespace-nowrap text-center lowercase">
          <span>apna</span>
          <span className="text-ink">labs</span>
          <span>.ai</span>
        </p>
      </div>
    </footer>
  );
}
