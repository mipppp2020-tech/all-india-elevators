# 21 — 90% Payment — GATE 3

## Goal
The container arrives, a clock starts, and the material becomes the customer's
only when the money clears — with the supplier made whole either way.

## Source
PRD §4.2 Gate 3, §11.1 stage 6, §13.1, §17.4, §30 #8 · UX Arch §3.4.
Provenance: **[SOURCE]**.

## Scope
The payment window opened by geofence arrival; the customer payment surface as a
`KeyringGate`; escrow settlement; **same-day supplier payment**; window expiry,
truck recall and material return; the failure copy.

## Out of scope
The unlock sequence (spec 22). Container telemetry (spec 20). Legal structure —
**[LEGAL/COMPLIANCE REVIEW REQUIRED]**, gap G2.

## Actors and authorization
Customer pays. Supplier is paid. **No override exists at any level.**

## Dependencies
01-20.

## Design decisions
This is the canonical `KeyringGate` in the whole product, and the source gives its
shape:

```
Container locked
90% payment required before the lock opens
Received   ...  of  ...
Remaining  ...
After payment: triple-key unlock begins, both cameras record,
material becomes yours.
Window closes in NN hours. After that the truck returns.
[ Pay ... ]
```

Contract: `lock_name · key: money · requirement · progress · unlocks · deadline ·
on_expiry · who_can_open`. **A disabled button is never a complete gate.**

Failure copy is always paired with what is still safe: *"Payment didn't go
through. Your material is still locked and waiting at your gate. Nothing is lost.
The window closes in NN hours."*

## States and transitions
`ArrivedAwaitingPayment → UnlockEligible` on settlement, or `→ Returned` on
expiry. `PAYT`: Initiated → Processing → Settled/Failed → Reconciled.
**[PRD §17.2, §29.12]**

## Business rules and invariants
- **GATE 3: no 90% payment, the container never unlocks.** The unlock service
  requires payment-confirmed **before Key 3 can even be attempted**.
- **No override exists at any level.**
- **On expiry: the truck is recalled, material returns to the supplier, zero loss
  to company or supplier.**
- **Supplier settles same-day** from the customer's payment.
- **Gateway outage:** auto-retry across alternate rails, customer notified, and
  **SLA clocks pause**. **[§30 #20]**
- Every callback is idempotent and signature-verified; a callback for a payment
  never initiated is rejected and raised as an anomaly.

## Requirements by surface
- **UI:** the gate, with progress, deadline, expiry consequence and one primary
  action; alternate payment method as the subordinate action
- **Mobile:** payable from a phone
- **Offline:** not supported — payment requires the server; the customer surface
  degrades with an explicit stale state rather than a silent failure
- **API:** `POST /payments/ninety`, provider webhook, reconciliation job
- **Data:** `PAYT` with `idempotency_key` and `provider_ref`
- **Audit:** window open, every attempt, settlement, supplier payout, expiry
- **Idempotency:** a replayed webhook must not double-credit escrow or double-pay
  the supplier
- **Localization:** the gate and the failure copy in three languages, with Indian
  number grouping
- **Error handling:** never "payment failed" alone — always paired with what is
  still safe and how long remains

## Time budget
The window duration is business configuration, displayed as a live countdown.

## Verification checklist
- [ ] Settlement moves the container to `UnlockEligible` and pays the supplier
      the same day
- [ ] Expiry recalls the truck and returns material with zero loss
- [ ] Gateway outage retries across rails and **pauses SLA clocks**
- [ ] **NEGATIVE: Key 3 cannot be attempted before payment is confirmed** — by
      any route, including a direct API call
- [ ] **NEGATIVE:** no override path exists for anyone, including Owner
- [ ] **NEGATIVE:** a replayed webhook does not double-credit or double-pay
- [ ] **NEGATIVE:** a callback for an uninitiated `PAYT`, or with a tampered
      amount, is rejected and raised as an anomaly
- [ ] **NEGATIVE:** the gate never renders as a bare disabled button
- [ ] DoD §44: backend complete, audit complete, idempotency complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
GATE 3 / REQ-GATE3 → no 90%, no unlock → `assert90PercentPaid` before Key 3 →
`services/payments/` and `services/container/` → override-absence and
replayed-webhook negative tests.
