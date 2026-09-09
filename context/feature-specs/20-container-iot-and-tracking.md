# 20 — Container IoT and Tracking

## Goal
The material is watched from the supplier's gate to the customer's courtyard, and
everyone who has a stake can see it moving.

## Source
PRD §17, §29.7, §30 #7, §35.6 · backlog **AIEC-011**. Provenance: **[SOURCE]**;
hardware and protocol `«TBD»` per §48.2.

## Scope
Telemetry ingestion (GPS, motion, door, CCTV, lock, battery/solar, siren); the
container state machine; live tracking visible to customer, admin and supplier;
route-deviation alerting; off-hours motion alerting; geofence arrival opening the
payment window; the tamper P0 path.

## Out of scope
The 90% payment (spec 21). The triple-key unlock (spec 22). Vendor selection.

## Actors and authorization
Supplier sees their own containers. Customer sees the container assigned to their
`LIFT`. Admin sees all. **CCTV is live-streamed to customer, admin and supplier
during transit and recorded on any trigger event.**

## Dependencies
01-19.

## Design decisions
Pin hue and shape for `Container in transit` come from the lifecycle ramp. **Only
red pins animate**, and alert motion stops after two pulses — a permanently
blinking alert becomes wallpaper inside an hour.

## States and transitions
`Packing → InTransit → ArrivedAwaitingPayment → UnlockEligible → Unlocking →
CustodyTransferred`, with `InTransit → TamperAlert → Impounded` on confirmed
tamper, and `ArrivedAwaitingPayment → Returned` when the payment window expires.
**[PRD §17.2]**

## Business rules and invariants
- **Geofence arrival opens the customer payment window.** Its duration is
  configuration; its expiry recalls the truck.
- **Route deviation beyond the configured distance raises an alert; the container
  stays In Transit.**
- **Off-hours motion is a P0:** siren, CCTV clip attached, push to Admin,
  Customer and Supplier, route locked, police contact ready. **[§30 #7]**
- Telemetry is **append-only**; the stream is its own audit trail.
- Custody does not transfer on arrival. It transfers only on 3-of-3 unlock.
- **[LEGAL/COMPLIANCE DEPENDENCY]** CCTV retention period is `«TBD»`. Do not pick
  one. Gap G8.

## Requirements by surface
- **UI:** live fleet map for supplier; container tracking for customer; live city
  map for admin; the arrival state renders a `KeyringGate` naming the payment
  requirement, the window and what happens at expiry
- **Mobile:** tracking must be legible on a phone at 360px
- **Offline:** telemetry ingestion is server-side; client views degrade to cached
  last-known state with an explicit **stale** banner, never a silent empty map
- **Evidence:** CCTV clips attached to trigger events as `EVID`
- **API:** telemetry ingest endpoint; `GET /containers/:id` masked per role
- **Data:** `CONT`, `Telemetry` append-only
- **Audit:** every alert, every state transition, every clip
- **Idempotency:** duplicate telemetry frames do not duplicate alerts
- **Localization:** alerts and tracking copy in three languages
- **Error handling:** telemetry loss is surfaced as a known gap with its own
  custody line, never as silence

## Time budget
Off-hours motion to Admin push: immediate. P0 unacknowledged to the Owner's
phone: **15 minutes** — see gap G14 on the exact escalation target.

## Verification checklist
- [ ] The full state machine transitions correctly, including both terminal paths
- [ ] Geofence arrival opens the payment window and starts its clock
- [ ] Route deviation alerts without leaving `InTransit`
- [ ] Off-hours motion produces a P0 with siren, clip and three-party push
- [ ] **NEGATIVE:** custody does not transfer on arrival, only on 3-of-3 unlock
- [ ] **NEGATIVE:** a supplier cannot see another supplier's container telemetry
- [ ] **NEGATIVE:** a telemetry row cannot be updated or deleted
- [ ] **NEGATIVE:** map failure shows the stale banner, never an empty list home
- [ ] Payment-window expiry recalls the truck and returns material to the supplier
      with zero loss
- [ ] DoD §44: state transition complete, audit complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §17.2 → container state machine → transitions → `services/container/` →
state-machine and tamper tests. §30 #7 → tamper P0 → siren, clip, route lock →
P0 path test.
