# 33 — Admin Console and Alert Queue

## Goal
One person monitors a city by working exceptions, not operations — and gets from
alert to decision in ninety seconds.

## Source
PRD §31 (A1-A9), §5.1 Admin · UX Arch §2.8, §3.17, §3.22 · backlog **AIEC-016**.
Provenance: **[SOURCE]**; A8/A9 are thinly detailed in source.

## Scope
A1 Live City Map with lasso · A2 Alert/Exception Queue · A3 Role Monitors ·
A4 Approval Desk · A5 Money Control · A6 Analytics · A7 SOP and Rate
Configuration · A8 User Management · A9 Audit Log. Plus `GlobalSearch` and
`AlertCard`/`DecisionCard`.

## Out of scope
Owner dashboard and SEI (spec 34). The exception engine itself (spec 31). The
notification service (spec 32).

## Actors and authorization
Admin, city-wide. Override authority is **strictly bounded** to: evidence
disputes · suspensions and reinstatements · penalty waivers · emergency payouts ·
refunds and goodwill · margin overrides **within an Owner-gated band**.

## Dependencies
01-32.

## Design decisions
Theme `Command` — dark, dense, multi-panel, keyboard-driven, built for two or
three monitors, with a **cut-down mobile version limited to P0 and P1 only**.

**The console shows exceptions, not operations.** *"If the admin is watching
things go right, the automation has failed."* **The one thing that breaks this
role: healthy jobs in the queue.**

**`AlertCard` has a fixed four-block order — what happened · what the AI already
did · the evidence · the decision — because a 90-second median is impossible if
the layout moves between alert types.** Two to three one-tap decisions maximum.
**Evidence is side-by-side inline, never behind a modal — the modal is what costs
the 90 seconds.**

Priority is encoded **three ways at once**: position in the queue, a code P0-P4,
and colour. **Never colour alone.**

## States and transitions
Reads every module's state; mutates only through each module's own transition
functions. **This console never writes lifecycle state directly.**

## Business rules and invariants
- **Every decision requires a written reason before it commits**, and is written
  permanently to the Audit Log with the admin's ID and timestamp. **The admin is
  audited too.**
- **Admin cannot approve a margin below 20%** — it routes to Owner.
- **Admin cannot approve a container unlock with fewer than 3 keys. No override
  exists at any level.**
- **A7 change control:** every configuration edit is versioned, requires a
  reason, **takes effect only for jobs created after the change**, and never
  retroactively alters what a worker was promised. *"Changing the deal after work
  has started is the fastest way to destroy trust in a gig workforce."*
- **A5 red-flag automation** surfaces wallet anomalies, duplicate payment
  attempts, unusual penalty patterns and implausible earnings spikes.
- **Law 2:** the home is the live map; red pins pulse and everything else is
  calm; only red animates, and alert motion stops after two pulses.
- **Law 8:** 15+ Help opens on one `screen_id` in a week raises a P4 alert into
  this queue.

## Requirements by surface
- **UI:** all nine screens; `AlertCard` fixed order; lasso filter with instant
  multi-select and no apply button
- **Mobile:** P0 and P1 only
- **Offline:** not required for Admin
- **Evidence:** inline, side by side, never modal
- **API:** every approval endpoint requires a `reason` field; a missing reason is
  a rejection
- **Data:** append-only audit log; versioned configuration
- **Audit:** every admin action, including reads of sensitive evidence
- **Idempotency:** a double-tapped decision commits once
- **Localization:** Admin defaults to English, overridable
- **Error handling:** a queue that cannot load shows stale state with a banner,
  never an empty queue that implies all-clear

## Time budget
**Alert to decision: 90 second median.** This is the slice's pass condition and
it is measured, not estimated.

## Verification checklist
- [ ] Median alert-to-decision under 90 seconds on a realistic queue
- [ ] `AlertCard` block order is identical across every alert type
- [ ] Priority is encoded three ways; the queue is usable in greyscale
- [ ] A7 changes apply only to jobs created after the change
- [ ] **NEGATIVE: a decision without a written reason does not commit**
- [ ] **NEGATIVE:** an Admin cannot approve a sub-20% margin
- [ ] **NEGATIVE:** an Admin cannot force a container unlock
- [ ] **NEGATIVE:** an A7 change does not alter an in-flight job's terms
- [ ] **NEGATIVE:** healthy jobs do not appear in the queue
- [ ] **NEGATIVE:** evidence never opens in a modal
- [ ] DoD §44: RBAC complete, audit complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §31.2 → 90-second median → fixed-order `AlertCard` with inline evidence →
`app/(admin)/` → decision-latency measurement. §31.3 → the admin is audited too →
mandatory written reason → reason-absence negative test. §31.6 → non-retroactive
config → versioned catalogue → in-flight-job immutability test.
