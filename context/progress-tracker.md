# 6 — Progress Tracker

The only file that changes constantly. Update after every meaningful change.

**Statuses:** `NOT_STARTED · SPEC_READY · IN_PROGRESS · VERIFYING · BLOCKED · FRONTEND_REVIEW · APPROVED · COMPLETE`

---

## Current phase

`Phase 0 — Substrate` (maps to PRD §45 Phase 0 + Phase 1 substrate)

## Current goal

Stand up the design-token system and the status/gate primitives that every other slice is assembled from — DS §11 build order, stages 1–5 — then the ID service and Event Spine.

## Frontend gate

`FRONTEND_REVIEW_GATE: NOT REACHED`
`FRONTEND_BASELINE_V1: NOT RECORDED`

Criteria: `frontend-review.md`. Do not begin contracts, database or backend work before this gate passes.

**Note on the existing frontend.** `src/frontend/src/pages/**` (Admin/Client/
Technician/Compliance/OEM, plus mock data) predates this pack and was not
built through this methodology or against these sources — it is real,
working UI, but it is not `FRONTEND_BASELINE_V1` and its job-lifecycle model
does not match the PRD/DS state machines. Tracked as `current-issues.md` S1,
a sequencing decision, not a PRD gap. Spec 01 does not touch it (out of
scope: "any component, any screen").

---

## Feature spec status

| # | Spec | Status | Notes |
|---|---|---|---|
| 01 | design-tokens-and-themes | VERIFYING | Implemented 2026-09-07; see iteration-log.md ITER-001. Three checklist items open — see below |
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

None shipped as `COMPLETE` yet — spec 01 is `VERIFYING` (see below).

## In progress

None.

## Next up

Close out spec 01's three open checklist items (human input needed — see
below), then `02-status-grammar-and-keyring`. Do not skip ahead to a screen.

## Open questions blocking work

See `current-issues.md`. Q1 and Q2 (below) are now resolved in
`decision-log.md`, from the source documents supplied this session. Three
new items surfaced during spec 01 and are what actually blocks next:

1. **`current-issues.md` C7** (High) — three [SOURCE] DS §2.2 hex values do
   not meet DS §2.3's own stated contrast ratio for that pair (Sunlight
   `ink-2`, Sunlight `accent-ink` on `accent`, Slate default `safety`/SOS).
   Measured in `context/token-contrast-report.md`. Needs a design decision:
   which wins, the named hex or the stated ratio.
2. **`current-issues.md` G21** (Configuration) — high-contrast/night variant
   palettes for all 5 themes are this repo's own recommended values (DS
   mandates the variants exist but gives hex only for the 5 defaults).
   Needs design sign-off.
3. **`current-issues.md` S1/S2** (sequencing) — the pre-existing frontend's
   job-lifecycle model doesn't match the PRD/DS state machines, and the
   token-literal lint rule can't be a hard whole-tree gate until that's
   reconciled. Needs a call on retrofit timing.

~~1. Is "Pending" permitted as a money-state label while forbidden as a
lifecycle status? Blocks spec 02 copy and spec 25.~~ Resolved — see
`decision-log.md`.
~~2. Sunlight accent — Design System value over the PRD's stated hue? Blocks
spec 01.~~ Resolved — see `decision-log.md`.

## Architecture decisions — with the why

| Date | Decision | Why | Supersedes |
|---|---|---|---|
| Pack v1 | Simple modular monolith, not services | Five payment gates are business complexity; they do not justify five services. PRD §48.5 leaves the stack open. | — |
| Pack v1 | One `architecture.md`, no separate simple-architecture file | Two architecture files invite contradiction. | — |
| Pack v1 | Demo is a separate schema, not a boolean flag | PRD §6.2: a flag alone is a single point of failure for any query that forgets to filter it. | — |
| Pack v1 | Feature specs are the interim stand-in for UX Arch Part 5 | Part 5 does not exist. If it arrives, it outranks these specs. | — |
| Pack v1 | Stricter of PRD 8px / DS 16px edge dead-zone applies | Never weaken; the stricter value satisfies both. | — |
| 2026-09-07 | Stack is ICP/Motoko + Vite/React (this repo's existing build), not Next.js/Postgres/Prisma | Repo predates the pack with a working build; PRD §48.5 leaves the stack open | Pack v1's stack line in `architecture.md` |

## Session notes

- Pack generated from PRD (48 sections), UX Architecture (Parts 0–3), Design System (Parts 0–11).
- UX Architecture Parts 4, 5 and 7 do not exist. Logged as an open dependency in `current-issues.md`.
- Six source conflicts and eighteen gaps logged. None resolved by inference.
- **2026-09-07 — pack installed into an existing repo.** The three source documents (`AIEC_Platform_Master_PRD.md`, `01_AIEC_UX_Architecture.md`, `02_AIEC_Design_System.md`) were supplied this session and placed at the repo root per the pack's own install instructions. Verified: UX Architecture confirmed to contain only Parts 0-3 (Parts 4/5/7 genuinely absent, as `current-issues.md` D1-D3 already assumed). Spec 01 (`design-tokens-and-themes`) implemented; see `iteration-log.md` ITER-001 for scope, files touched and verification detail.
