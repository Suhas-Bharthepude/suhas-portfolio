"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Publication = {
  title: string;
  shortName?: string;
  authors: string;
  venue: string;
  year: number;
  type: string;
  status: string;
  arxivId: string;
  arxivUrl: string;
  doiUrl: string;
  codeUrl?: string;
  summary: string;
};

// The name to emphasize within any author list.
const AUTHOR_NAME = "Suhas Bharthepude";

const PUBLICATIONS: Publication[] = [
  {
    title:
      "XSSR: Cross-Domain Self-Supervised Representative Selection for Efficient Annotation in Medical Image Segmentation",
    shortName: "XSSR",
    authors:
      "Byunghyun Ko, Aleksei Anisimov, Kobe Ke, Suhas Bharthepude, Jeongkyu Lee",
    venue: "AIiH 2026",
    year: 2026,
    type: "Conference paper",
    status: "Accepted",
    arxivId: "2606.04301",
    arxivUrl: "https://arxiv.org/abs/2606.04301",
    doiUrl: "", // TODO: Springer proceedings DOI, not published yet (link stays hidden while empty)
    codeUrl: "", // omitted unless non-empty
    summary:
      "Training a medical image segmentation model normally means an expert has to hand-label a huge pile of scans, which is slow and expensive. It gets even harder when the scans you care about come from different scanners, sites, or patient groups than the data you trained on. XSSR cuts that labeling work down. It first learns the shape of the data on its own using a masked autoencoder, with no labels needed, then scores every unlabeled target scan on how representative, novel, and diverse it is and asks an expert to label only the small set that matters most. On chest X-ray, retina, and prostate MRI it holds up to 99.3 percent of full-data accuracy while labeling only about 5 percent of the scans. That directly attacks the biggest bottleneck in building real clinical imaging models.",
  },
];

// Split an author string so the site owner's name reads with more weight than
// the coauthors, using type weight only (no color).
function renderAuthors(authors: string) {
  const parts = authors.split(AUTHOR_NAME);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <span className="font-medium text-fg">{AUTHOR_NAME}</span>
      )}
    </Fragment>
  ));
}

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

export function Publications() {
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
      id="publications"
      className="scroll-mt-24 px-6 py-24 md:px-12 md:py-32 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-sm text-fg-faint">
            <span aria-hidden="true">{"> "}</span>publications
          </h2>
          <p className="mt-1 font-mono text-sm text-fg-faint">
            {PUBLICATIONS.length} peer-reviewed
          </p>
        </motion.header>

        <ul className="mt-10 space-y-6">
          {PUBLICATIONS.map((pub, i) => (
            <motion.li
              key={pub.arxivId || pub.title}
              {...reveal(0.1 + i * 0.08)}
              className="rounded-xl border border-line bg-surface p-6 md:p-8"
            >
              {/* Metadata readout: venue // year // type, with the status in amber */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-fg-faint">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span>{pub.venue}</span>
                  <span aria-hidden="true">{"//"}</span>
                  <span>{pub.year}</span>
                  <span aria-hidden="true">{"//"}</span>
                  <span>{pub.type}</span>
                </div>
                <span className="text-amber">{pub.status}</span>
              </div>

              {/* Paper title (proper title case) */}
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-balance text-fg md:text-2xl">
                {pub.title}
              </h3>

              {/* Authors, with the owner emphasized */}
              <p className="mt-2 text-sm text-fg-dim">
                {renderAuthors(pub.authors)}
              </p>

              {/* Plain-language summary */}
              <p className="mt-4 text-base leading-relaxed text-fg-dim">
                {pub.summary}
              </p>

              {/* Terminal-style action links */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-sm">
                {pub.arxivUrl && (
                  <ActionLink
                    href={pub.arxivUrl}
                    label={`Read ${pub.shortName ?? pub.title} on arXiv`}
                  >
                    arXiv:{pub.arxivId}
                  </ActionLink>
                )}
                {pub.doiUrl && (
                  <ActionLink
                    href={pub.doiUrl}
                    label={`Read ${pub.shortName ?? pub.title} in the Springer proceedings`}
                  >
                    Springer
                  </ActionLink>
                )}
                {pub.codeUrl && (
                  <ActionLink
                    href={pub.codeUrl}
                    label={`View the ${pub.shortName ?? pub.title} source code`}
                  >
                    code
                  </ActionLink>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
