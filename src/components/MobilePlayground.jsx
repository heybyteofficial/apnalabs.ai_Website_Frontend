"use client";

import { useEffect, useRef, useState } from "react";
import { whatsappDemo } from "@/config/playground";

const waveHeights = Array.from({ length: 32 }, (_, index) => {
  const wave = Math.abs(Math.sin(index * 0.55)) * 0.65 + Math.abs(Math.sin(index * 1.7)) * 0.35;
  return Math.round(6 + wave * 20);
});

function useInView(threshold) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== "function") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, seen || typeof IntersectionObserver !== "function"];
}

export default function MobilePlayground({ reduced }) {
  return (
    <div className="flex w-full flex-col gap-8 max-[239px]:hidden md:hidden">
      <WhatsAppChat reduced={reduced} />
    </div>
  );
}

function WhatsAppChat({ reduced }) {
  const [noteRef, seen] = useInView(0.6);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const { voice, reply, sent, close } = whatsappDemo;

  useEffect(() => {
    if (!seen || reduced || started.current) return;
    started.current = true;
    setPlaying(true);
  }, [seen, reduced]);

  return (
    <article
      aria-label="Sample WhatsApp conversation"
      className="overflow-hidden rounded-[28px] border border-wa-line bg-wa-in"
    >
      <div className="flex items-center gap-3 border-b border-wa-line bg-wa-in px-3 py-3">
        <Chevron />
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-wa-chip font-sans text-[11px] font-medium text-wa-text">
          AL
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-sans text-sm font-medium text-wa-text">{whatsappDemo.name}</span>
          <span className="block truncate font-sans text-xs text-wa-meta">{whatsappDemo.account}</span>
        </span>
        <VideoIcon />
        <PhoneIcon />
      </div>

      <div className="wa-wallpaper flex flex-col gap-3 px-3 py-4">
        <p className="mx-auto rounded-full bg-wa-in px-3 py-1 font-sans text-[11px] text-wa-meta">Today</p>
        <p className="wa-notice mx-auto max-w-[92%] rounded-lg px-3 py-2 text-center font-sans text-xs leading-relaxed text-wa-text">
          {whatsappDemo.notice}
        </p>

        <div ref={noteRef} className="wa-out max-w-[92%] self-end rounded-xl px-3 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-wa-text"
              aria-label={playing ? "Pause waves" : "Play waves"}
              aria-pressed={playing}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <WaveBars playing={playing} />
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-[10px] text-paper">
              You
            </span>
          </div>
          <p className="mt-2 font-sans text-sm leading-snug text-wa-text italic">“{voice.quote}”</p>
          <p className="mt-1 flex items-center justify-end gap-1 font-sans text-[11px] text-wa-meta">
            {voice.duration}
            <span aria-hidden="true">·</span>
            {voice.time}
            <Checks />
          </p>
        </div>

        <Bubble time={reply.time}>{reply.text}</Bubble>

        {whatsappDemo.suggestions.map((label) => (
          <p
            key={label}
            className="rounded-lg bg-wa-in py-3 text-center font-sans text-sm text-wa-blue"
          >
            {label}
          </p>
        ))}

        <div className="wa-out max-w-[80%] self-end rounded-xl px-3 py-2">
          <p className="font-sans text-sm text-wa-text">{sent.text}</p>
          <p className="mt-1 flex items-center justify-end gap-1 font-sans text-[11px] text-wa-meta">
            {sent.time}
            <Checks />
          </p>
        </div>

        <Bubble time={close.time}>{close.text}</Bubble>
      </div>

      <div className="flex items-center gap-3 border-t border-wa-line bg-wa-in px-3 py-3" aria-hidden="true">
        <PlusIcon />
        <span className="flex-1 rounded-full border border-wa-line px-4 py-2 font-sans text-sm text-wa-meta">Message</span>
        <ClipIcon />
        <CameraIcon />
        <MicIcon />
      </div>
    </article>
  );
}

function Bubble({ time, children }) {
  return (
    <div className="max-w-[92%] self-start rounded-xl bg-wa-in px-3 py-2.5">
      <p className="font-sans text-sm leading-relaxed text-wa-text">{children}</p>
      <p className="mt-1 text-right font-sans text-[11px] text-wa-meta">{time}</p>
    </div>
  );
}

function WaveBars({ playing }) {
  return (
    <span className="flex h-8 min-w-0 flex-1 items-center justify-between" aria-hidden="true">
      {waveHeights.map((height, index) => (
        <span
          key={index}
          className={`wa-wave w-0.5 rounded-full bg-wa-text ${playing ? "is-live" : ""}`}
          style={{ height, animationDelay: `${index * 0.04}s` }}
        />
      ))}
    </span>
  );
}

function Checks() {
  return (
    <svg viewBox="0 0 16 10" className="h-2.5 w-3.5 text-wa-tick" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 5.5 3.2 8 8 2" />
      <path d="M6 5.5 8.2 8 14 2" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-blue" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 6 9 12l6 6" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-blue" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="7" width="12" height="10" rx="2" />
      <path d="m15 10 6-3v10l-6-3z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-blue" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M8 4h3l1 4-2 1a12 12 0 0 0 5 5l1-2 4 1v3c0 1-1 2-2 2A15 15 0 0 1 6 6c0-1 1-2 2-2z" />
    </svg>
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

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-blue" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function ClipIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-meta" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="m8 12 6.5-6.5a3 3 0 0 1 4 4L11 17a4 4 0 0 1-6-6l8-8" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-meta" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 8h3l2-2h6l2 2h3v10H4z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-wa-meta" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
    </svg>
  );
}
