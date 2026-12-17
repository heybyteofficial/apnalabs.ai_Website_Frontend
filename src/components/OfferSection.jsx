"use client";

import { useState } from "react";
import { offerGroups } from "@/config/offer";

export default function OfferSection() {
  const [active, setActive] = useState(null);

  return (
    <section
      aria-label="What we build and services"
      className="bg-paper px-4 pt-16 max-[239px]:hidden sm:px-10 sm:pt-24 md:px-12 md:pt-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
        {offerGroups.map((group) => (
          <div key={group.id} className="min-w-0">
            <h2 className="mb-6 text-3xl leading-none text-black/85 sm:text-4xl md:mb-8 lg:text-5xl">
              {group.title}
            </h2>

            <ul className="border-b border-black/10" onMouseLeave={() => setActive(null)}>
              {group.items.map((item) => {
                const key = `${group.id}-${item.name}`;
                const on = active === key;
                return (
                  <li
                    key={key}
                    className="relative cursor-default overflow-hidden border-t border-black/10"
                    onMouseEnter={() => setActive(key)}
                    onClick={() => setActive(on ? null : key)}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 bg-terracotta transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? "translate-y-0" : "translate-y-full"}`}
                    />
                    <div className="relative px-3 py-5 sm:px-5 sm:py-7">
                      <h3
                        className="text-2xl leading-tight font-medium tracking-[-0.025em] text-ink sm:text-3xl xl:text-4xl"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`mt-2 max-w-sm font-sans text-[15px] leading-relaxed transition-colors duration-500 ${on ? "text-ink" : "text-muted"}`}
                      >
                        {item.line}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
