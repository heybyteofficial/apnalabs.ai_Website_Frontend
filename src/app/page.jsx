const lines = [
  ["Private AI", "on your own", "infrastructure"],
  ["Your data", "never leaves", "your perimeter"],
  ["AI-native", "product studio &", "engineering lab"],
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

const narrowType = "font-sans uppercase tracking-wider text-black/40";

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
    <section className="relative z-10 h-[calc(100dvh-4rem-1px)] overflow-hidden bg-paper xl:h-[100dvh] xl:-mt-[calc(4rem+1px)]">
      <div className="hidden h-full flex-col justify-end xl:flex">
        <div className="relative z-10 mb-14 flex justify-end px-6 sm:px-10 md:px-12">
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
        <div className="relative z-10 mb-[2vh] w-full">
          <Wordmark
            className="hero-wordmark whitespace-nowrap select-none"
            style={{
              fontSize: "min(373px, calc((100vw - 64px) / 4.06))",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              paddingBottom: "0.08em",
            }}
          />
        </div>
      </div>

      <div className="relative h-full bg-paper xl:hidden">
        <div className="relative h-full overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="relative z-10 flex flex-col px-5"
              style={{
                gap: "clamp(12px, 3vh, 20px)",
                paddingTop: "clamp(40px, 7vh, 64px)",
              }}
            >
              {lines.map((parts) => (
                <div key={parts[0]} className="border-l-2 border-black/15 pl-3">
                  <Lines
                    parts={parts}
                    className={narrowType}
                    style={{
                      fontSize: "clamp(8px, 2.5vw, 10px)",
                      lineHeight: 1.7,
                    }}
                  />
                </div>
              ))}
              <div className="border-l-2 border-black/15 pl-3">
                <Lines
                  parts={["Copyright ©2026", "Apna Labs"]}
                  className={narrowType}
                  style={{
                    fontSize: "clamp(8px, 2.5vw, 10px)",
                    lineHeight: 1.7,
                  }}
                />
              </div>
            </div>
            <div
              className="pointer-events-none absolute right-0 bottom-0 flex items-end justify-end select-none"
              style={{
                top: "clamp(34px, 6vh, 56px)",
                width: "55%",
                paddingRight: "4vw",
                paddingBottom: "calc(clamp(11.5vh, 14.5vh, 18.5vh) - 4rem - 1px)",
              }}
            >
              <Wordmark
                className="hero-wordmark whitespace-nowrap"
                style={{
                  fontSize: "clamp(100px, 34vw, 190px)",
                  lineHeight: 0.92,
                  letterSpacing: "-0.02em",
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  transform: "rotate(180deg)",
                  paddingTop: "5vh",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
