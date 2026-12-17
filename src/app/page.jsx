import FaqSection from "@/components/FaqSection";
import FooterSection from "@/components/FooterSection";
import OfferSection from "@/components/OfferSection";
import PlaygroundSection from "@/components/PlaygroundSection";
import StatementSections, { WeSection } from "@/components/StatementSections";

const lines = [
  ["AI products", "Agents and", "speech"],
  ["Automations", "for the repeat", "work you run"],
  ["Apps, cloud,", "DevOps &", "consulting"],
];

const letters = [
  { char: "a", accent: true },
  { char: "p", accent: true },
  { char: "n", accent: true },
  { char: "a", accent: true },
  { char: "l", accent: false },
  { char: "a", accent: false },
  { char: "b", accent: false },
  { char: "s", accent: false },
];

const wideType =
  "font-sans text-[9px] uppercase leading-[1.6] tracking-wider text-black/40 sm:text-[11px]";

function Lines({ parts, className, style }) {
  return (
    <p className={className} style={style}>
      {parts.map((part, index) => (
        <span key={part}>
          {index > 0 ? <br /> : null}
          {part}
        </span>
      ))}
    </p>
  );
}

function Wordmark({ className, style }) {
  return (
    <h1 className={className} style={style}>
      {letters.map((letter, index) => (
        <span
          key={`${letter.char}-${index}`}
          className={`inline-block ${letter.accent ? "text-terracotta" : "text-black/85"}`}
        >
          {letter.char}
        </span>
      ))}
    </h1>
  );
}

export default function Page() {
  return (
    <>
    <section className="relative z-10 h-[calc(100svh-4rem-1px)] overflow-hidden bg-paper xl:h-[100dvh] xl:-mt-[calc(4rem+1px)]">
      <div className="hidden h-full flex-col items-center justify-center xl:flex">
        <div className="relative z-10 flex w-full justify-center">
          <Wordmark
            className="hero-wordmark w-fit whitespace-nowrap select-none"
            style={{
              fontSize: "min(373px, calc((100vw - 64px) / 4.06))",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              paddingBottom: "0.08em",
            }}
          />
        </div>
        <div className="relative z-10 mt-8 flex justify-center px-6 sm:px-10 md:px-12">
          <div className="flex">
            {lines.map((parts) => (
              <div
                key={parts[0]}
                className="border-l border-black/10 pr-6 pl-4 sm:pr-8 sm:pl-5 md:pr-12"
              >
                <Lines parts={parts} className={wideType} />
              </div>
            ))}
            <div className="border-l border-black/10 pl-4 sm:pl-5">
              <Lines parts={["© 2026", "Apna Labs"]} className={wideType} />
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative h-full bg-paper xl:hidden"
        style={{ "--mark": "min(calc((100svh - 4rem - 110px) / 4.55), 40vw)" }}
      >
        <h1 className="sr-only">apnalabs.ai</h1>

        <div
          aria-hidden="true"
          className="hero-wordmark absolute bottom-[86px] left-0.5 rotate-180 whitespace-nowrap select-none [writing-mode:vertical-rl]"
          style={{ fontSize: "var(--mark)", lineHeight: 0.9, letterSpacing: "-0.02em" }}
        >
          {letters.map((letter, index) => (
            <span
              key={`${letter.char}-${index}`}
              className={letter.accent ? "text-terracotta" : "text-black/85"}
            >
              {letter.char}
            </span>
          ))}
          <span className="text-terracotta" style={{ fontSize: "0.4em" }}>
            .ai
          </span>
        </div>

        <div
          className="absolute right-5 bottom-[84px] max-[239px]:hidden"
          style={{ left: "calc(var(--mark) * 0.9 + 18px)" }}
        >
          {lines.map((parts, index) => (
            <div
              key={parts[0]}
              className={`border-t border-line py-3.5 ${index === lines.length - 1 ? "border-b" : ""}`}
            >
              <p className="font-serif text-[clamp(20px,6.6vw,26px)] leading-[1.1] text-ink">
                {parts[0]}
              </p>
              <p className="mt-1 font-sans text-sm leading-snug text-muted first-letter:uppercase">
                {parts.slice(1).join(" ")}
              </p>
            </div>
          ))}
          <p className="mt-4 font-sans text-xs text-muted">© 2026 Apna Labs</p>
        </div>
      </div>
    </section>
    <PlaygroundSection />
    <StatementSections />
    <OfferSection />
    <WeSection />
    <FaqSection />
    <FooterSection />
    </>
  );
}
