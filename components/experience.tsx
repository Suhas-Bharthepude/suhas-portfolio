"use client";

import { motion, useReducedMotion } from "motion/react";

type Metric = { value: string; label: string };

type Role = {
  title: string;
  org: string;
  dates: string;
  featured: string;
  metrics: Metric[];
  description: string;
  contribution: string;
  paper?: { href: string; label: string; ariaLabel: string };
};

const ROLES: Role[] = [
  {
    title: "Machine Learning Research Intern",
    org: "MIG Lab, Northeastern University",
    dates: "Nov 2025 - Present",
    featured:
      "Co-authored XSSR, a cross-domain method that cuts medical image annotation cost, accepted to AIiH 2026 and appearing in Springer proceedings.",
    metrics: [
      { value: "99.3%", label: "of full-data performance" },
      { value: "22", label: "labeled images" },
      { value: "3", label: "public benchmarks" },
    ],
    description:
      "XSSR trains a masked autoencoder on unlabeled scans, scores which images are most worth labeling, then trains a U-Net on only the selected 5 percent. On chest X-ray lung segmentation it matched 99.3 percent of full-data performance using just 22 labeled images, and it held up across three public benchmarks.",
    contribution:
      "Co-authored XSSR as part of the core research team. Ran the full benchmark suite across three medical imaging datasets, producing the paper's headline results, and fixed pipeline issues during development.",
    paper: {
      href: "https://arxiv.org/abs/2606.04301",
      label: "Read the paper",
      ariaLabel: "Read the XSSR paper on arXiv (opens in a new tab)",
    },
  },
  // Future roles go here: add another Role object to render an additional card below.
];

const ExternalLinkArrow = (
  <svg
    viewBox="0 0 24 24"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export function Experience() {
  const reduce = useReducedMotion();

  // Scroll-reveal: fade + small upward slide, once per element.
  // Under reduced motion, render fully visible with no offset or animation.
  const reveal = (delay = 0) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: {
            duration: 0.5,
            ease: "easeOut" as const,
            delay,
          },
        };

  return (
    <section id="experience" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2
          {...reveal(0)}
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Experience &amp; Research
        </motion.h2>

        {ROLES.map((role) => (
          <motion.article
            key={`${role.title}-${role.org}`}
            {...reveal(0.08)}
            className="mt-10 rounded-lg border border-border bg-background p-6 md:p-8"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <h3 className="text-lg font-medium text-foreground md:text-xl">
                  {role.title}
                </h3>
                <p className="text-muted">{role.org}</p>
              </div>
              <p className="font-mono text-sm text-muted sm:shrink-0 sm:text-right">
                {role.dates}
              </p>
            </div>

            <p className="mt-4 text-foreground">{role.featured}</p>

            <div className="my-6 grid grid-cols-3 gap-4">
              {role.metrics.map((metric, index) => (
                <motion.div key={metric.label} {...reveal(0.12 + index * 0.06)}>
                  <div className="font-mono text-3xl text-foreground md:text-4xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-muted">{metric.label}</div>
                </motion.div>
              ))}
            </div>

            <p className="leading-relaxed text-muted">{role.description}</p>

            <p className="mt-4 text-muted">{role.contribution}</p>

            {role.paper && (
              <p className="mt-4">
                <a
                  href={role.paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={role.paper.ariaLabel}
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong hover:underline"
                >
                  {role.paper.label}
                  {ExternalLinkArrow}
                </a>
              </p>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
