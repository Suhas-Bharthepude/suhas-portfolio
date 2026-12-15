"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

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
    title: "Incoming AI Procurement Intern",
    org: "Elevance Health",
    location: "Woburn, MA",
    dates: "Summer 2027",
    bullets: [
      "Will join the Technology Sourcing team to build AI agents that automate procurement and sourcing workflows, working with vendor and contract data alongside procurement staff",
    ],
  },
  {
    title: "Machine Learning Research Intern",
    org: "MIG Lab, Northeastern University",
    location: "New York, NY",
    dates: "Nov 2025 — Aug 2026",
    bullets: [
      "Co-authored XSSR, a label-efficient method for medical image segmentation accepted to AIiH 2026 (Springer LNCS)",
      "In my lung segmentation experiments, trained a masked autoencoder in PyTorch on 138 unlabeled X-rays and built a novelty and diversity scoring method that picked the 50 most useful images to label instead of all 400, reaching 0.941 Dice vs. 0.965 for a fully supervised model (87.5% less labeling)",
      "Diagnosed cross-hospital domain shift with t-SNE and validated generalization on 100 held-out test images",
    ],
  },
  {
    title: "Business Intern",
    org: "Walpole Chamber of Commerce",
    location: "Walpole, MA",
    dates: "Jul 2024 — Sep 2024",
    bullets: [
      "Created and ran a member feedback survey to learn what members needed, pitched the membership product through cold outreach, and produced monthly digital newsletters",
    ],
  },
  {
    title: "Software Beta Tester",
    org: "Knowt Inc.",
    location: "Remote",
    dates: "Mar 2023 — Aug 2024",
    bullets: [
      "Identified and documented bugs across iOS, Chrome, and web prior to release to 2M+ users, helping ensure platform stability",
      "Tracked issues in Trello with structured reproduction steps to speed up triage",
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
];

export function Experience() {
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
      id="experience"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>experience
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
