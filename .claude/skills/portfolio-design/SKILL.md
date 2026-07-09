---
name: portfolio-design
description: Design system for Suhas Bharthepude's portfolio site, covering color tokens, type scale, spacing, Motion animation rules, and accessibility standards. Use whenever building, editing, or reviewing any UI for this project, including the navbar, hero, experience, publications, projects, skills, or footer sections, or any Tailwind or Motion styling.
---

# Portfolio design system

Direction: engineered restraint. Technical and credible, not flashy. Every choice should read like it was made by an engineer who cares about clarity. Favor whitespace, thin borders, and one restrained accent over color, gradients, or shadow. When in doubt, remove.

## Tokens (source of truth: app/globals.css @theme)
Use the Tailwind utilities these tokens generate. Never hardcode hex values in components.
- bg-background   white page base
- bg-surface      subtle raised panels and cards
- text-foreground primary text
- text-muted      secondary text such as descriptions and meta
- text-faint      tertiary text, decorative only, never body copy
- border-border   all hairline borders
- accent          use text-accent-strong for accent text on white, bg-accent or border-accent for fills and borders. Reserve it for links, the single hero CTA, the active nav state, and key metric emphasis.

Rule: accent appears rarely. If several accent elements are visible at once, cut back.

## Typography
Default body font is font-sans (Inter). font-mono (JetBrains Mono) signals technical content and is used only for section eyebrows, metric numbers, tech-stack tags, and code-like labels.
Scale, mobile-first, scaling up at md:
- Hero headline: text-4xl md:text-6xl, font-semibold, tracking-tight, text-balance
- Section heading (one h2 per section): text-2xl md:text-3xl, font-semibold, tracking-tight
- Sub heading (h3): text-lg md:text-xl, font-medium
- Body: text-base, leading-relaxed, text-muted for secondary copy
- Eyebrow label: text-xs, font-mono, uppercase, tracking-widest, text-muted
- Metric number: font-mono, text-3xl md:text-4xl, text-foreground, with a small text-muted label

## Layout and spacing
- Content container: mx-auto max-w-3xl px-6 on every section body so the whole page shares one measure.
- Section rhythm: py-20 md:py-28. Each section gets an id and scroll-mt-24 so anchor links clear the sticky navbar.
- Structure: one header holding the nav, one main holding the sections in order, one footer. Exactly one h1 on the page (the hero headline).
- Prefer borders and bg-surface over shadows. Radius rounded-lg for cards, rounded-md for small controls. Avoid large shadows and heavy rounding.
- Cards: border border-border, bg-surface or bg-background, p-6, rounded-lg.

## Motion (package: motion, import { motion } from "motion/react")
Animation is subtle and earns its place. Never animate everything.
- Any file using motion needs "use client" at the top.
- Animate only transform and opacity. Never animate width, height, top, or left.
- Scroll reveal for below-the-fold content: initial={{ opacity: 0, y: 16 }}, whileInView={{ opacity: 1, y: 0 }}, viewport={{ once: true, margin: "-80px" }}, transition={{ duration: 0.5, ease: "easeOut" }}.
- The above-the-fold hero may animate on mount with initial and animate instead of whileInView.
- Stagger lists modestly, about 0.06s per item, capped so long lists do not crawl.
- Respect reduced motion. Wrap the tree in MotionConfig reducedMotion="user" or gate with useReducedMotion. Under reduced motion, content must be fully visible with no offset.
- No parallax, no infinite loops, no bounce, no attention-seeking entrances.

## Accessibility (non-negotiable)
- Semantic HTML and correct heading order. Landmarks: header, nav, main, footer.
- Color contrast AA minimum. Use text-accent-strong, not text-accent, for accent text on white.
- Visible keyboard focus everywhere via the focus-visible ring in globals.css. Never remove an outline without a replacement.
- Provide a skip-to-content link as the first focusable element.
- Icon-only links such as GitHub, LinkedIn, and email need an aria-label.
- Tap targets at least 44px on mobile.
- Meaningful alt text on images. Decorative images use alt="".

## Do and do not
Do: mobile-first classes then md: overrides. Keep components as server components unless they need interactivity or motion. Keep copy tight and specific.
Do not: add gradients, glassmorphism, neon, emoji in the UI, multiple accent colors, shadows on everything, or animations that block reading. Do not add dependencies without a clear reason.