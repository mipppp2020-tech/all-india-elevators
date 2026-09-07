# 23 — Technician Jobs and the Task Card

## Goal
A technician sees a four-line card before accepting anything, can decline it for
free, and knows where they stand from the moment they check in.

## Source
PRD §19, §5.1 Technician, §22, §29.9, §4.1 Law 5 · UX Arch §2.6 · DS §3.4.
Provenance: **[SOURCE]**.

## Scope
The New Worker onboarding funnel through to L1; Job Map home; job offer, accept
and decline; geofenced check-in and check-out; the daily routine schedule; level
progression L1-L4; ratings; training; `SafetyOverride` (SOS); Help.

## Out of scope
The SOP engine (spec 24). Wallet and rewards (spec 25). SLA escalation (spec 26).
Handover (spec 27).

## Actors and authorization
Technician sees **own job map, own SOP tree, own materials, own Money Meter, own
leaderboard and level, and training content — nothing else.** No approval rights
over their own work's certification.

## Dependencies
01-22.

## Design decisions
Theme `Slate`, **offline-first**. Home is **Today**; the primary object is **the
current step**. Voice is direct, respectful and specific — never accusatory.
Safety lines are always imperative. **The one thing that breaks this role: a
generic rejection.**

**`SafetyOverride` is permanent on every technician and QC screen, in the
reachable thumb zone, exempt from the one-dominant-action law — it does not
compete with the primary action, it outranks it.** Two-stage to prevent
pocket-fires, but the second stage is a **500ms hold, not a confirmation
dialog** — a person on a ladder cannot read a modal. Reserved safety red; no
other element in the product may use that value.

## States and transitions
Job: Offered → Accepted/Declined → In Progress → Complete/Reassigned.
**[PRD §29.9]**

## Business rules and invariants
- **Law 5: the four-line Task Card — location and distance, task, time estimate,
  money — before acceptance. ACCEPT and SKIP always both available.
  Declining is free and unpenalised.** Decline events are logged for
  supply-planning analytics and **never used to penalise the worker.**
- **Law 3:** the daily routine is pushed; the user does not decide what to do
  next. Screen grammar is directive, context, one response, subordinate
  alternatives.
- **Location tracking stops at check-out** — the service **structurally stops
  collecting and transmitting**, not merely displaying. **[§35.7]**
- New Worker funnel: **failing any one safety question is a rejection with no
  exceptions.**
- Level progression is system-computed; see gap G19 on any Admin override.
- **The customer never sees a technician's pay, penalties, rating or level.**

## Requirements by surface
- **UI:** job map, today, task card, materials, leaderboard, training, help; SOS
  permanently present
- **Mobile:** gloves, darkness, one hand, a cracked screen, 2G; landscape matters
  — a phone propped on a shaft ledge is usually sideways
- **Offline:** the full day's schedule and SOP tree cached at check-in
- **Evidence:** geofenced check-in
- **API:** `POST /jobs/:id/accept|decline`, `POST /jobs/:id/checkin|checkout`
- **Data:** `TECH`, `Job`; full SLA-status and level-progression history
- **Audit:** offers, accepts, declines, check-ins, check-outs, level changes
- **Idempotency:** a replayed accept does not create a second assignment
- **Localization:** Marathi default; voice option on every push
- **Error handling:** never generic; every blocked action names its lock and key

## Time budget
**Candidate to first job accepted: 48 hours.**

## Verification checklist
- [ ] The Task Card is the identical four-field component across rider,
      technician, QC and helper flows
- [ ] SOS is reachable in the thumb zone on every technician and QC screen, and
      fires on a 500ms hold with no modal
- [ ] The day's schedule and SOP tree render from cache with no network
- [ ] **NEGATIVE: declining produces no wallet, rating or ranking effect** —
      asserted on the data, not the UI
- [ ] **NEGATIVE: no GPS record exists for a technician with a timestamp after
      check-out**
- [ ] **NEGATIVE:** a technician cannot read another technician's rank data
      inside their own job view
- [ ] **NEGATIVE:** a customer payload contains no technician pay or penalty data
- [ ] **NEGATIVE:** failing one safety question in the funnel rejects, with no
      override
- [ ] Falsification test 6: usable in gloves, in a dark room
- [ ] DoD §44: offline complete, RBAC complete, localization complete, security
      reviewed
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 5 → task card, free decline → shared component + no-penalty rule →
`components/workflow/task-card.tsx` → decline-has-no-effect test.
REQ-LOC-STOP → tracking stops at check-out → location service →
post-checkout GPS-absence test.
