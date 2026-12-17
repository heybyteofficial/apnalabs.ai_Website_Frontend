import { CONTACT_HERO_META } from "./contactData";
import "./contact-hero.css";

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ContactIntro({ mobile = false }) {
  return (
    <div
      className={`absolute inset-0 z-[5] flex flex-col items-center justify-center text-center ${
        mobile ? "px-8" : "px-16"
      }`}
    >
      <div className={`flex items-center ${mobile ? "mb-4 gap-3" : "mb-5 gap-4"}`}>
        <span className={`${mobile ? "w-5" : "w-8"} h-px bg-terracotta`} />
        <p className={`contact-hero-eyebrow ${mobile ? "text-[9px]" : ""}`}>
          Apna Labs · Start a conversation
        </p>
        <span className={`${mobile ? "w-5" : "w-8"} h-px bg-terracotta`} />
      </div>
      <h1 className={mobile ? "contact-hero-mobile-title" : "contact-hero-title"}>
        Contact
      </h1>
      <p
        className={`text-muted ${
          mobile
            ? "mt-5 max-w-xs text-xs leading-6 sm:text-sm"
            : "mt-6 max-w-xl text-sm leading-7 sm:text-base"
        }`}
      >
        Tell us what you&apos;re building. We&apos;ll bring the right people and
        ideas to help move it forward.
      </p>
      <a
        href="#contact-section"
        className={`inline-flex min-h-11 items-center border-b border-terracotta px-1 text-ink transition-colors hover:text-terracotta uppercase ${
          mobile
            ? "mt-6 gap-2 text-[10px] tracking-[0.15em]"
            : "mt-8 gap-3 text-xs tracking-[0.16em]"
        }`}
      >
        Start a conversation
        <ArrowRightIcon />
      </a>
    </div>
  );
}

export default function ContactHero() {
  return (
    <section className="contact-hero-surface relative z-10 h-[calc(100dvh-4rem)] min-h-[360px] overflow-hidden max-[239px]:hidden">
      <div className="relative hidden h-full md:block">
        <div className="absolute bottom-6 left-6 z-10 border-l border-line pl-3 lg:bottom-10 lg:left-10">
          <p className="contact-hero-side-copy">
            {CONTACT_HERO_META[0][0]} {CONTACT_HERO_META[0][1]}{" "}
            {CONTACT_HERO_META[0][2]}
          </p>
        </div>

        <div className="absolute top-1/2 right-6 z-10 -translate-y-1/2 lg:right-10">
          <p className="contact-hero-side-copy contact-hero-side-copy-vertical">
            {CONTACT_HERO_META[1][0]} · {CONTACT_HERO_META[1][1]} ·{" "}
            {CONTACT_HERO_META[1][2]}
          </p>
        </div>

        <ContactIntro />
      </div>

      <div className="relative block h-full md:hidden">
        <div className="absolute top-8 left-5 z-10 border-l border-line pl-3">
          <p className="contact-hero-side-copy">
            {CONTACT_HERO_META[0][0]}
            <br />
            {CONTACT_HERO_META[0][1]} {CONTACT_HERO_META[0][2]}
          </p>
        </div>

        <ContactIntro mobile />

        <div className="contact-hero-mobile-scroll absolute bottom-16 left-1/2 z-10 -translate-x-1/2">
          <p className="contact-hero-side-copy inline-flex items-center gap-2">
            {CONTACT_HERO_META[1][0]} {CONTACT_HERO_META[1][1]}{" "}
            {CONTACT_HERO_META[1][2]}
            <svg
              aria-hidden="true"
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}
