"use client";

import { useEffect } from "react";
import { statements } from "@/config/statements";

const inkDim = "rgba(26, 25, 22, 0.14)";
const inkFull = "rgba(26, 25, 22, 0.85)";

function clamp(value) {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function WeCopy({ item }) {
  return (
    <section className="relative flex flex-col bg-paper py-20 sm:mt-24 sm:min-h-screen sm:py-0 md:mt-32">
      <div className="flex flex-1 flex-col items-center justify-center px-10 max-[239px]:px-1 sm:px-16 md:px-24">
        <div className="we-copy w-full max-w-3xl text-left">
          <h2
            className="text-[clamp(1.25rem,5.6vw,1.875rem)] leading-tight max-[239px]:text-[8px] sm:text-3xl md:text-4xl lg:text-5xl"
            style={{ color: inkFull }}
          >
            {item.heading}
          </h2>
          <ol className="mt-8 sm:mt-10">
            {item.list.map((line) => (
              <li
                key={line}
                className="border-t border-black/10 py-6 font-sans text-lg leading-snug font-normal max-[239px]:py-1 max-[239px]:text-[8px] sm:py-7 sm:text-2xl md:text-3xl"
                style={{ color: inkFull }}
              >
                {line}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function WeSection() {
  const item = statements.find((entry) => entry.list);
  if (!item) return null;
  return <WeCopy item={item} />;
}

export default function StatementSections() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phoneQuery = window.matchMedia("(max-width: 639px)");
    const paint = () => {
      const height = window.innerHeight;
      const phone = phoneQuery.matches;
      for (const statement of document.querySelectorAll(".statement")) {
        const words = statement.querySelectorAll(".statement-word");
        const count = words.length;
        const section = statement.closest("section");
        if (!count || !section) continue;
        if (reduce || !phone) {
          section.style.opacity = "";
          section.style.transform = "";
        }
        if (reduce) {
          words.forEach((word) => {
            word.style.color = inkFull;
          });
          continue;
        }
        const rect = section.getBoundingClientRect();
        const mid = (rect.top + rect.bottom) / 2 / height;
        const progress = clamp((0.8 - mid) / 0.3);
        const span = Math.min(1, 2 / count);
        const step = count > 1 ? (1 - span) / (count - 1) : 0;
        words.forEach((word, index) => {
          const amount = clamp((progress - index * step) / span);
          word.style.color = `rgba(26, 25, 22, ${(0.14 + 0.71 * amount).toFixed(3)})`;
        });
        if (!phone) continue;
        const rising = clamp((mid - 0.5) / 0.3);
        const leaving = clamp((0.5 - mid) / 0.17);
        const opacity = mid >= 0.5 ? 1 - rising * 0.65 : 1 - leaving * 0.8;
        const shift = mid >= 0.5 ? rising * 20 : leaving * -12;
        section.style.opacity = opacity.toFixed(3);
        section.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
    };

    paint();
    if (reduce) return undefined;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const headlines = statements.filter((item) => !item.list);

  return (
    <div className="typeform-sections relative sm:pt-24 md:pt-32">
      {headlines.map((item) => (
        <section
          key={item.heading}
          className="relative flex min-h-[55svh] flex-col bg-paper sm:min-h-screen"
        >
          <div className="flex flex-1 flex-col items-center justify-center px-6 max-[239px]:px-1 sm:px-16 md:px-24">
            <h2
              className="statement max-w-2xl text-center text-[clamp(1.5rem,7vw,2rem)] leading-tight font-light max-[239px]:text-[8px] sm:text-3xl md:text-4xl lg:text-5xl"
              style={{ textWrap: "balance" }}
            >
              <span>
                {item.heading.split(" ").map((word, index, words) => (
                  <span
                    key={`${word}-${index}`}
                    className="statement-word"
                    style={{ color: inkDim }}
                  >
                    {word}
                    {index < words.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            </h2>
          </div>
        </section>
      ))}
    </div>
  );
}
