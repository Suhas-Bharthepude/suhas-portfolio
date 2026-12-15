"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Project = {
  name: string;
  tagline: string;
  status: string; // e.g. "Live" or "Complete"
  role: string; // e.g. "Solo build" or "Team project with ..."
  year: string; // e.g. "Jan 2026 — Present"
  summary: string;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  paperUrl?: string;
  highlights: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Tokenized Stock Weekend Gap Study",
    tagline: "Do weekend token prices predict where a stock opens on Monday?",
    status: "Complete",
    role: "Team project with Justin Sheng",
    year: "Nov — Dec 2026",
    codeUrl: "https://github.com/sheng-tianNU/weekend-token-gap",
    paperUrl:
      "https://github.com/sheng-tianNU/weekend-token-gap/blob/main/docs/report/weekend_token_gap_report.pdf",
    stack: ["Python", "pandas", "pytest", "GitHub Actions"],
    summary:
      "Tokenized stocks are digital versions of real stocks that keep trading on weekends, so in Disrupt Quant we tested whether those weekend prices predict where the real stock opens on Monday, and whether the part they miss can be traded after costs. Every rule was fixed before any return was computed, and the stock's own premarket price predicted the direction of Monday's open far better than the token did.",
    highlights: [
      "Token-side data pipeline from GeckoTerminal minute data, cross-checked against DefiLlama, with a liquidity filter",
      "Signal tests and a trade backtest with real bid-ask costs",
      "88.7% directional accuracy over 141 ticker-weekends, but about 29 bp lost per trade after costs, so reported as not tradeable",
      "Collaborated through pull requests and code review, with 214 automated tests running in CI",
      "Wrote a plain-language project guide for readers with no finance background",
    ],
  },
  {
    name: "CivicLens Dispatch",
    tagline: "Multimodal AI triage platform",
    status: "Live",
    role: "Solo build",
    year: "Jan 2026 — Present",
    demoUrl: "https://civiclens-dispatch.vercel.app",
    codeUrl: "https://github.com/Suhas-Bharthepude/civiclens-dispatch-",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "Vite",
      "PostgreSQL",
      "Neon",
      "Whisper",
      "DETR",
      "BART",
      "JWT",
      "Docker",
      "Playwright",
      "Vercel",
      "Render",
    ],
    summary:
      "CivicLens Dispatch turns messy emergency reports into structured incident records a dispatcher can scan. Whisper transcribes audio, DETR detects objects in images, and two BART models handle classification and summarization, with results streaming into the interface as they finish so it never freezes while the models run.",
    highlights: [
      "Four Hugging Face models run concurrently via asyncio for text, audio, and image",
      "Submission API returns in milliseconds by offloading inference to background tasks",
      "Produces incident type, severity, a 0 to 1 risk score, and a summary per report",
      "JWT auth with role-based access, live incident feed, analytics endpoints",
      "Public MIT-licensed repo with a live demo and prefilled demo login",
      "Keyword rules force critical cases like \"not breathing\" to high severity, added after finding the classifier underestimated extreme reports",
      "Playwright end-to-end suite that caught a frontend-backend mismatch hiding every API error from users",
      "Deployed with Docker on Vercel and Render",
    ],
  },
];

// A terminal-style outbound action link: faint by default, amber on hover.
function ActionLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-1 text-fg-dim underline-offset-4 transition-colors hover:text-amber hover:underline"
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Projects() {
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
      id="projects"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>projects
          </h2>
          <p className="mt-1 font-mono text-sm text-fg-faint">
            {PROJECTS.length} selected
          </p>
        </motion.header>

        <ul className="mt-10 space-y-6">
          {PROJECTS.map((project, i) => (
            <motion.li
              key={project.name}
              {...reveal(0.1 + i * 0.08)}
              className="rounded-xl border border-line bg-surface p-6 md:p-8"
            >
              {/* Metadata readout: role // year, with the status in amber */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-fg-faint">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span>{project.role}</span>
                  <span aria-hidden="true">{"//"}</span>
                  <span>{project.year}</span>
                </div>
                <span className="text-amber">{project.status}</span>
              </div>

              {/* Project name + tagline */}
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-balance text-fg md:text-2xl">
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-fg-dim">{project.tagline}</p>

              {/* Plain-language summary (sans, for long-form reading) */}
              <p className="mt-4 font-sans text-base leading-relaxed text-fg-dim">
                {project.summary}
              </p>

              {/* Engineering highlights */}
              <div className="mt-6">
                <p className="font-mono text-xs text-fg-faint">
                  <span aria-hidden="true">{"> "}</span>engineering
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-fg-dim">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span aria-hidden="true" className="select-none text-amber-dim">
                        —
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack tags */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-xs text-fg-dim"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {/* Terminal-style action links (only when a URL exists) */}
              {(project.demoUrl || project.codeUrl || project.paperUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-sm">
                  {project.demoUrl && (
                    <ActionLink
                      href={project.demoUrl}
                      label={`Open the ${project.name} live demo`}
                    >
                      demo
                    </ActionLink>
                  )}
                  {project.codeUrl && (
                    <ActionLink
                      href={project.codeUrl}
                      label={`View ${project.name} on GitHub`}
                    >
                      code
                    </ActionLink>
                  )}
                  {project.paperUrl && (
                    <ActionLink
                      href={project.paperUrl}
                      label={`Read the ${project.name} report (PDF)`}
                    >
                      paper
                    </ActionLink>
                  )}
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
