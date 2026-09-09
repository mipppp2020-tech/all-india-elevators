# 16 — Shaft Readiness

## Goal
The customer prepares the shaft in fourteen days, with a checklist they can
delegate, and knows at every moment who is holding the ball and what happens if
it slips.

## Source
PRD §11.1 stages 1-2, §29.4, §30 #5 · UX Arch Law II, §2.3 · backlog
**AIEC-009**. Provenance: **[SOURCE]**.

## Scope
The illustrated readiness checklist, each item with a camera button; the
"share with my contractor" **guest link with limited scope**; AI pre-check on
every upload; the reminder schedule; the 14-day SLA and its consequence.

## Out of scope
QC clearance (spec 17). Drawings release (spec 28). Token forfeiture logic —
**gap G9, `«TBD»`**.

## Actors and authorization
Customer, or a delegated contractor via a **limited-scope guest link**. The guest
link grants upload for this checklist only — nothing else on the project.

## Dependencies
01-15.

## Design decisions
Theme `Premium`. The **progress ring** is the single element carrying the whole
relationship. **Exactly one primary action at a time.** Roughly 90% of this
screen's lifetime is a waiting state, so the waiting state **is** the product:
every stage shows a `CustodyLine` — who, what, by when, and what happens
otherwise.

## States and transitions
Project: `ShaftReadiness` → `QCPending` on customer-marks-ready **or** when the
14-day SLA passes. **[PRD §29.4]**

## Business rules and invariants
- **Law II:** no status without custody, requirement, clock and consequence. The
  consequence here is stated up front and is real: **beyond the SLA window,
  material allocation releases to another customer and the schedule
  re-baselines.** Disclosed at day 0, not discovered at day 15.
- **The word "Pending" is not an acceptable status** anywhere on this surface.
- AI pre-check on every upload confirms it shows a shaft, the tape is legible,
  and the geotag is on site — framed as help, never as suspicion.
- Evidence rules from spec 08 apply to every checklist photo.
- Reminders fire on a configured schedule, not an invented one.

## Requirements by surface
- **UI:** checklist with per-item camera; progress ring; `CustodyLine` on every
  waiting state; empty state states why it is empty, whether that is good, and
  what will change it
- **Mobile:** usable on a site tablet and a builder's desktop
- **Offline:** the customer surface is online-first with graceful degradation;
  a queued upload still never loses a photo
- **Evidence:** camera-only, per NN1 — the guest link does not change this
- **API:** `POST /shaft-readiness/:liftId/items/:n`, guest-link issue and revoke
- **Data:** checklist state on `LIFT`; guest link scoped, expiring, revocable
- **Audit:** every upload, every reminder, the SLA lapse, guest-link issuance
- **Idempotency:** re-uploading the same item replaces it as a new `EVID`, never
  mutating the prior one
- **Localization:** checklist and reminders in three languages
- **Error handling:** a failed pre-check says exactly what to re-shoot

## Implementation
`app/(customer)/shaft-readiness/`, `services/shaft/`, guest-link tokens in
`services/auth/`.

## Time budget
No screen budget stated. The 14-day SLA is the business clock.

## Verification checklist
- [ ] The 14-day clock, its custodian and its consequence are visible from day 0
- [ ] The guest link works for a contractor with no account
- [ ] **NEGATIVE:** a guest link grants **nothing** beyond this checklist — no
      project data, no documents, no other customer's records
- [ ] **NEGATIVE:** a guest link cannot be reused after revocation or expiry
- [ ] **NEGATIVE:** no gallery path exists in the checklist camera
- [ ] **NEGATIVE:** no status on this surface is a bare word without custody,
      clock and consequence
- [ ] SLA lapse transitions the project and releases the material allocation
- [ ] DoD §44: state transition complete, RBAC complete, localization complete
- [ ] No TypeScript errors, no lint errors, build passes

## Open gap
`«TBD / PRODUCT DECISION REQUIRED»` — token forfeiture vs credit when the
customer disappears after the SLA lapses. A contractual term, not a numeric rule.
**Do not invent it.** Gap G9.

## Traceability
Law II → every wait has an owner → `CustodyLine` on every stage →
`app/(customer)/shaft-readiness/` → status-completeness negative test.
