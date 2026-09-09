# 6 — Progress Tracker

The only file that changes constantly. Update after every meaningful change.

**Statuses:** `NOT_STARTED · SPEC_READY · IN_PROGRESS · VERIFYING · BLOCKED · FRONTEND_REVIEW · APPROVED · COMPLETE`

---

## Current phase

`Phase 0 — Substrate` (maps to PRD §45 Phase 0 + Phase 1 substrate)

## Current goal

Stand up the design-token system and the status/gate primitives that every other slice is assembled from — DS §11 build order, stages 1–5 — then the ID service and Event Spine.

## Frontend gate

`FRONTEND_REVIEW_GATE: AWAITING HUMAN APPROVAL`
`FRONTEND_BASELINE_V1: NOT RECORDED`

Criteria: `frontend-review.md`. Do not begin contracts, database or backend work before this gate passes.

**2026-09-07** — Clickable prototype published as a Claude Design canvas
(15 artboards, 4 pages: Foundations, Roles, Mechanisms, Responsive) covering
all 9 role home surfaces with realistic mock data, the 5 payment gates as the
customer meets them, the triple-key unlock (interactive, no override/no
partial-progress demonstrated), evidence capture with no gallery affordance,
QC's PASS/CONDITIONAL/FAIL symmetry, the 13 component states + status
grammar, offline/waiting/blocked distinctions, trilingual parity (EN/MR/HI)
on two representative screens, and the 5 responsive breakpoints on one flow.
Not literally exhaustive across all 9 roles × 5 themes × every state × 3
languages × 5 breakpoints (that combinatorial set is hundreds of screens) —
a representative pass against every checklist bullet in `frontend-review.md`,
built for human review now. Awaiting approval before recording
`FRONTEND_BASELINE_V1` and continuing to contracts/database/backend.

**2026-09-08** — Built a production-code counterpart to the canvas, per
explicit human direction, still pre-approval: real React/TypeScript
components in `src/frontend/`, not `.dc.html` mockups. Retired the old
4-role/single-theme app (`AdminPage`/`ClientPage`/`TechnicianPage`/`OEMPage`/
`CompliancePage`/`TechnicianDirectory`, `Layout.tsx`'s role model, the old
`index.css` theme block) that predated this pack, per human confirmation —
kept the technical scaffold (Vite, TanStack Query, Radix/shadcn primitives,
biome/tsconfig, the mock-backend split pattern). Shipped: all 5 theme token
files ported from `02_AIEC_Design_System.md` (`src/frontend/src/styles/
tokens/`), a role→theme map and `ThemeProvider` for the 9 roles,
`react-i18next` with real EN/MR/HI translations (the old app only had
inline EN/HI, no Marathi), 18 shared AIEC components (`KeyringGate`,
`CustodyLine`, `EvidenceCapture`, `VerificationResult`+`AppealPath`,
`TripleKeyPanel`, `MoneyMeter`, `EntityCard`/`EntityTimeline`,
`ContextSheet`, `AlertCard`, `OfflineQueue`, `SafetyOverride`, `DemoRibbon`,
`RoleSwitcher`, `LanguageSwitch`, `SLAIndicator`, `NextAction`,
`LifecyclePin`, `ProgressRing`), mock data + React Query hooks mirroring
`lib/useCanister.ts`'s call shape, and three complete role apps — Customer
(dashboard/shaft-readiness/handover), Technician (SOP step/evidence
capture/rejection+appeal), Admin (map/alert queue) — matching the approved
canvas. `pnpm typecheck`/`pnpm check`/`pnpm build` all pass clean; smoke-
tested in a real browser (Playwright) against all three roles plus an
unimplemented-role placeholder — correct theme, copy, and layout confirmed
by screenshot. The other 6 roles show a named "coming in a later round"
placeholder in the RoleSwitcher rather than a blank screen or 404.
Figma was connected mid-session but the account holds a View-only seat
(likely blocks file creation) and no AIEC Figma file exists yet — skipped
per human confirmation, revisit only if asked. Anek/Tiro fonts load via a
Google Fonts `<link>` for now (self-hosting was flagged, not decided).
`code-standards.md`'s no-literal-tokens rule is not yet lint-enforced in
this codebase (flagged as a gap, not silently accepted).

**2026-09-09 (expansion, still pre-approval)** — Added the QC Inspector role
as production code: `pages/aiec/qc/index.tsx` (Slate theme, judicial
variant), matching `QC.dc.html`. The 18-item/8-group checklist is real —
group names and item vocabulary are sourced verbatim from PRD §14.1's table,
though that table names only 8 group-level topics, not 18 discrete items, so
the exact merge into 18 items is an inference, logged as
`current-issues.md` G26 (`[SOURCE/INFERENCE]`, CONFIGURATION REQUIRED — needs
a human decision on the authoritative roster before this becomes the real
inspection form). Implements Law VII exception 1 precisely: PASS/CONDITIONAL/
FAIL render as three identically sized, weighted and coloured buttons — no
green/red anywhere — with only a neutral grayscale ring marking the current
selection. A photo (reusing `EvidenceCapture`) is mandatory on every item; a
note is mandatory unless PASS, enforced by disabling "Next item" until
satisfied. Ends in a summary (rework list for any non-PASS item, all sourced
group/item text) and a sign-and-submit step, routing to either a "shaft
cleared" or "rework list sent, re-inspection auto-booked" outcome — both
copy lines paraphrase PRD §14.1 directly. Earnings line uses the PRD's exact
sourced figures (₹450 report, +₹150 confirmed-defect bonus). SOS
(`SafetyOverride`) is present throughout per spec 17's "permanently present"
mobile requirement. `pnpm typecheck`/`pnpm check`/`pnpm build` all clean;
smoke-tested in a real browser through both branches — a FAIL with a
required note blocking progression until filled, and a full 18-item
all-PASS run — confirming the note-gate and both outcome screens render
correctly. 6 of 9 roles now real code (Rider, Sales Desk, Customer, QC,
Technician, Admin); 3 remain canvas-only (Supplier, Candidate, Owner).

**2026-09-08 (expansion, still pre-approval)** — Added the Sales Desk role as
production code: `pages/aiec/sales-desk/index.tsx` (Command theme, light
variant — no accent fill by design; hue reserved for the one thing that earns
it, the hard margin wall), matching `SalesDesk.dc.html`. The margin bar is a
real Radix `Slider` bounded by `min={marginWallPrice}` so the 20% floor (NN2,
spec 13) is physically un-draggable in the UI — not a substitute for the
required server-side `assertMarginFloor`, but it matches spec 13's own
requirement that "the floor is never a field the operator can type past."
Live margin % is back-solved from the sourced 20%-floor price (cost = 0.8 ×
wall price), not an invented pricing formula — caught and fixed a real bug
here during smoke testing where the formula was inverted and produced
negative margins. `useSendCounter` appends a new immutable quote version
optimistically, mirroring `services/pricing/versions.ts`'s "every prior
version is immutable once superseded" shape at the mock layer. Deliberately
did NOT reuse the canvas's literal lifecycle-ramp hex values for the bar's
fill/wall (Reserved Spectrum rule: "pins own [lifecycle hues]; controls never
do") — used `destructive` for the wall and a neutral ink tone for the fill
instead. `pnpm typecheck`/`pnpm check`/`pnpm build` clean; smoke-tested at
desktop (1100px) and mobile (390px) widths, including dragging the slider
past the wall (confirmed it stops exactly at ₹6,00,000/20%) and the counter-
send flow. 5 of 9 roles now real code (Rider, Sales Desk, Customer,
Technician, Admin); 4 remain canvas-only (QC, Supplier, Candidate, Owner).

**2026-09-08 (expansion, still pre-approval)** — Added the Rider role as
production code, per continued human direction to keep expanding the coded
build: `pages/aiec/rider/index.tsx` (Sunlight theme, AAA field contrast, no
`micro` text), matching `Rider.dc.html`. Money strip (today's earnings ·
lead count · distance), a map placeholder reusing `LifecyclePin` at map-pin
scale for own-captured leads (grey "new"/blue "sales"/orange "transit" —
these map 1:1 onto the existing 8-hue lifecycle ramp and its shapes, so no
new colour was invented for the canvas's own-captured-pin palette), opportunity
heat zones drawn from the theme's own accent token (not the canvas's literal
green/pink), a live-position dot reusing the theme's accent/focus token
(the canvas's literal blue dot had no corresponding design-system token —
flagged, not silently copied as a hex literal), the CAPTURE button and
₹40/lead flow wired to a new `useCaptureLead` mutation that live-updates
today's earnings and lead count, and a 4-item bottom nav (Map/Leads/Earnings/
More), fully trilingual including the nav labels (Rider is the Marathi-default
role per DS §0's own framing — nav labels were caught and localized rather
than left as English literals). `roles.ts` flips `rider.implemented` to
`true`; `App.tsx` wires the lazy route. `pnpm typecheck`/`pnpm check`/
`pnpm build` all pass clean; smoke-tested in a real browser at phone (390px)
and tablet (834px) widths, including the capture flow and an EN→MR language
switch mid-session — all correct. 4 of 9 roles now real code (Rider,
Customer, Technician, Admin); 5 remain canvas-only (Sales Desk, QC, Supplier,
Candidate, Owner).

**2026-09-07 (expansion, still pre-approval)** — Added 4 more artboards per
human direction to keep expanding the prototype rather than approve-and-move-on
yet: `EvidenceRejection` (VerificationResult fail + AppealPath, the "most
emotionally consequential card in the app" per UX Arch 3.7/3.8 — was missing
from the first pass), `Handover` (10 trial runs, triple signature with
liveness, Gate 5 disclosed), `ShaftReadiness` (10-item checklist + guest
contractor link), `AccessibilityVariants` (Law 7's high-contrast and night
variants, shown side by side on one Slate screen). Extended `Trilingual` with
a Technician safety-line section (EN/MR/HI) since Technician is the
Marathi-default, highest-exposure role and wasn't covered trilingually yet.
19 artboards total now.

---

## Feature spec status

| # | Spec | Status | Notes |
|---|---|---|---|
| 01 | design-tokens-and-themes | SPEC_READY | |
| 02 | status-grammar-and-keyring | SPEC_READY | everything depends on these |
| 03 | entity-id-service | SPEC_READY | AIEC-001 |
| 04 | event-spine-and-audit | SPEC_READY | |
| 05 | i18n-trilingual | SPEC_READY | |
| 06 | auth-rbac-object-authorization | SPEC_READY | |
| 07 | demo-tenant-isolation | SPEC_READY | AIEC-002 |
| 08 | evidence-capture | SPEC_READY | AIEC-003 |
| 09 | offline-queue-and-sync | SPEC_READY | AIEC-004 |
| 10 | verification-result-and-appeal | SPEC_READY | |
| 11 | rider-lead-capture | SPEC_READY | AIEC-005 |
| 12 | ai-sales-and-lead-scoring | SPEC_READY | AIEC-006 |
| 13 | pricing-and-margin-floor | SPEC_READY | AIEC-007, NN2 |
| 14 | quote-and-negotiation | SPEC_READY | |
| 15 | agreement-esign-and-token | SPEC_READY | AIEC-008, GATE 1 |
| 16 | shaft-readiness | SPEC_READY | AIEC-009 |
| 17 | qc-clearance | SPEC_READY | AIEC-010, GATE 2 |
| 18 | bom-and-phase-sealed-kits | SPEC_READY | |
| 19 | supplier-allocation-and-sealing | SPEC_READY | AIEC-019 |
| 20 | container-iot-and-tracking | SPEC_READY | AIEC-011 |
| 21 | ninety-percent-payment | SPEC_READY | GATE 3 |
| 22 | triple-key-unlock | SPEC_READY | AIEC-012 |
| 23 | technician-jobs-and-task-card | SPEC_READY | |
| 24 | sop-engine | SPEC_READY | AIEC-013, GATE 4 |
| 25 | wallet-rewards-and-budget-cap | SPEC_READY | AIEC-014 |
| 26 | sla-and-escalation-ladder | SPEC_READY | |
| 27 | handover | SPEC_READY | AIEC-015 |
| 28 | customer-portal | SPEC_READY | |
| 29 | noc-and-final-payment | SPEC_READY | GATE 5 |
| 30 | amc | SPEC_READY | |
| 31 | exception-playbook | SPEC_READY | |
| 32 | notifications | SPEC_READY | AIEC-018 |
| 33 | admin-console-and-alert-queue | SPEC_READY | AIEC-016 |
| 34 | owner-dashboard-and-sei | SPEC_READY | AIEC-017 |
| 35 | analytics-and-observability | SPEC_READY | AIEC-020 |
| 36 | production-hardening | SPEC_READY | |

## Completed

None.

## In progress

None.

## Next up

`01-design-tokens-and-themes`, then `02-status-grammar-and-keyring`. Do not skip ahead to a screen.

## Open questions blocking work

See `current-issues.md`. Five awaiting a human answer are seeded in `decision-log.md`. The two that block soonest:

1. Is "Pending" permitted as a money-state label while forbidden as a lifecycle status? Blocks spec 02 copy and spec 25.
2. Sunlight accent — Design System value over the PRD's stated hue? Blocks spec 01.

## Architecture decisions — with the why

| Date | Decision | Why | Supersedes |
|---|---|---|---|
| Pack v1 | Simple modular monolith, not services | Five payment gates are business complexity; they do not justify five services. PRD §48.5 leaves the stack open. | — |
| Pack v1 | One `architecture.md`, no separate simple-architecture file | Two architecture files invite contradiction. | — |
| Pack v1 | Demo is a separate schema, not a boolean flag | PRD §6.2: a flag alone is a single point of failure for any query that forgets to filter it. | — |
| Pack v1 | Feature specs are the interim stand-in for UX Arch Part 5 | Part 5 does not exist. If it arrives, it outranks these specs. | — |
| Pack v1 | Stricter of PRD 8px / DS 16px edge dead-zone applies | Never weaken; the stricter value satisfies both. | — |

## Session notes

- Pack generated from PRD (48 sections), UX Architecture (Parts 0–3), Design System (Parts 0–11).
- UX Architecture Parts 4, 5 and 7 do not exist. Logged as an open dependency in `current-issues.md`.
- Six source conflicts and eighteen gaps logged. None resolved by inference.
- **2026-09-07** — All three source documents received and installed at repo root. C1, C2, C3, C5, C6 resolved directly from source text (see `decision-log.md`); C4/Q3 and Q4 remain genuinely open (interim defaults recorded, neither blocks frontend work). New item logged: repo's existing Motoko/ICP + React stack vs. the pack's assumed Next.js/Postgres default (`current-issues.md` G21) — deferred, doesn't block frontend-only work.
- **2026-09-07** — Per explicit user direction: building the `FRONTEND_REVIEW_GATE` clickable-prototype checklist directly (all 9 roles, 5 themes+4 variants, full state/lifecycle matrix, 3 languages, 5 breakpoints) rather than sequencing through specs 01→36 one slice at a time first. This is a deliberate, human-directed compression of the build order for the prototype phase only — recorded here rather than silently diverging from `ai-workflow-rules.md`'s default one-spec-per-session sequencing.
