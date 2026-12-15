"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type School = {
  school: string;
  college: string;
  location: string;
  dates: string;
  current?: boolean;
  degree: string;
  gpa: string;
  coursework: string[];
};

const EDUCATION: School[] = [
  {
    school: "Northeastern University",
    college: "Khoury College of Computer Sciences",
    location: "Boston, MA",
    dates: "Expected May 2029",
    current: true,
    degree:
      "Bachelor of Science in Computer Science and Business Administration, Concentration in Finance",
    gpa: "3.67/4.00",
    coursework: [
      "Algorithms and Data Structures",
      "Introduction to Databases",
      "Program Design and Implementation II",
    ],
  },
];

export function Education() {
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
      id="education"
      className="scroll-mt-24 px-6 py-12 md:px-12 md:py-16 lg:px-6 xl:px-42"
    >
      <div className="mx-auto max-w-content">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-lg font-medium text-fg md:text-xl">
            <span aria-hidden="true" className="text-amber">{"> "}</span>education
          </h2>
        </motion.header>

        <ul className="mt-10 space-y-6">
          {EDUCATION.map((edu, i) => (
            <motion.li
              key={`${edu.school} · ${edu.degree}`}
              {...reveal(0.1 + i * 0.08)}
              className="rounded-xl border border-line bg-surface p-6 md:p-8"
            >
              {/* Metadata readout: college · location, with the date (amber while in progress) */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-fg-faint">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span>{edu.college}</span>
                  <span aria-hidden="true">·</span>
                  <span>{edu.location}</span>
                </div>
                <span className={edu.current ? "text-amber" : undefined}>
                  {edu.dates}
                </span>
              </div>

              {/* School */}
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-balance text-fg md:text-2xl">
                {edu.school}
              </h3>

              {/* Degree + GPA */}
              <p className="mt-2 text-sm leading-relaxed text-fg-dim">
                {edu.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-fg-faint">
                GPA: <span className="text-fg-dim">{edu.gpa}</span>
              </p>

              {/* Relevant coursework */}
              <div className="mt-6">
                <h4 className="font-mono text-xs text-fg-faint">
                  <span aria-hidden="true">{"> "}</span>relevant coursework
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-xs text-fg-dim"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
