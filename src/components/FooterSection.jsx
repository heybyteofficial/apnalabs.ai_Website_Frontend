import Link from "next/link";
import { footerLegal, footerMeta, footerPages, footerServices, footerSocials } from "@/config/footer";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M7 7l10 10M17 9v8H9" />
    </svg>
  );
}

const quietLink =
  "font-sans text-base leading-relaxed text-muted transition-colors hover:text-ink max-[239px]:break-all max-[239px]:text-[8px]";

function PageNames({ className }) {
  return (
    <ul className={className}>
      {footerPages.map((page) => (
        <li key={page.href}>
          <Link href={page.href} className={quietLink}>
            {page.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function FooterSection() {
  return (
    <footer className="bg-paper px-4 pt-16 pb-28 max-[319px]:px-3 sm:px-10 sm:pt-24 sm:pb-32 md:px-12 md:pt-32 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,34rem)] lg:gap-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {footerServices.map((service) => (
              <div
                key={service.title}
                className="flex min-h-36 items-center justify-between gap-6 border border-terracotta bg-paper px-6 py-6 text-ink max-[319px]:gap-2 max-[319px]:px-3 max-[239px]:gap-1 max-[239px]:px-1 sm:min-h-44"
              >
                <h3 className="min-w-0 break-words text-3xl leading-none max-[319px]:text-xl max-[239px]:text-[8px] sm:text-4xl">
                  {service.title}
                </h3>
                <span className="shrink-0 self-end max-[239px]:hidden">
                  <Arrow />
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 max-[239px]:grid-cols-1 max-[239px]:gap-y-4">
            <div>
              <p className="font-sans text-xs tracking-wider text-muted uppercase max-[239px]:text-[8px]">
                Socials
              </p>
              <ul className="mt-4 flex flex-col gap-4">
                {footerSocials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={quietLink}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-sans text-xs tracking-wider text-muted uppercase max-[239px]:text-[8px]">
                Quick links
              </p>
              <PageNames className="mt-4 flex flex-col gap-4" />
            </div>
            <div className="col-span-2 max-[239px]:col-span-1">
              <p className="font-sans text-sm leading-relaxed text-muted max-[239px]:break-all max-[239px]:text-[8px]">
                {footerMeta.copyright}
              </p>
              <ul className="mt-4 flex flex-col gap-4">
                {footerLegal.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={quietLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
