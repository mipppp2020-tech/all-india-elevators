# 28 — Customer Portal

## Goal
A customer who spends 90% of this relationship waiting always knows exactly where
the project stands, who is holding it, and what happens next — without calling
anyone.

## Source
PRD §11, §29.4 · UX Arch §2.3, Part 0.3, Laws I, II, VII, IX · DS §2.2 Premium.
Provenance: **[SOURCE]**.

## Scope
C1 Dashboard with the gold progress ring; drawings release (post Gate 2),
versioned and watermarked with the `LIFT` ID; agreement view; container and
material tracking; installation progress; support bot; the full waiting-state
grammar across the journey.

## Out of scope
Shaft readiness (spec 16). Handover (spec 27). NOC and final payment (spec 29).
AMC (spec 30). The Electrical Inspectorate stage — **gap G4, source says it is
missing entirely and must be built as a customer-facing stage.**

## Actors and authorization
Customer. **Own project only.** Explicitly cannot see the technician's payment or
penalty data, other customers' data, or internal margin and cost data.

## Dependencies
01-27.

## Design decisions
Theme `Premium`. **The progress ring is the single element carrying the whole
relationship** — one number, one stage name, emotionally legible. Gold is pushed
toward brass so it reads as material rather than as a yellow highlight, and the
brighter gold is **reserved exclusively for the ring**.

**Never more than one primary action on screen at a time** — that is the one
thing that breaks this role.

**Latency here is measured in days, so the waiting state is the product.** Every
stage carries a `CustodyLine`: who, what, by when, and what happens otherwise.

`NextAction.none` matters most here: *"Nothing needed from you today. Your
technician is on Step 9 of 24."* is a complete and valuable answer, and it is the
answer that prevents a support call.

## States and transitions
Reads the `LIFT` state machine (PRD §29.4). **This surface never mutates
lifecycle state.**

## Business rules and invariants
- **Law IX:** the customer sees **progress and evidence, not the technician's
  payment or penalty data.** Exposing a worker's earnings destroys their dignity
  and invites interference. Enforced by the visibility mask in the payload, not
  by the screen.
- **Drawings release only after QC clearance** — Gate 2 — explicitly to prevent
  rework from an unverified shaft. Versioned, watermarked with the `LIFT` ID.
- **Money is framed as savings, never costs**, on every customer surface.
- **"Pending" is not an acceptable status** anywhere here. Neither is
  "Processing", "In progress" or "Awaiting approval".
- The customer rates at handover; **a dispute triggers an independent
  re-inspection, not a unilateral refusal.**

## Requirements by surface
- **UI:** ring, timeline, drawings, agreement, tracking, progress, support —
  every state including loading, empty, error, blocked, permission-denied,
  offline, syncing and stale
- **Mobile:** works equally on a builder's office desktop and a site-visit tablet
- **Offline:** online-first with graceful degradation; a stale view is labelled
  stale, never silently empty
- **Evidence:** the customer sees installation evidence, not worker data
- **API:** `GET /projects/mine` — masked; `GET /drawings/:liftId` — gated
- **Data:** drawings versioned; watermark applied server-side
- **Audit:** every document download; every view of an evidence package
- **Idempotency:** not applicable to reads
- **Localization:** the full portal and every generated document in three
  languages; Indian number grouping
- **Error handling:** every failure states what is still safe

## Time budget
No stated screen budget. The ring must be comprehensible at a glance.

## Verification checklist
- [ ] The ring shows one number and one stage name, legible in a second
- [ ] Every waiting state renders a complete `CustodyLine`
- [ ] `NextAction.none` renders a reassuring, complete answer
- [ ] **NEGATIVE: no drawing is downloadable before QC clearance** — by any
      route, including a direct URL
- [ ] **NEGATIVE:** the customer payload contains **no** worker earnings,
      penalty, rating or level field
- [ ] **NEGATIVE:** the customer payload contains no internal margin or cost data
- [ ] **NEGATIVE:** a customer cannot read another customer's project
- [ ] **NEGATIVE:** no screen shows two primary actions
- [ ] **NEGATIVE:** no forbidden-lexicon string appears in any of three languages
- [ ] Falsification tests 1, 2 and 3 pass on every customer screen
- [ ] DoD §44: RBAC complete, localization complete, UI complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law IX → role boundaries in the component contract → visibility mask →
`app/(customer)/` → worker-data-absence test. GATE 2 → no clearance, no drawings
→ `assertQCCleared` on the drawings route → direct-URL negative test.
