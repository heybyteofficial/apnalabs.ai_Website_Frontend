"use client";

import { useEffect, useRef, useState } from "react";
import MobilePlayground from "@/components/MobilePlayground";
import SpeakingAgent from "@/components/SpeakingAgent";
import {
  agentsDemo,
  playgroundSection,
  playgroundTabs,
  speechDemo,
} from "@/config/playground";

const panelClass =
  "w-full transition-opacity duration-300 ease-in-out md:min-h-[620px]";

export default function PlaygroundSection() {
  const [revealed, setRevealed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(playgroundTabs[0].id);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(motion.matches);
    apply();
    motion.addEventListener("change", apply);

    const node = document.getElementById("playground");
    const phone = window.matchMedia("(max-width: 767px)");
    const desktop = window.matchMedia("(min-width: 768px)");
    const applyWide = () => setWide(desktop.matches);
    applyWide();
    desktop.addEventListener("change", applyWide);
    if (!node || motion.matches || phone.matches || typeof IntersectionObserver !== "function") {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => {
        cancelAnimationFrame(frame);
        motion.removeEventListener("change", apply);
        desktop.removeEventListener("change", applyWide);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", apply);
      desktop.removeEventListener("change", applyWide);
    };
  }, []);

  return (
    <section
      id="playground"
      className={`playground-reveal relative z-20 w-full scroll-mt-20 overflow-x-clip pt-16 sm:pt-24 md:pt-32 ${revealed ? "is-revealed" : ""}`}
    >
      <div className="relative mx-auto flex w-[88%] flex-col items-center gap-8 md:w-10/12 md:gap-14">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="max-w-3xl text-[28px] leading-[1.2] tracking-[-0.02em] whitespace-pre-line text-ink max-[239px]:text-[10px] md:text-[36px]">
            {playgroundSection.heading}
          </h2>
          <p className="font-sans text-base leading-relaxed text-muted max-[239px]:text-[8px] md:text-lg">
            {playgroundSection.note}
          </p>
        </div>

        <MobilePlayground reduced={reduced} />
        <MobileAgentSlot reduced={reduced} />

        <div className="relative hidden w-full rounded-2xl border border-line bg-gradient-to-b from-white/80 to-paper p-1.5 outline outline-1 outline-black/10 md:block md:rounded-3xl">
          <div
            className="relative z-[2] mb-0.5 flex items-center overflow-hidden rounded-t-xl rounded-b-sm md:rounded-t-2xl"
            role="tablist"
            aria-label="Product demos"
          >
            {playgroundTabs.map((tab) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`playground-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`playground-panel-${tab.id}`}
                  onClick={() => setActive(tab.id)}
                  className={`flex flex-1 cursor-pointer items-center justify-center gap-2 border-x border-transparent px-6 py-3 font-sans text-base font-medium leading-[1.35] whitespace-nowrap transition-colors duration-150 ease-out ${selected ? "bg-white text-terracotta shadow-[inset_0_0_6px_rgba(0,0,0,0.06)]" : "bg-paper-deep text-muted"}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-t-sm rounded-b-xl bg-paper md:rounded-b-[20px]">
            {playgroundTabs.map((tab) => {
              const selected = tab.id === active;
              const live = selected && revealed && wide;
              return (
                <div
                  key={tab.id}
                  id={`playground-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`playground-tab-${tab.id}`}
                  aria-hidden={!selected}
                  inert={!selected}
                  className={`${panelClass} ${selected ? "relative z-10 opacity-100" : "pointer-events-none absolute inset-0 z-0 opacity-0"}`}
                >
                  {tab.id === "agents" ? <DesktopAgentsPanel live={live} reduced={reduced} /> : null}
                  {tab.id === "speech" ? <SpeechPanel live={live} reduced={reduced} /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function clock(total) {
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function MobileAgentSlot({ reduced }) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== "function") {
      setLive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setLive(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full rounded-[28px] border border-line bg-paper max-[239px]:hidden md:hidden">
      <AgentsPanel live={live} reduced={reduced} />
    </div>
  );
}

function DesktopAgentsPanel({ live, reduced }) {
  const lines = agentsDemo.lines;
  const [shown, setShown] = useState(reduced ? lines.length : 0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!live) return undefined;
    if (reduced) {
      setShown(lines.length);
      setPlaying(false);
      return undefined;
    }
    setShown(0);
    setPlaying(true);
    return undefined;
  }, [live, reduced, lines.length]);

  useEffect(() => {
    if (!live || !playing || reduced || shown >= lines.length) return undefined;
    const timer = setTimeout(() => setShown((count) => count + 1), 1400);
    return () => clearTimeout(timer);
  }, [live, playing, reduced, shown, lines.length]);

  const finished = shown >= lines.length;

  return (
    <div className="relative z-10 flex min-h-[460px] w-full flex-1 flex-col items-center justify-center p-6 md:min-h-[620px] md:p-10">
      <div className="flex w-full max-w-xl flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <p className="font-sans text-lg font-medium text-ink">{agentsDemo.title}</p>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            disabled={finished}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-terracotta px-4 font-sans text-sm font-medium text-white disabled:cursor-default disabled:opacity-50"
          >
            {playing && !finished ? <PauseIcon /> : <PlayIcon />}
            {playing && !finished ? "Pause" : finished ? "Played" : "Play"}
          </button>
        </div>
        <ol className="flex flex-col gap-3">
          {lines.slice(0, shown).map((line) => (
            <li key={line.text} className="rounded-xl border border-line bg-white px-4 py-3">
              <p className="font-sans text-xs tracking-wider text-terracotta uppercase">{line.speaker}</p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-ink md:text-base">{line.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function AgentsPanel({ live, reduced }) {
  const lines = agentsDemo.lines;
  const agentIndex = Math.max(
    lines.findIndex((line) => line.speaker === "Agent"),
    0,
  );
  const [lineIndex, setLineIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const secondsRef = useRef(0);

  useEffect(() => {
    if (!live || reduced || paused) return undefined;
    const timer = setInterval(() => {
      secondsRef.current += 1;
      const next = secondsRef.current;
      setSeconds(next);
      if (next % 4 === 0) {
        setLineIndex((index) => (index + 1) % lines.length);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [live, reduced, paused, lines.length]);

  const line = lines[reduced ? agentIndex : lineIndex] ?? lines[0];
  const holding = reduced || paused;
  const mode = holding || !live ? "paused" : line.speaker === "Agent" ? "speaking" : "listening";
  const status = mode === "speaking" ? "Speaking" : mode === "listening" ? "Listening" : "Paused";

  return (
    <div className="relative z-10 flex w-full flex-1 flex-col items-center p-6 md:min-h-[620px] md:justify-center md:p-10">
      <p className="font-sans text-[21px] font-medium text-ink">{agentsDemo.title}</p>
      <p className="mt-2 flex items-center gap-2 font-sans text-[14px] text-accent">
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: mode === "paused" ? "var(--agent-idle)" : "var(--accent)" }}
          aria-hidden="true"
        />
        {status}
      </p>
      <div className="mt-4 w-full max-w-[420px]">
        <SpeakingAgent mode={mode} />
      </div>
      <div aria-live="polite" className="mt-2 flex min-h-[74px] w-full max-w-[290px] flex-col items-center text-center">
        <p className="font-sans text-[12.5px] font-medium text-agent-voice">{line.speaker}</p>
        <p className="mt-1 font-sans text-[15px] leading-[1.45] text-ink">{line.text}</p>
      </div>
      <div className="mt-4 flex items-center gap-3.5">
        <button
          type="button"
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-paper-deep bg-white px-[22px] font-sans text-[15px] text-ink"
          aria-pressed={!holding}
          onClick={() => {
            if (reduced) return;
            setPaused((value) => !value);
          }}
        >
          {holding ? <PlayIcon /> : <PauseIcon />}
          {holding ? "Play" : "Pause"}
        </button>
        <p className="font-sans text-[15px] text-muted tabular-nums">{clock(seconds)}</p>
      </div>
    </div>
  );
}

function SpeechPanel({ live, reduced }) {
  const [text, setText] = useState(speechDemo.text);
  const [voice, setVoice] = useState(speechDemo.voices[0].id);
  const [playing, setPlaying] = useState(false);
  const [playback, setPlayback] = useState({ live, reduced });

  if (playback.live !== live || playback.reduced !== reduced) {
    setPlayback({ live, reduced });
    setPlaying(Boolean(live) && !reduced);
  }

  const selected = speechDemo.voices.find((item) => item.id === voice);

  return (
    <div className="flex flex-col bg-paper p-5 md:grid md:h-[620px] md:grid-cols-[minmax(0,1fr)_1px_400px] md:grid-rows-[auto_minmax(0,1fr)_auto] md:items-stretch md:gap-x-12 md:gap-y-5 md:overflow-hidden md:p-12">
      <div className="order-1 flex shrink-0 flex-wrap items-center justify-between gap-3 py-1 md:col-start-1 md:row-start-1 md:py-0">
        <p className="font-sans text-lg font-medium text-ink md:text-[22px]">Speech</p>
        <p className="font-sans text-sm text-muted">{selected?.name}</p>
      </div>

      <div className="order-3 flex min-h-0 flex-1 flex-col md:col-start-1 md:row-start-2">
        <label htmlFor="speech-sample" className="sr-only">
          Sample sentence
        </label>
        <textarea
          id="speech-sample"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="min-h-40 w-full flex-1 resize-none bg-transparent font-sans text-lg leading-relaxed text-ink outline-none md:text-xl"
        />
      </div>

      <div className="order-4 -mx-5 my-3 shrink-0 border-t border-line md:hidden" />

      <div className="order-5 flex w-full shrink-0 flex-col gap-3 md:col-start-3 md:row-start-1 md:row-end-4 md:min-h-0 md:w-[400px] md:gap-4">
        <p className="font-sans text-lg font-medium text-ink">Voices</p>
        <div className="flex flex-col gap-2">
          {speechDemo.voices.map((item) => {
            const chosen = item.id === voice;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setVoice(item.id)}
                aria-pressed={chosen}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left ${chosen ? "border-terracotta bg-white" : "border-transparent hover:bg-paper-deep"}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper-deep font-sans text-sm font-medium text-ink md:h-14 md:w-14">
                  {item.name.slice(0, 1)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-base font-medium text-ink">{item.name}</span>
                  <span className="block truncate font-sans text-[13px] text-muted">{item.detail}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="order-6 mt-4 flex shrink-0 flex-row items-center justify-between gap-4 md:col-start-1 md:row-start-3 md:mt-0">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-sans text-sm text-muted">Sample preview</p>
          <Bars playing={playing} />
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 bg-terracotta px-4 font-sans text-sm font-medium text-white"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <div className="hidden w-px shrink-0 bg-line md:col-start-2 md:row-start-1 md:row-end-4 md:block" />
    </div>
  );
}

function Bars({ playing }) {
  return (
    <span className="flex h-5 items-center gap-1" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span
          key={index}
          className={`playground-bar inline-block h-4 w-0.5 bg-terracotta ${playing ? "" : "is-paused"}`}
          style={{ animationDelay: `${index * 0.08}s` }}
        />
      ))}
    </span>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}
