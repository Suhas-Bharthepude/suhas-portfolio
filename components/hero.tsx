"use client";

import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const reduce = useReducedMotion();

  // Fade + small upward slide, staggered eyebrow -> headline -> CTA.
  // Under reduced motion, render fully visible with no offset or animation.
  const item = (index: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            ease: "easeOut" as const,
            delay: index * 0.08,
          },
        };

  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-4rem)] scroll-mt-24 items-center"
    >
      <div className="mx-auto w-full max-w-3xl px-6">
        <motion.p
          {...item(0)}
          className="text-xs font-mono uppercase tracking-widest text-muted"
        >
          Computer Science and Business, Northeastern University
        </motion.p>

        <motion.h1
          {...item(1)}
          className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground md:text-6xl"
        >
          I published ML research and built a real-time AI platform.
        </motion.h1>

        <motion.div {...item(2)} className="mt-8">
          <a
            href="#experience"
            className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-background transition-colors hover:bg-accent-strong"
          >
            View my work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
