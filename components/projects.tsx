"use client";

import { motion, useReducedMotion } from "motion/react";

type Project = {
  name: string;
  tagline: string;
  status: string; // "Live" or "In development"
  role: string; // "Solo build" or "Solo, ongoing"
  year: string; // "2025" or "2025 — now"
  summary: string;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  highlights: string[];
};

const PROJECTS: Project[] = [
  {
    name: "CivicLens Dispatch",
    tagline: "Multimodal AI triage platform",
    status: "Live",
    role: "Solo build",
    year: "Jan 2026 — Apr 2026",
    demoUrl: "https://civiclens-dispatch.vercel.app",
    codeUrl: "https://github.com/Suhas-Bharthepude/civiclens-dispatch-",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "Vite",
      "PostgreSQL",
      "Supabase",
      "Whisper",
      "DETR",
      "BART",
      "JWT",
      "Vercel",
      "Render",
    ],
    summary:
      "CivicLens Dispatch is a platform I built solo that turns messy emergency reports into structured incident records. A report can come in as text, audio, or an image, and the system classifies it by incident type and severity, gives it a risk score from 0 to 1, and writes a one-sentence summary a dispatcher can scan. It runs four Hugging Face models, Whisper for transcription, DETR for image object detection, and two BART models for classification and summarization, all fired in parallel with asyncio. The part I care about most is the async design, the submission API returns in milliseconds by handing the AI work off to background tasks, so the interface never freezes while the models run and results stream in as they finish. It is a full stack build on React and FastAPI with Postgres through Supabase, JWT auth with role-based access, deployed on Vercel and Render.",
    highlights: [
      "Four Hugging Face models run in parallel via asyncio for text, audio, and image",
      "Submission API returns in milliseconds by offloading inference to background tasks",
      "Produces incident type, severity, a 0 to 1 risk score, and a summary per report",
      "JWT auth with role-based access, live incident feed, analytics endpoints",
      "Public MIT-licensed repo with a live demo and prefilled demo login",
    ],
  },
  {
    name: "Algorithmic Trading System",
    tagline:
      "Rigor-first backtesting and validation, built to catch its own overfitting",
    status: "Complete",
    role: "Solo build",
    year: "May 2026 — Jul 2026",
    demoUrl: "",
    codeUrl: "https://github.com/Suhas-Bharthepude/quant-trader",
    stack: ["Python", "DuckDB", "yfinance", "Alpaca", "NumPy", "pandas", "pytest", "Optuna"],
    summary:
      "This is a systematic swing-trading research and execution system I built from scratch in Python for a fixed basket of 17 liquid US-equity ETFs, and the point of it is honesty rather than a flattering backtest. It pulls daily data through yfinance into DuckDB and runs a custom vectorized backtester with next-bar execution (no lookahead bias), transaction costs, and total-return accounting, alongside a walk-forward validation harness with per-fold Optuna tuning that quantifies the overfitting tax, how much a naively tuned strategy would have fooled you. An Alpaca paper-trading layer, paper-only behind hard safety guards, runs the chosen strategy unattended, scheduled via macOS launchd. The honest finding: on this universe SMA crossover, time-series momentum, and rotation are beta, not alpha, none beat buying and holding the same basket out-of-sample after realistic costs. The one defensible positive is that fixed momentum reduced drawdown, not return. Reporting that plainly, instead of tuning until a backtest looks profitable, is the whole point.",
    highlights: [
      "Custom vectorized backtester with next-bar execution and no lookahead bias",
      "Walk-forward validation with per-fold Optuna tuning that quantifies the overfitting tax",
      "Honest verdict: three classic strategies fail to beat buy-and-hold out-of-sample after costs",
      "Alpaca paper-trading execution, paper-only behind three structural safety guards, scheduled via macOS launchd",
      "425 hermetic tests with CI on every push (GitHub Actions)",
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
  const reduce = useReducedMotion();

  // Scroll reveal: fade + small upward slide, once. Under reduced motion,
  // render everything in its final state with no animation.
  const reveal = (delay: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.5, ease: "easeOut" as const, delay },
        };

  return (
    <section
      id="projects"
      className="scroll-mt-24 px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="max-w-4xl">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-sm text-fg-faint">
            <span aria-hidden="true">{"> "}</span>projects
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
                  <span aria-hidden="true">//</span>
                  <span>{project.year}</span>
                </div>
                <span className="text-amber">{project.status}</span>
              </div>

              {/* Project name + tagline */}
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-balance text-fg md:text-2xl">
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-fg-dim">{project.tagline}</p>

              {/* Plain-language summary */}
              <p className="mt-4 text-base leading-relaxed text-fg-dim">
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
              {(project.demoUrl || project.codeUrl) && (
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
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
