"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { TradingBackground } from "@/components/trading-background";

const NAME = "Suhas Bharthepude";
const ROLE = "cs + business @ northeastern // ml systems and full-stack";

// The three terminal lines, typed strictly in order, top to bottom. `prefix`
// is shown statically (the faint prompt); `typed` is printed character by
// character. Per-char speeds: command ~80ms, name ~100ms (output cadence),
// role ~60ms (faster since it is longer).
const LINES = [
  { prefix: "visitor@suhas:~$ ", typed: "whoami", perChar: 80 },
  { prefix: "", typed: NAME, perChar: 100 },
  { prefix: "", typed: ROLE, perChar: 60 },
];

const START_DELAY_MS = 150; // before the first character
const BETWEEN_MS = 250; // pause between lines

// When the last line finishes typing, the status line fades in.
const TYPING_MS =
  START_DELAY_MS +
  LINES.reduce(
    (acc, l, i) => acc + l.typed.length * l.perChar + (i > 0 ? BETWEEN_MS : 0),
    0,
  );
const STATUS_DELAY = TYPING_MS / 1000 + 0.15;

// Play the typing animation only once per browser session. All storage access
// is guarded so it is safe during SSR and if storage is blocked/unavailable;
// on failure we simply fall back to playing the animation.
const STORAGE_KEY = "hero-typed";

function hasTypedThisSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markTypedThisSession() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // storage unavailable/blocked — ignore; the animation may replay
  }
}

export function Hero() {
  const reduce = useReducedMotion();

  // Number of typed characters revealed per line, and which line the single
  // cursor currently sits on. Initialized to the final state under reduced
  // motion so there is no typing.
  const [counts, setCounts] = useState<number[]>(() =>
    reduce ? LINES.map((l) => l.typed.length) : LINES.map(() => 0),
  );
  const [activeLine, setActiveLine] = useState<number>(() =>
    reduce ? LINES.length : 0,
  );

  // Whether this mount skips the animation (reduced motion, or already played
  // this session). Drives the status line's instant-vs-fade behavior too.
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const full = LINES.map((l) => l.typed.length);

    // Skip typing when reduced motion is preferred or it already played this
    // session: render all lines complete, cursor resting, status visible, no
    // timers — exactly like the reduced-motion path.
    if (reduce || hasTypedThisSession()) {
      setSkip(true);
      setCounts(full);
      setActiveLine(LINES.length);
      return;
    }

    // Type each line to completion, then the next, one character at a time.
    setSkip(false);
    setCounts(LINES.map(() => 0));
    setActiveLine(0);

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (fn: () => void, ms: number) => {
      timers.push(
        setTimeout(() => {
          if (!cancelled) fn();
        }, ms),
      );
    };

    let li = 0;
    let ci = 0;

    const step = () => {
      if (li >= LINES.length) {
        setActiveLine(LINES.length); // done; cursor rests on the last line
        markTypedThisSession(); // sequence complete; do not replay this session
        return;
      }
      const line = LINES[li];
      if (ci < line.typed.length) {
        ci += 1;
        const count = ci;
        const lineIndex = li;
        setCounts((prev) => {
          const next = [...prev];
          next[lineIndex] = count;
          return next;
        });
        wait(step, line.perChar);
      } else {
        // line complete: move the cursor to the next line, then pause
        li += 1;
        ci = 0;
        setActiveLine(li);
        wait(step, BETWEEN_MS);
      }
    };

    wait(step, START_DELAY_MS);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  // Exactly one cursor: on the line currently typing, or resting on the last
  // line once everything is done.
  const cursorLine =
    activeLine >= LINES.length ? LINES.length - 1 : activeLine;

  // When skipping (reduced motion or already typed this session), the status
  // line is visible immediately; otherwise it fades in after typing completes.
  const fadeIn = (delay: number) =>
    skip
      ? { initial: false as const }
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay, duration: 0.4, ease: "easeOut" as const },
        };

  // A typed line: an invisible full-text copy reserves the final size (so no
  // layout shifts as characters print), with the typed substring overlaid and
  // the blinking cursor trailing it. The whole visual is aria-hidden; the plain
  // text is exposed separately (sr-only here, aria-label on the h1).
  const renderTyped = (lineIndex: number, prefix: string, typed: string) => (
    <span aria-hidden="true" className="relative inline-block">
      <span className="invisible">
        {prefix}
        {typed}
      </span>
      <span className="absolute inset-0">
        {prefix}
        {typed.slice(0, counts[lineIndex])}
        {cursorLine === lineIndex && (
          <span className="hero-cursor ml-2 h-[1em] w-[0.6em] bg-amber align-[-0.12em]" />
        )}
      </span>
    </span>
  );

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col px-6 py-16 md:px-12 lg:px-20"
    >
      {/* Decorative animated trading-floor layer, behind all content */}
      <TradingBackground />

      {/* All hero content sits above the background */}
      <div className="relative z-10 flex flex-1 flex-col">
        {/* Centered stack: prompt, name, role */}
        <div className="flex flex-1 flex-col justify-center">
          {/* 1. Terminal prompt, whoami types in */}
          <p className="text-sm text-fg-faint">
            <span className="sr-only">visitor@suhas:~$ whoami</span>
            {renderTyped(0, "visitor@suhas:~$ ", "whoami")}
          </p>

          {/* 2. Name as h1, types out as terminal output after the command */}
          <h1
            aria-label="Suhas Bharthepude"
            className="mt-4 text-6xl font-extrabold tracking-tight text-fg md:text-8xl"
          >
            {renderTyped(1, "", NAME)}
          </h1>

          {/* 3. Role line, types out after the name */}
          <p className="mt-6 text-lg text-fg-dim md:text-xl">
            <span className="sr-only">{ROLE}</span>
            {renderTyped(2, "", ROLE)}
          </p>
        </div>

        {/* 4. Status line, near the bottom, fades in last */}
        <motion.p {...fadeIn(STATUS_DELAY)} className="text-sm text-fg-faint">
          {"> "}
          <span className="text-amber">open</span> to swe internships
        </motion.p>
      </div>
    </section>
  );
}
