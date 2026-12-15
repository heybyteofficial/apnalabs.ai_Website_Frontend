"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

const nav = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/platform", label: "Platform" },
  { href: "/research", label: "Research" },
  { href: "/team", label: "Team" },
];

const mobileNav = [
  ...nav,
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact" },
];

const linkClass =
  "inline-flex min-h-[32px] items-center border-b border-transparent pb-0.5 text-sm uppercase tracking-wider text-black/60 transition-colors duration-300 hover:text-black";

function Wordmark({ className = "logo-wordmark" }) {
  return <span className={className}>apnalabs.ai</span>;
}

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-black/70"
      aria-hidden="true"
    >
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-black"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 text-ink/70"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const isContactOrTeamPage =
    pathname === "/contact-us" || pathname === "/team";
  const closeRef = useRef(null);
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-transparent backdrop-blur transition-[border-color] duration-200 ${
          pathname === "/team"
            ? "team-header-surface"
            : pathname === "/contact-us"
              ? "contact-header-surface"
              : "bg-paper/95 supports-[backdrop-filter]:bg-paper/85"
        }`}
      >
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div className="site-container flex h-16 items-center justify-between gap-6">
          <Link
            className="inline-flex min-h-[44px] items-center"
            href="/"
            aria-label="apnalabs.ai, home"
          >
            <Wordmark />
          </Link>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link className={linkClass} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link className="btn hidden sm:inline-flex !px-8" href="/contact-us">
              Contact
            </Link>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`${open ? "flex" : "hidden"} fixed inset-0 z-[100] flex-col bg-paper lg:hidden`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/" aria-label="apnalabs.ai, home">
            <Wordmark />
          </Link>
          <button
            ref={closeRef}
            type="button"
            className="border border-black/10 p-2.5"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
          <div className="flex flex-col gap-1">
            {mobileNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-black/10 py-3 text-4xl text-black/85 transition-colors duration-300 hover:text-black"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="border-t border-black/10 px-8 py-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-widest text-black/30">
              © {year} Apna Labs
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[10px] uppercase tracking-widest text-black/40 transition-colors hover:text-black"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`${open ? "hidden" : "flex"} pointer-events-none fixed right-0 bottom-0 left-0 z-50 items-center px-4 py-3 lg:hidden ${
          isContactOrTeamPage ? "justify-end" : "justify-between"
        }`}
      >
        {!isContactOrTeamPage && (
          <div className="pointer-events-auto flex items-center gap-0">
            <button
              type="button"
              className="border border-line bg-paper p-3"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        )}
        <div className="pointer-events-auto flex items-center gap-0">
          {isContactOrTeamPage ? (
            <button
              type="button"
              className="border border-line bg-paper p-3"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          ) : (
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line bg-paper p-3 transition-colors hover:border-ink"
              aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
            >
              <WhatsAppIcon />
            </a>
          )}
        </div>
      </div>
    </>
  );
}
