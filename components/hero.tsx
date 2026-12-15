"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";

import { TradingBackground } from "@/components/trading-background";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const NAME = "Suhas Bharthepude";
const RESUME_URL = "/Suhas-Bharthepude-Resume.pdf";
const GITHUB_URL = "https://github.com/Suhas-Bharthepude";
const EMAIL = "bharthepude.s@northeastern.edu";
const ROLE = "cs + business @ northeastern // ml systems and full-stack";

// The site's button styles (same as the resume section): amber fill for the
// primary action, hairline outline for the rest. The outline buttons get the
// page background (bg-bg) so the trading chart behind the hero doesn't show
// through their labels.
const BUTTON_BASE =
  "inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2 font-mono text-sm transition-colors";
const BUTTON_PRIMARY = `${BUTTON_BASE} bg-amber font-medium text-bg hover:bg-amber-dim`;
const BUTTON_OUTLINE = `${BUTTON_BASE} border border-line bg-bg text-fg-dim hover:border-amber hover:text-amber`;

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

// Whether the typing had already played this session when the page loaded.
// Read once and cached, so marking it complete at the end of this visit's
// animation doesn't flip the hero into its "skip" state mid-page.
let typedAtLoad: boolean | undefined;
function getTypedAtLoad(): boolean {
  if (typedAtLoad === undefined) typedAtLoad = hasTypedThisSession();
  return typedAtLoad;
}
const subscribeNever = () => () => {};
const getTypedOnServer = () => false;

const FULL_COUNTS = LINES.map((l) => l.typed.length);
const EMPTY_COUNTS = LINES.map(() => 0);

export function Hero() {
  const reduce = usePrefersReducedMotion();
  // false on the server and during hydration, so the first client render
  // matches the server HTML; the real value applies right after hydration.
  const typedBefore = useSyncExternalStore(
    subscribeNever,
    getTypedAtLoad,
    getTypedOnServer,
  );

  // Skip typing when reduced motion is preferred or it already played this
  // session: all lines complete, cursor resting, status visible, no timers.
  const skip = reduce || typedBefore;

  // Number of typed characters revealed per line, and which line the single
  // cursor currently sits on, while the typing animation runs.
  const [counts, setCounts] = useState<number[]>(EMPTY_COUNTS);
  const [activeLine, setActiveLine] = useState<number>(0);

  // What is actually shown: the final state when skipping, otherwise the
  // animation's progress.
  const shownCounts = skip ? FULL_COUNTS : counts;
  const shownLine = skip ? LINES.length : activeLine;

  useEffect(() => {
    if (skip) return;

    // Type each line to completion, then the next, one character at a time.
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
  }, [skip]);

  // Exactly one cursor: on the line currently typing, or resting on the last
  // line once everything is done.
  const cursorLine = shownLine >= LINES.length ? LINES.length - 1 : shownLine;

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
  //
  // The cursor hangs off a zero-width anchor: it takes no room in the line,
  // so it never wraps onto a line of its own (the overlay is exactly as wide
  // as the text, which left no room for a real-width cursor). It is drawn
  // just past the last character instead.
  const renderTyped = (lineIndex: number, prefix: string, typed: string) => (
    <span aria-hidden="true" className="relative inline-block">
      <span className="invisible">
        {prefix}
        {typed}
      </span>
      <span className="absolute inset-0">
        {prefix}
        {typed.slice(0, shownCounts[lineIndex])}
        {cursorLine === lineIndex && (
          <span className="relative inline-block h-[1em] w-0 align-[-0.12em]">
            <span className="hero-cursor absolute left-2 top-0 h-full w-[0.6em] bg-amber" />
          </span>
        )}
      </span>
    </span>
  );

  return (
    // overflow-x-clip: the cursor can briefly hang past the full-width name
    // while it types; never let that widen the page.
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-x-clip px-6 py-16 md:px-12 lg:px-6 xl:px-42"
    >
      {/* Decorative animated trading-floor layer, behind all content (spans
          the full section width; only the content below is centered) */}
      <TradingBackground />

      {/* All hero content sits above the background, in the shared centered
          content column */}
      <div className="relative z-10 mx-auto flex w-full max-w-content flex-1 flex-col">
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
            className="mt-4 text-5xl font-extrabold tracking-tight text-fg sm:text-6xl md:text-8xl"
          >
            {renderTyped(1, "", NAME)}
          </h1>

          {/* 3. Role line, types out after the name */}
          <p className="mt-6 text-lg text-fg-dim md:text-xl">
            <span className="sr-only">{ROLE}</span>
            {renderTyped(2, "", ROLE)}
          </p>

          {/* 4. Quick actions, fade in once typing completes. Keyed on skip:
              skip is only known after hydration, and changing props can't
              cancel the already-scheduled fade, so remount to show them
              immediately when skipping. */}
          <motion.div
            key={skip ? "static" : "fade"}
            {...fadeIn(STATUS_DELAY)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume PDF (opens in a new tab)"
              className={BUTTON_PRIMARY}
            >
              {"> resume"}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className={BUTTON_OUTLINE}
            >
              {"> github"}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Email ${EMAIL}`}
              className={BUTTON_OUTLINE}
            >
              {"> email"}
            </a>
          </motion.div>
        </div>

        {/* 5. Status lines near the bottom, fading in with the actions (same
            remount-on-skip keying as above) */}
        <motion.div key={skip ? "static" : "fade"} {...fadeIn(STATUS_DELAY)}>
          <p className="text-sm text-fg-faint">
            {"> "}
            <span className="text-amber">next</span>: ai procurement intern @
            elevance health (summer 2027)
          </p>
          <p className="text-sm text-fg-faint">
            {"> "}
            <span className="text-amber">open</span> to fall 2027 co-ops
          </p>
        </motion.div>
      </div>
    </section>
  );
}
