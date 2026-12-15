"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { PAGE_SECTIONS, useActiveSection } from "@/lib/use-active-section";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

// The empty gutter left of the centered content column: the sections' xl
// side padding (xl:px-42 = 10.5rem) until the viewport is wide enough for
// max-w-content to center, then half of the leftover width. The rail is
// centered inside it, so it can never overlap the content.
const GUTTER_WIDTH = "max(10.5rem, calc((100% - var(--container-content)) / 2))";

/**
 * Sticky side rail (xl and up): the page's sections as "> label" links, the
 * one in view in amber with a cursor, beside a thin page-progress line.
 * Hidden on the hero; fades in once a section below it is in view.
 */
export function ScrollRail() {
  const active = useActiveSection();
  const reduce = usePrefersReducedMotion();
  const pastHero = active !== null && active !== "home";

  // Page scroll progress, smoothed. Drives scaleY only (transform, no height).
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    // Shown/hidden with opacity + visibility (hidden also means not focusable
    // or clickable). Under reduced motion it switches instantly, no fade.
    <nav
      aria-label="Page sections"
      style={{ width: GUTTER_WIDTH }}
      className={`pointer-events-none fixed inset-y-0 left-0 z-40 hidden items-center justify-center transition-[opacity,visibility] duration-200 ease-out motion-reduce:transition-none xl:flex ${
        pastHero ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="pointer-events-auto flex w-32 gap-3">
        {/* Progress track; the amber fill is omitted under reduced motion */}
        <div aria-hidden="true" className="relative w-px shrink-0 bg-line">
          {!reduce && (
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top bg-amber"
            />
          )}
        </div>

        <ul className="font-mono text-xs">
          {PAGE_SECTIONS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block whitespace-nowrap py-1.5 transition-colors ${
                    isActive ? "text-amber" : "text-fg-dim hover:text-amber"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={isActive ? undefined : "text-fg-faint"}
                  >
                    {"> "}
                  </span>
                  {label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="hero-cursor ml-1 h-[1em] w-[0.6em] bg-amber align-[-0.12em]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
