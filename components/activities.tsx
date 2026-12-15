"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Activity = {
  title: string;
  org: string;
  location: string;
  dates: string;
  current?: boolean;
  bullets?: string[];
};

const ACTIVITIES: Activity[] = [
  {
    title: "Quantitative Analyst & Researcher",
    org: "Disrupt Quant, Northeastern's Student Quant Finance Club",
    location: "Boston, MA",
    dates: "Sep 2026 — Present",
    current: true,
    bullets: [
      "Got in through a research take-home where I built and tested a market-neutral short-term reversal trading strategy, then ran the tokenized stock weekend gap study with a teammate",
    ],
  },
];

export function Activities() {
  const reduce = usePrefersReducedMotion();

  // Scroll reveal: fade + small upward slide, once. Under reduced motion,
  // render everything in its final state with no animation (animating to the
  // end values instantly, since the preference is only known after hydration).
  const reveal = (delay: number) =>
    reduce
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.5, ease: "easeOut" as const, delay },
        };

  return (
    <section
      id="activities"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>activities
          </h2>
          <p className="mt-1 font-mono text-sm text-fg-faint">
            {ACTIVITIES.length} {ACTIVITIES.length === 1 ? "club" : "clubs"}
          </p>
        </motion.header>

        <ul className="mt-10 space-y-6">
          {ACTIVITIES.map((role, i) => (
            <motion.li
              key={`${role.title} · ${role.org}`}
              {...reveal(0.1 + i * 0.08)}
              className="rounded-xl border border-line bg-surface p-6 md:p-8"
            >
              {/* Metadata readout: org · location, with the date range (amber while current) */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-fg-faint">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span>{role.org}</span>
                  <span aria-hidden="true">·</span>
                  <span>{role.location}</span>
                </div>
                <span className={role.current ? "text-amber" : undefined}>
                  {role.dates}
                </span>
              </div>

              {/* Role title */}
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-balance text-fg md:text-2xl">
                {role.title}
              </h3>

              {/* Terminal-style bullets (only when provided) */}
              {role.bullets && role.bullets.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-fg-dim">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span aria-hidden="true" className="select-none text-amber-dim">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
