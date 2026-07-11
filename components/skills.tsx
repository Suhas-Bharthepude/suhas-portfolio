"use client";

import { motion, useReducedMotion } from "motion/react";

type SkillGroup = { label: string; items: string[] };

// Flat and unranked by design: grouped only for scannability, listed in no
// particular order within a group. No proficiency signal of any kind.
const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL"],
  },
  {
    label: "machine learning",
    items: [
      "PyTorch",
      "Hugging Face",
      "scikit-learn",
      "NumPy",
      "pandas",
      "U-Net",
      "active learning",
      "medical image segmentation",
    ],
  },
  {
    label: "backend",
    items: [
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "asyncio",
      "WebSockets",
      "REST APIs",
      "JWT auth",
    ],
  },
  {
    label: "frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Motion"],
  },
  {
    label: "data",
    items: ["PostgreSQL", "DuckDB", "Supabase", "Power BI", "DAX"],
  },
  {
    label: "infrastructure",
    items: ["Docker", "Git", "GitHub", "Vercel", "Render", "CI/CD"],
  },
];

export function Skills() {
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
      id="skills"
      className="scroll-mt-24 px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="max-w-4xl">
        <motion.header {...reveal(0)}>
          <h2 className="font-mono text-sm text-fg-faint">
            <span aria-hidden="true">{"> "}</span>skills
          </h2>
        </motion.header>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-12">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div key={group.label} {...reveal(0.1 + i * 0.08)}>
              <h3 className="font-mono text-xs text-fg-faint">
                <span aria-hidden="true">{"> "}</span>
                {group.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-xs text-fg-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
