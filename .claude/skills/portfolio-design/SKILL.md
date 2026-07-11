---
name: portfolio-design
description: Design system for Suhas Bharthepude's portfolio site: a technical "terminal and blueprint" visual identity with color tokens, type scale, spacing, signature motifs, Motion animation rules, and accessibility standards. Use whenever building, editing, or reviewing any UI for this project, including the navbar, hero, experience, publications, projects, skills, or footer sections, or any Tailwind or Motion styling.
---

# Portfolio design system

Identity: technical, precise, blueprint-like. It should feel like an instrument panel built by someone meticulous, not a startup landing page. Distinctiveness comes from a few strong, consistent choices, not from piling on effects. Credible and uncluttered, with a clear structural spine.

## Signature motifs (use consistently, this is what makes the site distinct)
- Bracketed mono section labels: every major section is introduced by a small monospace eyebrow like "[ 01 ] EXPERIENCE", uppercase, tracking-widest, text-muted, with a zero-padded index that increments per section. This is the primary signature. The hero is [ 00 ].
- Hairline framing: use thin 1px rule lines (border-border) to frame or separate content like a technical drawing. A full-width hairline can sit under each section label. Prefer rules over boxes where possible.
- Blueprint background: a very faint dot grid or graph-paper texture on the page background behind content. It must be subtle, low contrast, and never compete with text. Implement as a CSS background on the body or a fixed layer, using border-color-level contrast, not the accent.
- Mono for structure, sans for reading: monospace (font-mono) is the structural voice, used for labels, indices, metric numbers, tech tags, dates, and small technical annotations. Body copy stays sans (font-sans).

## Tokens (source of truth: app/globals.css @theme)
Use the Tailwind utilities these tokens generate. Never hardcode hex values.
- bg-background   page base
- bg-surface      subtle raised panels, cards, tag pills
- text-foreground primary text
- text-muted      secondary text and mono labels
- text-faint      tertiary/decorative only, never body copy
- border-border   all hairlines, rules, frames, grid texture
- accent          text-accent-strong for accent text on light; bg-accent / border-accent for fills, active states, structural highlights. Used with confidence on structural lines and interactive states, but still one color only.

## Typography
- Hero headline: text-4xl md:text-6xl, font-semibold, tracking-tight, text-balance
- Section heading (h2): text-2xl md:text-3xl, font-semibold, tracking-tight
- Sub heading (h3): text-lg md:text-xl, font-medium
- Body: text-base, leading-relaxed, text-muted for secondary copy
- Bracketed section label: text-xs, font-mono, uppercase, tracking-widest, text-muted
- Metric number: font-mono, text-3xl md:text-4xl, text-foreground, with a small text-muted label
- Tech tag: font-mono, text-xs, in a bg-surface pill with a border-border hairline

## Layout and spacing
- Content container: mx-auto max-w-3xl px-6 on every section.
- Section rhythm: py-20 md:py-28. Each section has an id and scroll-mt-24.
- Section header pattern: the bracketed mono label, then the h2 beneath it, then a full-width hairline rule (border-t border-border) with margin, then the section content. Apply this consistently to every section.
- Structure: one header nav, one main with sections in order, one footer. Exactly one h1 (hero headline).
- Cards: border border-border rounded-lg bg-surface, p-6 md:p-8. Prefer a subtle surface fill plus hairline over shadow. A small hover lift (translateY) and border color shift toward accent is allowed on interactive cards.
- Radius: rounded-lg for cards, rounded-md for small controls and pills.

## Motion (package: motion, import { motion } from "motion/react")
- Any file using motion needs "use client".
- Animate only transform and opacity. Never width, height, top, or left.
- Scroll reveal below the fold: initial opacity 0 y 16, whileInView opacity 1 y 0, viewport once true margin "-80px", duration 0.5 ease easeOut.
- Hero animates on mount with initial and animate, staggered.
- Cards may have a subtle hover lift (translateY about -2px to -4px) and border shift. Keep it quick and quiet.
- Stagger lists modestly, about 0.06s per item, capped.
- Respect reduced motion via useReducedMotion or MotionConfig reducedMotion="user". When on, everything fully visible, no offset, no hover translate.
- No parallax, no infinite loops, no bounce.

## Accessibility (non-negotiable)
- Semantic HTML and correct heading order. Landmarks header, nav, main, footer. One h1.
- Contrast AA minimum. Use text-accent-strong, not text-accent, for accent text on light backgrounds. The blueprint texture must stay well below text contrast so it never reduces legibility.
- Visible keyboard focus everywhere via the global focus-visible ring. Never remove an outline without a replacement.
- Skip-to-content link as the first focusable element.
- Icon-only links need an aria-label. Tap targets at least 44px on mobile.
- Meaningful alt text on images, alt="" for decorative. The background texture is decorative and must not be announced.

## Do and do not
Do: apply the section header pattern (bracketed label, h2, hairline) everywhere. Use mono as the structural voice. Keep one accent color. Mobile-first, then md overrides.
Do not: add gradients, glassmorphism, neon, emoji in the UI, multiple accent colors, heavy shadows, or busy animation. Distinctiveness comes from consistent motifs, not decoration.
