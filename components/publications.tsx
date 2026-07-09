"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";

type Publication = {
  title: string;
  authors: string[];
  emphasize: string;
  venue: string;
  link: { href: string; label: string; ariaLabel: string };
};

const PUBLICATIONS: Publication[] = [
  {
    title:
      "XSSR: Cross-Domain Self-Supervised Representative Selection for Efficient Annotation in Medical Image Segmentation",
    authors: [
      "Byunghyun Ko",
      "Aleksei Anisimov",
      "Kobe Ke",
      "Suhas Bharthepude",
      "Jeongkyu Lee",
    ],
    emphasize: "Suhas Bharthepude",
    venue:
      "Accepted to the Third International Conference on AI in Healthcare (AIiH 2026). To appear in Springer proceedings.",
    link: {
      href: "https://arxiv.org/abs/2606.04301",
      label: "arXiv:2606.04301",
      ariaLabel: "View the XSSR paper on arXiv (opens in a new tab)",
    },
  },
  // Future publications go here: add another Publication object to render an additional entry below.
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

export function Publications() {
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
    <section id="publications" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2
          {...reveal(0)}
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Publications
        </motion.h2>

        <ul className="mt-10 space-y-8">
          {PUBLICATIONS.map((publication) => (
            <motion.li
              key={publication.title}
              {...reveal(0.08)}
              className="border-l-2 border-border pl-4 md:pl-6"
            >
              <h3 className="text-base font-medium leading-snug text-foreground md:text-lg">
                {publication.title}
              </h3>

              <p className="mt-2 text-sm text-muted">
                {publication.authors.map((author, index) => (
                  <Fragment key={author}>
                    {author === publication.emphasize ? (
                      <span className="font-medium text-foreground">
                        {author}
                      </span>
                    ) : (
                      author
                    )}
                    {index < publication.authors.length - 1 ? ", " : ""}
                  </Fragment>
                ))}
              </p>

              <p className="mt-2 text-sm text-muted">{publication.venue}</p>

              <p className="mt-2">
                <a
                  href={publication.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={publication.link.ariaLabel}
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong hover:underline"
                >
                  {publication.link.label}
                  {ExternalLinkArrow}
                </a>
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
