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

export default function SiteHeader() {
  const pathname = usePathname();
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
      <header className="sticky top-0 z-50 border-b border-transparent bg-white/95 backdrop-blur transition-[border-color] duration-200 supports-[backdrop-filter]:bg-white/85">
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
        className={`${open ? "flex" : "hidden"} fixed inset-0 z-[100] flex-col bg-white lg:hidden`}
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
        className={`${open ? "hidden" : "flex"} pointer-events-none fixed right-0 bottom-0 left-0 z-50 items-center justify-between px-4 py-3 lg:hidden`}
      >
        <div className="pointer-events-auto flex items-center gap-0">
          <button
            type="button"
            className="border border-black/10 bg-white p-3"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </>
  );
}
