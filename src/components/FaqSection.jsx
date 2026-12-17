"use client";

import { useState } from "react";
import { faqIntro, faqs } from "@/config/faq";

export default function FaqSection() {
  const [open, setOpen] = useState(null);

  return (
    <section className="relative bg-paper px-4 pt-16 max-[239px]:px-1 sm:px-10 sm:pt-24 md:px-12 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 md:mb-20 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <h2 className="text-3xl leading-none font-normal text-black/85 max-[239px]:text-[8px] sm:text-4xl md:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex items-end md:col-span-5">
            <p className="max-w-md font-sans text-sm leading-relaxed text-black/45 max-[239px]:text-[8px] sm:text-base">
              {faqIntro}
            </p>
          </div>
        </div>

        <div className="border-t border-black/10">
          {faqs.map((item, index) => {
            const expanded = open === index;
            const number = String(index + 1).padStart(2, "0");
            return (
              <div key={item.question} className="group border-b border-black/10">
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : index)}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left max-[239px]:gap-1 max-[239px]:py-2 sm:gap-8 sm:py-7 md:py-8"
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${index}`}
                >
                  <div className="flex flex-1 items-start gap-4 max-[239px]:gap-1 sm:gap-8">
                    <span className="shrink-0 pt-1 font-sans text-[10px] tracking-widest text-black/30 uppercase max-[239px]:text-[8px] sm:pt-1.5 sm:text-xs">
                      {number}
                    </span>
                    <span className="flex-1 font-sans text-base font-normal text-black/85 transition-colors group-hover:text-black max-[239px]:text-[8px] sm:text-xl md:text-2xl">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 pt-1 font-sans text-2xl leading-none font-light text-black/40 transition-transform duration-300 max-[239px]:text-[10px] sm:text-3xl ${expanded ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className={`grid overflow-hidden transition-all duration-500 ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="faq-answer-copy max-w-3xl pr-8 pb-6 pl-[calc(1rem+24px)] font-sans text-sm leading-relaxed text-black/50 max-[239px]:text-[8px] sm:pr-12 sm:pb-8 sm:pl-[calc(2rem+32px)] sm:text-base md:pb-10 md:text-lg">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
