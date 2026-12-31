"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { withBasePath } from "@/lib/base-path";
import { getORPIndex } from "@/lib/platform";

/** One word per RSVP frame — full loop, then pause */
const DEMO_WORDS = [
  "Your",
  "reading",
  "list",
  "is",
  "waiting.",
  "Tear",
  "through",
  "PDFs,",
  "books,",
  "and",
  "articles",
  "without",
  "skimming",
  "or",
  "losing",
  "the",
  "plot.",
  "Every",
  "word",
  "lands",
  "in",
  "focus.",
  "Train",
  "to",
  "500",
  "WPM.",
  "Retain",
  "what",
  "matters.",
  "This",
  "is",
  "ReadFast.",
];

const WORD_INTERVAL = 450;
const PAUSE_DURATION = 2400;
const FLASH_MS = 40;

export default function PhoneMockup() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const i = indexRef.current;
      const next = (i + 1) % DEMO_WORDS.length;
      const delayBeforeAdvance = next === 0 ? PAUSE_DURATION : WORD_INTERVAL;

      timeoutId = setTimeout(() => {
        if (cancelled) return;
        setVisible(false);
        timeoutId = setTimeout(() => {
          if (cancelled) return;
          indexRef.current = next;
          setWordIndex(next);
          setVisible(true);
          tick();
        }, FLASH_MS);
      }, delayBeforeAdvance);
    };

    tick();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  const word = DEMO_WORDS[wordIndex];
  const orpIdx = getORPIndex(word);

  return (
    <div className="relative">
      <div className="absolute -inset-20 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="relative w-[260px] h-[520px] md:w-[280px] md:h-[560px] rounded-[3rem] border-2 border-[#2a2d36] bg-[#000] shadow-2xl shadow-accent/5 overflow-hidden">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[90px] h-[26px] bg-black rounded-full z-10" />
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-[#333] rounded-full z-10" />
        <div className="absolute inset-[4px] rounded-[2.7rem] bg-bg flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute top-10 flex flex-col items-center gap-2">
            <Image
              src={withBasePath("/readfast-logo.webp")}
              alt=""
              width={28}
              height={28}
              className="rounded-[22%] opacity-90"
            />
            <p className="text-[10px] text-muted tracking-widest uppercase font-mono">
              RSVP Mode
            </p>
            <p className="text-amber font-mono text-xs mt-1">500 WPM</p>
          </div>
          <div className="flex items-center justify-center min-h-[4.5rem] px-2">
            <span
              className={`font-display font-bold transition-opacity duration-[40ms] ${word.length > 9 ? "text-2xl" : "text-3xl"} ${visible ? "opacity-100" : "opacity-0"}`}
            >
              {word.split("").map((char, i) => (
                <span
                  key={i}
                  className={i === orpIdx ? "text-accent" : "text-foreground"}
                >
                  {char}
                </span>
              ))}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-12 flex gap-6 text-muted"
          >
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h12v12H6z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 4l10 8-10 8V4zm9 0v16l10-8-10-8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
