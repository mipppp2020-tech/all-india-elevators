# 19 — Supplier Allocation and Container Sealing

## Goal
Orders go to the supplier the system ranks highest, not the one with the
relationship — and the supplier gets paid on delivery instead of on 90-day
credit.

## Source
PRD §15, §16.2, §29.6 · UX Arch §2.5 · backlog **AIEC-019**. Provenance:
**[SOURCE]**; the concentration cap **[RECOMMENDED IMPLEMENTATION — §15.7]**.

## Scope
Supplier onboarding (KYC/GST, catalogue, capacity, bank); the weighted allocation
ranking; the acceptance window with cascade to the next-ranked supplier; kit
packing; container loading, photo and digital seal; IoT arming; performance
rating; penalties and bonuses; settlement.

## Out of scope
Container telemetry and transit (spec 20). The unlock (spec 22). BOM and kit
definition (spec 18).

## Actors and authorization
Supplier sees **only their own** order board, container fleet, and payment and
performance history. **No approval rights over pricing or allocation** — the
system ranks, relationships do not. No visibility into other suppliers' data or
into customer pricing beyond what fulfilment requires.

## Dependencies
01-18.

## Design decisions
Theme `Command, warehouse variant`. Home is the **order board**; the primary
object is the order card **with its pay date**. Commercial, exact voice — dates
and amounts up front. **The one thing that breaks this role: packing that needs
a keyboard.**

## States and transitions
Allocation: ranked → offered → accepted, or window expires → cascades to the next
supplier. Container: Packing → sealed and IoT armed → dispatched (spec 20 takes
it from there). **[PRD §15.2, §17.2]**

## Business rules and invariants
- **Allocation is a weighted score** over price, lead time, quality rating,
  distance to site, current capacity and past on-time percentage. Weights are
  configuration.
- **The top-ranked supplier gets a bounded acceptance window before the order
  cascades to the next.**
- **Allocation fires only after QC clearance** — Gate 2.
- **Supplier is paid the full invoice the same day the customer's 90% clears**,
  not on credit. The source calls this the single most persuasive argument for
  supplier onboarding, and it costs the company nothing because the customer's
  money arrives first.
- Early delivery earns a bonus; late delivery incurs a daily penalty with a cap;
  material rejected at QC is replaced at supplier cost. All configuration.
- **[RECOMMENDED IMPLEMENTATION]** Concentration risk: a minimum number of active
  suppliers per category and a cap on any single supplier's allocation share.
  The source states this as a risk-mitigation recommendation, **not with the
  force of the 20% margin floor** — do not implement it as a hard gate.

## Requirements by surface
- **UI:** order board, kit packing, container loading, live fleet map, payments,
  performance rating
- **Mobile:** warehouse tablet, office desktop and a driver's phone are all in
  scope; **packing must be completable without a keyboard** — scan and tap
- **Offline:** secondary; loading evidence queues like any capture
- **Evidence:** every kit scanned into the container, a loaded-container photo,
  then the digital seal
- **API:** `POST /allocations/:id/accept`, `POST /containers/:id/seal`
- **Data:** `SUPP`, `CONT` with `seal_hash`; allocation score inputs stored with
  the decision
- **Audit:** every allocation decision with its score breakdown; every seal
- **Idempotency:** a replayed accept does not double-allocate
- **Localization:** supplier surfaces in three languages
- **Error handling:** a declined or expired offer explains the cascade

## Time budget

No stated screen budget. One source-stated business clock applies: the
top-ranked supplier gets a **4-hour acceptance window** before the order
cascades to the next-ranked supplier. **[SOURCE — PRD §15.2]**

## Verification checklist
- [ ] Ranking reproduces the same order for the same inputs, and the score
      breakdown is stored with the decision
- [ ] The acceptance window expires and cascades to the next-ranked supplier
- [ ] Packing completes end to end with **no keyboard input**
- [ ] Sealing arms the IoT array and records the seal hash
- [ ] **NEGATIVE:** allocation cannot fire before QC clearance
- [ ] **NEGATIVE:** a supplier cannot read another supplier's orders, containers
      or payments
- [ ] **NEGATIVE:** a supplier cannot influence their own ranking inputs
- [ ] **NEGATIVE:** the concentration cap is a **flag**, not a hard block, and is
      clearly marked as a recommendation in code and config
- [ ] DoD §44: RBAC complete, audit complete, state transition complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §15.2 → system-ranked allocation → weighted score → `services/supplier/` →
determinism and cross-supplier read tests. §15.5 → paid on delivery → settlement
trigger → same-day-settlement test.
