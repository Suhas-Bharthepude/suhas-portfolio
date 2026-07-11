"use client";

import { motion, useReducedMotion } from "motion/react";

type Experience = {
  title: string;
  org: string;
  location: string;
  dates: string;
  current?: boolean;
  bullets: string[];
};

const EXPERIENCE: Experience[] = [
  {
    title: "Machine Learning Research Intern",
    org: "MIG Lab, Northeastern University",
    location: "Boston, MA",
    dates: "Nov 2025 — Present",
    current: true,
    bullets: [
      "Built a Python ML pipeline that trains a lung segmentation model on only 50 labeled images, reaching 94.1% accuracy and cutting annotation cost by 87.5% versus a fully supervised baseline",
      "Designed a 5-stage active learning system that learns from unlabeled data, measures distribution shift between two hospital datasets, and selects the highest-value images to label",
      "Validated generalization on 100 held-out test images across two hospital datasets; co-authored a research paper on cross-domain active learning for lung segmentation",
    ],
  },
  {
    title: "Business Intern",
    org: "Walpole Chamber of Commerce",
    location: "Walpole, MA",
    dates: "Jul 2024 — Aug 2024",
    bullets: [
      "Rebuilt the membership tracking system in Excel, consolidating fragmented records into one structured database supporting outreach to 100+ local businesses",
      "Designed and distributed monthly digital newsletters, standardizing the chamber's communication workflow",
    ],
  },
  {
    title: "Business Operations Intern, Athletics",
    org: "Stonehill College",
    location: "Easton, MA",
    dates: "Jul 2023 — Aug 2023",
    bullets: [
      "Tracked and reconciled $100,000+ in payment invoices in Excel, eliminating discrepancies and ensuring accurate financial documentation",
      "Coordinated scheduling and logistics across multiple concurrent sports seasons",
    ],
  },
  {
    title: "Beta-tester",
    org: "Knowt Inc.",
    location: "Remote",
    dates: "Mar 2023 — Aug 2024",
    bullets: [
      "Identified and documented bugs across iOS, Chrome, and web prior to release to 2M+ users, helping ensure platform stability",
      "Tracked issues in Trello with structured reproduction steps to speed up triage",
    ],
  },
];

export function Experience() {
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
      id="experience"
      className="scroll-mt-24 px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="max-w-4xl">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-sm text-fg-faint">
            <span aria-hidden="true">{"> "}</span>experience
          </h2>
          <p className="mt-1 font-mono text-sm text-fg-faint">
            {EXPERIENCE.length} roles
          </p>
        </motion.header>

        <ul className="mt-10 space-y-6">
          {EXPERIENCE.map((role, i) => (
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

              {/* Terminal-style bullets */}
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
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
