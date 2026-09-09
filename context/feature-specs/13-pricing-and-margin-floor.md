# 13 — Pricing and the Margin Floor

## Goal
The 20% margin floor is a number the system cannot write below — not a warning,
not a permission, not a policy document.

## Source
PRD §10, §4.3 NN2, §37 Quote · backlog **AIEC-007**. Provenance: **[SOURCE]**;
the price-change ledger **[RECOMMENDED IMPLEMENTATION — §10.4]**.

## Scope
The cost ladder; list markup; the bot's discount ceiling; the market sanity
check; `assertMarginFloor`; the Owner override with a mandatory written reason;
price versioning; the immutable price-change ledger.

## Out of scope
The quote document and negotiation conversation (spec 14). Discount approval UI
beyond the pricing service's contract.

## Actors and authorization
Sales bot within its ceiling · Sales Desk in the 20-30% band · **Owner alone
below 20%**, written reason, permanently logged. **Admin cannot approve below
20% unilaterally.**

## Dependencies
01-12.

## Design decisions
`pricing-policy.md` is authoritative. **Every figure is versioned rate-card
configuration.** The list markup is deliberately inflated so the customer
experiences winning a negotiation, and the **market sanity check** reduces the
starting markup automatically when list price exceeds the zone's 90th-percentile
competitor quote — *"fake discounts on a fake price only work once."*

## States and transitions
`QUOT`: Draft → Sent → (new version on negotiation) → Won/Rejected. **Every prior
version is immutable once superseded.** **[PRD §29.2]**

## Business rules and invariants
- **NN2: the margin floor is code, not policy.** A **server-side numeric
  constraint** on the pricing and negotiation services, never a client-side or
  UI-level validation.
- The bot may never emit a number below its ceiling — a hard stop at code level.
- **The floor's value is configuration; the floor's existence is not.**
- An Owner override without a written reason is **rejected**.
- Cost inputs (supplier rate card, steel/copper index) are versioned; a quote
  records the input versions it was priced against.
- Money is integer minor units; currency precision preserved on every change.

## Requirements by surface
- **UI:** the Sales Desk margin bar shows the band and the floor; the floor is
  never a field the operator can type past
- **API:** `POST /quotes` and `POST /quotes/:id/versions` both call
  `assertMarginFloor` before the write; `POST /quotes/:id/override` is Owner-only
  and requires a reason
- **Data:** append-only price-change ledger keyed to `QUOT` and actor
- **Audit:** every price change with actor, prior value, resulting margin, and
  the policy version in force
- **Idempotency:** a repeated version write does not create two versions
- **Localization:** quotation documents render in the customer's language
- **Error handling:** a rejected price returns the floor, the requested margin,
  and **who can approve it** — a `KeyringGate`, not a validation message

## Implementation
`services/pricing/` — `cost-ladder.ts`, `margin.ts`, `versions.ts`,
`change-ledger.ts`; `services/policy/margin.ts`.

## Time budget
Quote generation contributes to the 9-minute lead-to-quotation budget.

## Verification checklist
- [ ] Margin computes correctly across the whole ladder from base cost to floor
- [ ] The market sanity check reduces the starting markup when triggered
- [ ] Every price change appears in the immutable ledger with its actor
- [ ] **NEGATIVE: a sub-20% price is rejected server-side even when the client is
      fully compromised** — tested by calling the API directly, bypassing the UI
- [ ] **NEGATIVE:** the bot cannot emit a number below its discount ceiling
- [ ] **NEGATIVE:** an Admin cannot approve a sub-20% margin
- [ ] **NEGATIVE:** an Owner override without a written reason is rejected
- [ ] **NEGATIVE:** a superseded quote version cannot be edited
- [ ] **NEGATIVE:** no pricing literal exists in application code
- [ ] DoD §44: backend complete (server-side enforcement, not client validation),
      RBAC complete, audit complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
NN2 / REQ-NN2 → margin floor is code → server-side numeric constraint →
`services/pricing/` + `services/policy/margin.ts` → margin-floor bypass-attempt
test.
