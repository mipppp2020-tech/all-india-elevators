# 01 — Design Tokens and Themes

## Goal
Every colour, size, space, duration and target in the product resolves through a
named token, in five themes, so that no screen ever improvises a value.

## Source
PRD §7 (Law 7, Law 9) · UX Arch Part 0.2, Part 0.5 · DS §§1-5, 9, 10, 11 stages
1-2. Provenance: **[SOURCE]** for values; **[RECOMMENDED IMPLEMENTATION]** for
the token architecture (PRD §7 note).

## Scope
Colour, type, space, motion, target and radius tokens for `Sunlight`, `Slate`,
`Premium`, `Command`, `Executive` plus the four named variants; the
theme-independent `--aiec-lifecycle-*` ramp with its shapes; a theme provider
switching theme, language and reduced-motion; high-contrast and night variants;
measured contrast ratios for every token pair before build.

## Out of scope
Any component. Any screen. Any content. Do not build a button here — spec 02 owns
the first components.

## Actors and authorization
None. This slice has no user-facing surface and no data access.

## Dependencies
None. This is the first spec.

## Design decisions
`ui-context.md` in full. The reserved-spectrum rule constrains every theme: pins
own the lifecycle hues, controls own the role accent, neither borrows.
`Command` has **no accent fill**. `Slate` reserves one value for SOS that no
other element may use. Hierarchy is weight, size, colour and space only — no
caps, no italics, no tracking. Type scale in `rem`. Devanagari line-height +2px
at every step. Field themes ban `micro`.

**Blocked on Q2 in `decision-log.md`** — Sunlight accent, DS value vs PRD's
stated hue.

## States and transitions
None.

## Business rules and invariants
Law 7 (five themes plus high-contrast and night variants, enforced at the
design-system level) · Law 9 (five breakpoints, 200% scale, edge dead-zone —
use the stricter 16px/24px) · Law 2 via the lifecycle ramp.

## Requirements by surface
- **UI:** token files only; a visual token sheet rendering every token in every
  theme, both polarities, at 200% scale
- **Mobile:** target tokens — 48dp floor, Sunlight primary 72dp, Slate evidence
  path 64dp, shutter 72dp, SOS 64dp; 12dp minimum spacing between field targets
- **Offline / Evidence / API / Data / Audit / Idempotency:** none
- **Localization:** font stack and line-height tokens must be language-aware
- **Error handling:** a missing token is a build failure, not a fallback

## Implementation
`styles/tokens/` one file per theme plus `lifecycle.css` and `primitives.css`;
`components/theme-provider.tsx`; a Tailwind theme generated from the token set so
no raw value can be written in a class. A lint rule rejects any literal hex, px,
dp or ms in `app/` and `components/`.

## Time budget
None directly. Every later screen's budget depends on this not being heavy.

## Verification checklist
- [ ] Every token pair ships a **measured** contrast ratio; Sunlight and safety
      elements meet 7:1; body 4.5:1; controls and focus rings 3:1
- [ ] Lifecycle tokens resolve identically under all five themes
- [ ] Each of the eight lifecycle states carries its distinct **shape**
- [ ] **NEGATIVE:** a literal hex, px, dp or ms in `app/` or `components/` fails
      lint and fails the build
- [ ] **NEGATIVE:** a role accent cannot be applied to a map pin; a lifecycle hue
      cannot be applied to a control — enforced by token naming, not convention
- [ ] Reduced-motion twins defined for all seven motion categories
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 7 → theme tokens → per-role rendering → `styles/tokens/` → contrast and
token-lint tests. Law 2 → lifecycle ramp → pin colour+shape → `lifecycle.css` →
shape-distinctness test.
