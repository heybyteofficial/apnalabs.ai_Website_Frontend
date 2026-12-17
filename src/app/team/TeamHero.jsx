import { TEAM_HERO_META } from "./teamData";
import "./team-hero.css";

export default function TeamHero() {
  return (
    <section className="team-hero-surface relative z-10 h-[calc(100dvh-4rem)] min-h-[360px] overflow-hidden max-[239px]:hidden">
      {/* Desktop & Tablet (>= 768px / md) */}
      <div className="relative hidden h-full md:block">
        <div className="absolute bottom-6 left-6 z-10 flex items-end gap-3 border-l border-line pl-3 lg:bottom-10 lg:left-10">
          <p className="team-hero-side-copy">
            {TEAM_HERO_META[0][0]} {TEAM_HERO_META[0][1]} {TEAM_HERO_META[0][2]}
          </p>
        </div>

        <div className="absolute top-1/2 right-6 z-10 -translate-y-1/2 lg:right-10">
          <p className="team-hero-side-copy team-hero-side-copy-vertical">
            {TEAM_HERO_META[1][0]} · {TEAM_HERO_META[1][1]} · {TEAM_HERO_META[1][2]}
          </p>
        </div>

        <div className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-16 text-center">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-8 bg-terracotta" />
            <p className="team-eyebrow">Apna Labs · Our people</p>
            <span className="h-px w-8 bg-terracotta" />
          </div>
          <h1 className="team-hero-desktop-title select-none font-medium text-ink">
            Team
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
            A close-knit team across engineering, research, and operations,
            bringing thoughtful ideas into useful technology.
          </p>
          <a
            href="#founders-title"
            className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-terracotta px-1 text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:text-terracotta"
          >
            Meet our people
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
          </a>
        </div>
      </div>

      {/* Mobile (< 768px / below md) */}
      <div className="relative block h-full md:hidden">
        <div className="absolute top-8 left-5 z-10 border-l border-line pl-3">
          <p className="team-hero-side-copy">
            {TEAM_HERO_META[0][0]}
            <br />
            {TEAM_HERO_META[0][1]} {TEAM_HERO_META[0][2]}
          </p>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-5 bg-terracotta" />
            <p className="team-eyebrow text-[9px]">Apna Labs · Our people</p>
            <span className="h-px w-5 bg-terracotta" />
          </div>
          <h1 className="team-hero-mobile-title text-ink">Team</h1>
          <p className="mt-5 max-w-xs text-xs leading-6 text-muted sm:text-sm">
            A close-knit team across engineering, research, and operations,
            bringing thoughtful ideas into useful technology.
          </p>
          <a
            href="#founders-title"
            className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-terracotta px-1 text-[10px] uppercase tracking-[0.15em] text-ink transition-colors hover:text-terracotta"
          >
            Meet our people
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
          </a>
        </div>

        <div className="team-hero-mobile-scroll absolute bottom-16 left-1/2 z-10 -translate-x-1/2">
          <p className="team-hero-side-copy inline-flex items-center gap-2">
            {TEAM_HERO_META[1][0]} {TEAM_HERO_META[1][1]}{" "}
            {TEAM_HERO_META[1][2]}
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
