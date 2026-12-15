import { useSyncExternalStore } from "react";

/** The page's sections below the hero, in page order. */
export const PAGE_SECTIONS = [
  { id: "education", label: "education" },
  { id: "experience", label: "experience" },
  { id: "activities", label: "activities" },
  { id: "publications", label: "publications" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "resume", label: "resume" },
  { id: "contact", label: "contact" },
] as const;

// The hero (#home) is tracked too, so nothing is highlighted back at the top.
const TRACKED_IDS = ["home", ...PAGE_SECTIONS.map((s) => s.id)];

// One shared IntersectionObserver for every consumer (navbar + scroll rail).
// It starts with the first subscriber and stops when the last one leaves.
let activeId: string | null = null;
let observer: IntersectionObserver | null = null;
const listeners = new Set<() => void>();

function startObserving() {
  // Sections may not exist yet, so observe only the targets actually present.
  const elements = TRACKED_IDS.map((id) => document.getElementById(id)).filter(
    (el): el is HTMLElement => el !== null,
  );
  if (elements.length === 0) return;

  // The active section is the one crossing a thin band at mid-viewport.
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length === 0) return;
      visible.sort(
        (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
      );
      const next = visible[0].target.id;
      if (next === activeId) return;
      activeId = next;
      listeners.forEach((listener) => listener());
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
  );
  elements.forEach((el) => io.observe(el));
  observer = io;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!observer) startObserving();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
}

const getSnapshot = () => activeId;
const getServerSnapshot = () => null;

/** The id of the section currently in view, or null before the first one. */
export function useActiveSection(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
