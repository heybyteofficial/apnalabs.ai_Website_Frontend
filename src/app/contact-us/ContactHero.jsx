import { CONTACT_HERO_META } from "./contactData";
import "./contact-hero.css";

export default function ContactHero() {
  return (
    <section className="relative z-10 h-[calc(100dvh-4rem)] min-h-[360px] overflow-hidden bg-paper">
      {/* Desktop & Tablet (>= 768px / md) */}
      <div className="hidden h-full flex-col justify-end md:flex">
        <div className="site-container relative z-10 flex justify-end">
          <div className="flex">
            {CONTACT_HERO_META.map((col, idx) => (
              <div
                key={idx}
                className={`border-l border-line pl-4 sm:pl-5 ${
                  idx < CONTACT_HERO_META.length - 1 ? "pr-6 sm:pr-8 md:pr-12" : ""
                }`}
              >
                <p className="font-sans text-[9px] uppercase leading-[1.55] tracking-wider text-muted/80 sm:text-[10px]">
                  {col[0]}
                  <br />
                  {col[1]}
                  <br />
                  {col[2]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="site-container relative z-10"
          style={{ marginBottom: "5vh" }}
        >
          <h1 className="contact-hero-desktop-title select-none font-medium text-ink">
            Contact
          </h1>
        </div>
      </div>

      {/* Mobile (< 768px / below md) */}
      <div className="relative block h-full bg-paper md:hidden">
        <div className="relative h-full overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="relative z-10 flex flex-col px-5"
              style={{
                gap: "clamp(12px, 3vh, 20px)",
                paddingTop: "clamp(40px, 7vh, 64px)",
              }}
            >
              {CONTACT_HERO_META.map((col, idx) => (
                <div key={idx} className="border-l border-line pl-3">
                  <p
                    className="font-sans uppercase tracking-wider text-muted/80"
                    style={{
                      fontSize: "clamp(7px, 1.8vw, 9px)",
                      lineHeight: 1.55,
                    }}
                  >
                    {col[0]}
                    <br />
                    {col[1]}
                    <br />
                    {col[2]}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="pointer-events-none absolute bottom-0 flex select-none items-end justify-end"
              style={{
                top: "clamp(16px, 3vh, 32px)",
                right: 0,
                width: "55%",
                paddingRight: "4vw",
                paddingBottom: "clamp(24px, 7vh, 64px)",
              }}
            >
              <span
                aria-hidden="true"
                className="contact-hero-vertical-title text-ink"
              >
                Contact
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
