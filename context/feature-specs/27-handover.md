# 27 — Handover

## Goal
Three people physically present, ten supervised trial runs counted live, three
liveness signatures, and then the final payment screen — in that order, with no
shortcut.

## Source
PRD §24, §29.13, §14.2 · backlog **AIEC-015**. Provenance: **[SOURCE]**.

## Scope
The three-party geofenced presence check; the 10 supervised trial runs with live
counting and per-run logging; the safety-equipment, ARD and overload tests,
camera-recorded; customer star ratings for the lift and the technician; the
triple digital signature with liveness; opening the final payment screen.

## Out of scope
Final payment and NOC (spec 29). AMC activation (spec 30). The post-install
surprise audit (spec 17's QC module).

## Actors and authorization
Customer, Technician and **QC Inspector — all three physically present and
geofenced**. QC attendance is mandatory. NN3 still applies: the technician who
installed cannot sign as the QC party.

## Dependencies
01-26.

## Design decisions
The customer surface is `Premium`, calm and precise. **One primary action at a
time.** The final payment screen opens **automatically as the next screen** after
the triple signature — not as a link sent later.

`confirmation` motion fires here **once per event, ever** — the NOC seal is the
Premium theme's single signature moment.

## States and transitions
Project: `InstallationInProgress → HandoverPending → FinalPaymentPending` on
triple signature complete. **[PRD §29.4, §29.13]**

## Business rules and invariants
- **All three parties geofenced on site.** Not "confirmed present" — geofenced.
- **The app counts the 10 trial runs live**, logging floor, door open and close
  time, levelling accuracy and ride quality for each.
- **Safety, ARD and overload tests are camera-recorded.**
- **Three signatures, each with front-camera liveness.**
- **Handover does not release the NOC.** The final payment does (spec 29).
- **The technician's held payout releases only on a clean handover plus cleared
  final payment.**
- **Law IX:** the customer rates the technician, and **never sees the
  technician's earnings, penalties, rating history or level.**
- Dispute at handover: **the final 10% is held in escrow, forfeited to neither
  side, pending independent re-inspection within 24 hours.** **[§30 #18]**

## Requirements by surface
- **UI:** trial-run counter, test checklist, rating, signature flow; each stage
  with its own custody line
- **Mobile:** three phones in a courtyard; the flow must work on all three
  simultaneously
- **Offline:** signature and liveness require the server; trial-run logging
  queues if the network drops mid-sequence and nothing is lost
- **Evidence:** trial-run logs, test recordings, three liveness `EVID` records —
  sealed as an immutable package with a hash
- **API:** `POST /handover/:liftId/trial-run`, `/tests`, `/sign`
- **Data:** `Handover` with the run log, ratings and signature evidence;
  immutable after the third signature
- **Audit:** every run, every test, every signature with actor and timestamp
- **Idempotency:** a replayed run does not count twice toward the ten
- **Localization:** the whole flow in three languages, for all three parties
- **Error handling:** a failed liveness allows retry; repeated failure escalates
  to Admin — see gap G12 on the exact retry count for signature liveness

## Time budget
No screen budget stated. The trial-run sequence is counted, not timed.

## Verification checklist
- [ ] All ten runs are counted live, each with its four logged values
- [ ] All three signatures require liveness
- [ ] The final payment screen opens automatically after the third signature
- [ ] **NEGATIVE: handover cannot complete unless all three parties are
      geofenced on site**
- [ ] **NEGATIVE:** the installing technician cannot sign as the QC party
- [ ] **NEGATIVE:** fewer than ten counted runs cannot complete the handover
- [ ] **NEGATIVE:** a signature without liveness is rejected
- [ ] **NEGATIVE:** the NOC is **not** released by handover alone
- [ ] **NEGATIVE:** the held payout does not release on handover alone
- [ ] **NEGATIVE:** a customer payload carries no technician money data
- [ ] A dispute holds the final 10% in escrow and books a re-inspection
- [ ] DoD §44: state transition complete, evidence complete, RBAC complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §24.1 → three-party geofenced handover with liveness → signature guards →
`services/handover/` → presence, liveness and count negative tests.
