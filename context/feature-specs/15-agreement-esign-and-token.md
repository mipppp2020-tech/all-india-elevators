# 15 — Agreement, eSign and Token — GATE 1

## Goal
No token, no agreement, no project. The signature and the token happen in one
flow, and eight things happen automatically when the money lands.

## Source
PRD §12, §9.5, §4.2 Gate 1, §29.3 · backlog **AIEC-008**. Provenance:
**[SOURCE]**; the saga implementation **[RECOMMENDED IMPLEMENTATION — §13.5]**.

## Scope
Agreement generation (Aadhaar-eSign/DSC compliant); three-language side-by-side
reading view; OTP verification; e-signature; **liveness selfie**; `AGMT` ID, PDF
lock and hash; the token payment screen opening **inside the same flow**; the
**8-action token cascade**.

## Out of scope
Payment provider selection (`«TBD»`, §48.2). Shaft readiness (spec 16). The
Electrical Inspectorate workflow — **gap G4, which the source states is missing
from the app design entirely**.

## Actors and authorization
Customer signs and pays. Sales cannot bypass the gate. **No override exists.**

## Dependencies
01-14.

## Design decisions
The token is collected **inside the signature flow**, not via a later payment
link — the source states this roughly doubles collection. **The NOC lever must be
explicitly disclosed in the agreement signed on day 0:** *"an undisclosed
document lever is a dispute; a disclosed one is a payment term."*

## States and transitions
`AGMT`: Draft → Awaiting Signature → Signed. Project enters `ShaftReadiness` on
the cascade. **[PRD §29.3, §29.4]**

## Business rules and invariants
- **GATE 1: `CUST`, `LIFT` and `AGMT` creation is transactionally dependent on
  token-payment success.** If the token does not succeed, **none of the three
  records exists** and no Shaft Readiness SOP is dispatched. **No override.**
- **The 8-action cascade [SOURCE — §9.5]:** create `CUST` and activate the
  account with the Premium theme · create `LIFT` · turn the map pin purple ·
  dispatch the Shaft Readiness SOP · auto-schedule QC for shaft-ready plus one
  day · notify the supplier and tentatively allocate material · credit the
  rider's conversion commission with a named push · create the AMC pre-enrolment.
- **The cascade is an idempotent, resumable saga**, not one synchronous
  transaction. A partial failure must never leave money moved with the gate's
  consequences unfired, or the reverse.
- **Liveness is required at the signature moment.** `pdf_hash`, `signed_at` and
  all signature evidence are immutable.
- The rider's conversion commission is **direct cost of sale**, not discretionary
  gamification spend. **[§13.3]**

## Requirements by surface
- **UI:** side-by-side three-language agreement view; one primary action; the
  token screen opens immediately in the same flow
- **Mobile:** works on a phone and a builder's desktop
- **Offline:** not supported for signature or payment; both require the server
- **Evidence:** the liveness `EVID` is bound to the signature
- **API:** `POST /agreements`, `POST /agreements/:id/sign`,
  `POST /payments/token` — all idempotent
- **Data:** `AGMT`, `CUST`, `LIFT`, `PAYT`, `AMCX` pre-enrolment
- **Audit:** the full generation, delivery, signature and payment trail
- **Idempotency:** a duplicate token webhook must not double-fire the cascade
- **Localization:** the agreement PDF in all three languages
- **Error handling:** a failed token leaves the customer's position intact and
  states what is still safe

## Implementation
`app/(customer)/agreement/`, `services/agreements/`,
`services/payments/token-cascade.ts`; eSign and payment through adapters.

## Time budget
The signature-to-token handoff is one flow with no interstitial screen.

## Verification checklist
- [ ] All eight cascade actions fire, exactly once, on token success
- [ ] The cascade is resumable: kill the process mid-cascade, restart, and it
      completes without duplicating anything
- [ ] The agreement PDF renders correctly in all three languages
- [ ] **NEGATIVE: no `CUST`, `LIFT` or `AGMT` record exists if the token fails**
- [ ] **NEGATIVE:** no route creates any of the three without a settled token,
      including a direct API call with a valid Sales session
- [ ] **NEGATIVE:** a replayed token webhook does not double-credit or
      double-fire the cascade
- [ ] **NEGATIVE:** a signature without liveness is rejected
- [ ] **NEGATIVE:** a signed agreement's `pdf_hash` cannot be altered
- [ ] The NOC disclosure clause is present in the signed agreement text
- [ ] DoD §44: state transition complete, audit complete, idempotency complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
GATE 1 / REQ-GATE1 → no token, no project → transactional dependency →
`services/agreements/` and `services/payments/` → cascade-atomicity and
negative-path tests.
