# 25 — Wallet, Rewards and the Budget Cap

## Goal
Money lands within three seconds of the work that earned it, states what it is
and what it means, traces back to the photograph that produced it, and never
exceeds the job's margin budget.

## Source
PRD §13.3, §21, §22, §15.6, §4.1 Law 4 · UX Arch Law VI, §3.9 · backlog
**AIEC-014**. Provenance: **[SOURCE]**; all amounts illustrative.

## Scope
The `WLET` ledger; Pending and Cleared; the Friday payout; penalties;
performance, streak and referral rewards; the Gamification Budget Cap with
non-cash substitution; `MoneyFeedback` and `MoneyMeter`; the role projections;
zero-wastage and shortfall reconciliation outcomes.

## Out of scope
Payment provider payout rails (adapter). SOP verification (spec 24). Supplier
settlement (spec 19).

## Actors and authorization
Rider, Technician, QC see **their own wallet only**. Admin sees Money Control.
**A customer never sees any worker's money.**

## Dependencies
01-24. **Blocked on Q1 in `decision-log.md`** — whether "Pending" may be shown
as the money-state label.

## Design decisions
**Law VI: money is never a bare number.** Four parts, always:

```
amount
state          (pending / cleared / held / deducted)
cause          (what verified, and when)
consequence    (when it clears, what it opened)
```

`MoneyFeedback` lands **within three seconds** of the verified act, is
**interruptible and non-blocking** — a technician must be able to start the next
step mid-coin. `MoneyMeter` is **chrome, not a page**: it is required on every
field screen and shows today, week, pending versus cleared, and the distance to
the next threshold.

**Role projections:** Rider — today's earnings and pending conversions.
Technician — pending, cleared, Friday countdown. QC — inspection fees and
accuracy bonus. Customer — **savings, never costs**. Supplier — payment date.
Owner — margin.

## States and transitions
`WLET`: Pending → Cleared, or → Deducted for a penalty. **[PRD §29.12 adjacent]**

## Business rules and invariants
- **Credits land in Pending and clear on QC or AI verification. Cleared pays out
  every Friday. Penalties deduct from Pending first, then Cleared.**
- **Every ledger line carries its `WLET` ID and taps through to the evidence that
  earned it.**
- **Gamification Budget Cap:** computed at deal-won time as a percentage of that
  job's gross margin. **The system refuses to issue credits beyond it and
  substitutes non-cash rewards — badges, rank, priority job access — surfaced to
  the worker, never silently blocked.**
- **Ledger classification: conversion commissions and completion bonuses are
  direct cost of sale. Only streaks, leaderboard, target and wastage bonuses
  count against the discretionary cap.** Getting this wrong makes gamification
  spend look uncontrolled to an auditor.
- **NN4: no time or early-completion bonus reaches a safety-critical step.**
- **Penalties get the same four-part structure and an appeal.** A silent
  deduction is the fastest way to lose a technician.
- **Money is integer minor units.** Indian grouping at the presentation edge, in
  all three languages. Tabular figures with locked line-height so a credit
  animation never shifts its row.
- All amounts are rate-card configuration, versioned and non-retroactive.

## Requirements by surface
- **UI:** `MoneyFeedback`, `MoneyMeter`, ledger with evidence tap-through
- **Mobile:** coin motion 700ms with sound and haptic; reduced-motion twin is a
  static chip fading in over 120ms **with the haptic still firing**
- **Offline:** credits show a syncing state; nothing is lost
- **API:** `POST /wallet/credit` (system only), `GET /wallet/mine`
- **Data:** `WLET` append-only; cap computed and stored per job
- **Audit:** every line is itself an audit record, traceable to its evidence
- **Idempotency:** a replayed verification cannot double-credit
- **Localization:** all money copy in three languages
- **Error handling:** a penalty always states its reason and offers its appeal

## Time budget
**Credit lands within 3 seconds of the verified act.**

## Verification checklist
- [ ] Every ledger line taps through to the evidence that earned it
- [ ] Cap computes at deal-won time and enforces correctly
- [ ] Non-cash substitution at the cap is **surfaced to the worker**
- [ ] Friday payout runs from Cleared only
- [ ] **NEGATIVE: credits beyond the cap are refused** — asserted on the ledger
- [ ] **NEGATIVE:** commissions and completion bonuses do **not** count against
      the discretionary cap; streaks, leaderboard, target and wastage bonuses do
- [ ] **NEGATIVE:** a safety-critical step cannot receive a time bonus
- [ ] **NEGATIVE:** a replayed verification does not double-credit
- [ ] **NEGATIVE:** a customer payload contains no worker money field
- [ ] **NEGATIVE:** no penalty is applied without a reason and an appeal
- [ ] **NEGATIVE:** no float arithmetic touches money
- [ ] DoD §44: audit complete, idempotency complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 4 / REQ-L4 → instant micro-credit with a hard cap → `WLET` ledger + cap
computation → `services/wallet/` → cap-enforcement and ledger-classification
tests. Law VI → money is never bare → four-part structure → `MoneyFeedback` →
structure test.
