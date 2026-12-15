"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const RESUME_URL = "/Suhas-Bharthepude-Resume.pdf";
const RESUME_FILENAME = "Suhas-Bharthepude-Resume.pdf";

// The inline preview is desktop-only (md and up). Mobile browsers either can't
// render PDFs in an iframe or turn the embed into an unwanted download, so
// there we show only the two buttons.
const PREVIEW_QUERY = "(min-width: 768px)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(PREVIEW_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

// Show the preview only on wide screens in browsers that can display PDFs
// inline. If the browser reports no built-in PDF viewer (pdfViewerEnabled ===
// false), the embed would be blank or trigger a download, so we skip it.
function canPreview() {
  return (
    window.matchMedia(PREVIEW_QUERY).matches &&
    navigator.pdfViewerEnabled !== false
  );
}

// Never render the iframe on the server; it mounts only after the client
// confirms the preview can display, so nobody sees an empty box.
function canPreviewOnServer() {
  return false;
}

export function Resume() {
  const reduce = usePrefersReducedMotion();
  const showPreview = useSyncExternalStore(
    subscribe,
    canPreview,
    canPreviewOnServer,
  );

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
      id="resume"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>resume
          </h2>
        </motion.header>

        {/* Open in a new tab (browser PDF viewer) or download directly */}
        <motion.div
          {...reveal(0.1)}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume PDF (opens in a new tab)"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-amber px-4 py-2 font-mono text-sm font-medium text-bg transition-colors hover:bg-amber-dim"
          >
            {"> open resume"}
          </a>
          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            aria-label="Download resume PDF"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-line px-4 py-2 font-mono text-sm text-fg-dim transition-colors hover:border-amber hover:text-amber"
          >
            {"> download resume"}
          </a>
        </motion.div>

        {/* Inline preview, desktop only and only when the browser can show PDFs */}
        {showPreview && (
          <motion.div
            {...reveal(0.18)}
            className="mt-8 overflow-hidden rounded-xl border border-line bg-surface"
          >
            <p
              aria-hidden="true"
              className="border-b border-line px-4 py-2 font-mono text-xs text-fg-faint"
            >
              {RESUME_FILENAME}
            </p>
            <iframe
              src={`${RESUME_URL}#view=FitH`}
              title="Resume preview: Suhas Bharthepude"
              loading="lazy"
              className="block h-[80vh] w-full bg-bg"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
