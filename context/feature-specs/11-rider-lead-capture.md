# 11 — Rider Lead Capture

## Goal
A rider on a bike, helmet on, in Pune sun, captures a ready shaft in eleven
seconds — because at fifteen seconds riders stop capturing.

## Source
PRD §8, §5.1 Rider, §29.1 · UX Arch Part 0.9, §2.1 · backlog **AIEC-005**.
Provenance: **[SOURCE]**.

## Scope
Ride Map home; Capture flow (shaft photo, building photo, contact); My Leads;
Coverage; Earnings; Leaderboard; Schedule. The duplicate-capture radius block. The
`LEAD` state machine.

## Out of scope
Lead scoring (spec 12). Any customer contact. Commission payout mechanics (spec
25) — this slice shows the rider's own wallet projection only.

## Actors and authorization
Rider. **Own leads only; own earnings; anonymized city leaderboard.** A rider
cannot edit or delete a submitted lead's evidence, and cannot see another rider's
commission detail.

## Dependencies
01-10.

## Design decisions
Theme `Sunlight`. Home is the **map** (Law 2), not a list. **72dp primary
controls, 22pt-equivalent minimum text, one action per screen, voice input on
every correction field** — Marathi-first, low-literacy usability. Luminance
carries the design; in sunlight, lightness contrast survives and hue contrast
does not. **The one thing that breaks this role: a required field in confirm.**

## States and transitions
`LEAD`: New → Scored → Contacted → Qualified → Quoted → Won/Lost. **[PRD §29.1]**

## Business rules and invariants
- **Capture within the configured radius of an existing pin is blocked, not merely
  warned** (source states 50m; the value is configuration, the block is not). The
  first capture holds the commission. **[PRD §30 #2]**
- **Mock-location capture → instant suspension, all pending credits frozen,
  admin alert.** **[PRD §30 #1]**
- Law 5: Task Card before acceptance; **declining is free and unpenalised.**
- Law 2: map home with the universal legend; `List` is a secondary toggle.
- Evidence rules from spec 08 apply in full.

## Requirements by surface
- **UI:** map home, capture, confirm, my leads, coverage, earnings, leaderboard,
  schedule — every one with loading, empty, error, blocked, permission-denied,
  offline, syncing and stale states
- **Mobile:** one-handed, gloved, helmet on; nothing critical within the safe
  band; voice input first-class, **not a fallback**
- **Offline:** full offline capture; photos and GPS queue; wallet shows syncing
- **Evidence:** camera never closes between the shots; binding chips shown
- **API:** `POST /leads` with idempotency key; `GET /leads/mine`
- **Data:** `LEAD` per PRD §37; capture GPS and timestamp immutable
- **Audit:** capture attempt, duplicate block, suspension
- **Idempotency:** offline replay cannot create a second `LEAD`
- **Localization:** Marathi default; Indian number formatting in earnings
- **Error handling:** a blocked duplicate explains *which* pin blocked it and
  that the first capture holds the commission

## Implementation
`app/(rider)/`, `services/leads/`, reuse `EvidenceCapture`, `MoneyMeter`,
`MapEntity`, `ContextSheet`.

## Time budget
**Lead capture, 3 photos plus confirm: 11 second target, 15 second failure.**
Measured on a ₹8,000 Android at 360px on a throttled connection. Camera cold
start ≤800ms. This budget is a pass condition for the slice.

## Verification checklist
- [ ] Capture completes in ≤11s on the target device; ≥15s fails the slice
- [ ] Confirm screen has **no required field** that the capture did not already
      supply
- [ ] Voice input works on every correction field, in Marathi
- [ ] **NEGATIVE:** a capture inside the configured radius of an existing pin is
      **blocked**, and
      the commission stays with the first capture
- [ ] **NEGATIVE:** a rider cannot read another rider's commission detail
- [ ] **NEGATIVE:** a rider cannot edit or delete submitted evidence
- [ ] **NEGATIVE:** a mock-location capture suspends the account and freezes
      pending credits
- [ ] Full offline capture and later sync, exactly once
- [ ] Falsification test 6: usable in gloves, in glare
- [ ] DoD §44 items for a field module all pass
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 2 → map home → Ride Map → `app/(rider)/` → map-home test. Time budget →
11s/15s → capture flow → performance test on target device. PRD §30 #1, #2 →
exception behaviour → duplicate and mock-location negative tests.
