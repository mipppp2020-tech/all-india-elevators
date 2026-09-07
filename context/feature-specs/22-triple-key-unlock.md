# 22 — Triple-Key Unlock

## Goal
Three people in a courtyard, three phones, one truth: the lock opens only with
all three keys, inside one five-minute window, inside one geofence — and there is
no override anywhere.

## Source
PRD §18, §29.8, §30 #9, §35.5 · UX Arch §3.5 · backlog **AIEC-012**.
Provenance: **[SOURCE]**; exceptions 2-7 and 9 partly `«TBD»` per §18.5.

## Scope
`TripleKeyPanel`; Key 1 customer OTP; Key 2 technician biometric plus geofence;
Key 3 automatic system approval; the shared five-minute window; live CCTV on both
cameras; the post-unlock sequence — material spread photos, AI count against BOM,
dual e-sign with liveness, hash-sealed `EVID` package, custody transfer.

## Out of scope
The 90% payment (spec 21). Container telemetry (spec 20). Offline unlock —
**`«TBD»`, gap G12: do not implement it either way.**

## Actors and authorization
Customer (Key 1), Technician (Key 2), System (Key 3). Admin observes. **Nobody
overrides.** **Blocked on Q4 in `decision-log.md`** — whether technician device
binding must land before this slice.

## Dependencies
01-21. Requires technician identity and a **registered device** for Key 2 —
see Q4.

## Design decisions
This is the most dramatic moment in the product and the strongest liability
artefact the company owns, so it gets a bespoke component, not a checklist.

Three key slots filling in real time · both camera feeds live · **one shared
five-minute countdown across all three parties** · **the same panel visible
simultaneously to customer, technician and admin**, each seeing which keys are
still missing. Three people looking at three phones showing the same truth is
what makes this work socially, not just technically.

The unlock sequence is the **only three-act animation in the product**
(`confirmation` motion, fires once per event, ever).

**Two of three keys produces no partial state, no progress bar toward opening,
and no override affordance at any level. The UI must not imply one exists.**

## States and transitions
`UnlockEligible → Unlocking → CustodyTransferred`, or `Unlocking →
UnlockEligible` on a missing key, an expired window, or a geofence failure — the
sequence restarts from Key 1. **[PRD §29.8, §17.2]**

## Business rules and invariants
- **All three keys within the same five-minute window and the same geofence.**
- **Key 3 is automatic only if Keys 1 and 2 are valid and the 90% payment has
  cleared** — this makes the triple-key mechanism the actual enforcement point of
  Gate 3, not a separate control.
- **No override exists at any level with 2 of 3 keys.** Not Admin. Not Owner.
- Post-unlock: both parties photograph the full material spread · AI counts
  against the BOM · both e-sign with liveness · the `EVID` package is sealed with
  a hash · **custody transfers to the customer's site under the technician's
  working responsibility, and the company's material liability ends there.**
- A BOM mismatch routes to Admin **before** custody transfer is finalised.
  **[INFERENCE — §18.5 #7]**

## Requirements by surface
- **UI:** the panel, identically truthful in all three roles; each role sees
  which keys are missing but only operates its own
- **Mobile:** 64dp controls; readable in a courtyard in sunlight
- **Offline:** **not implemented — `«TBD»`.** Log gap G12 and stop; do not build
  a local unlock token
- **Evidence:** spread photos, liveness selfies, sealed package hash
- **API:** `POST /unlock/:contId/key1|key2`; Key 3 is server-issued only
- **Data:** `UnlockSession` with per-key status, window start, geofence result,
  outcome; every key attempt timestamped
- **Audit:** every key attempt, valid or not; every window expiry; every reset
- **Idempotency:** a replayed key payload is rejected, not re-applied
- **Localization:** the panel in three languages, all three parties
- **Error handling:** a geofence failure states which party is out of radius; a
  window expiry states that the sequence restarts from Key 1

## Time budget
**All three keys inside the same five-minute window.** The unlock animation is
1.4 seconds.

## Verification checklist
- [ ] Exhaustive key-combination test: only 1+2+3 valid, in-window, in-geofence,
      with payment cleared, unlocks
- [ ] All three parties see the same panel state simultaneously
- [ ] The post-unlock sequence completes and seals a hashed `EVID` package
- [ ] **NEGATIVE: 2 of 3 keys never unlocks, and no override endpoint, flag,
      admin action or owner action exists** — searched for in code, not just
      tested
- [ ] **NEGATIVE:** the UI renders no partial-progress indicator toward opening
- [ ] **NEGATIVE:** window expiry invalidates previously-validated keys; the
      sequence restarts from Key 1
- [ ] **NEGATIVE:** a party outside the geofence cannot submit their key
- [ ] **NEGATIVE:** Key 3 cannot issue without cleared 90% payment
- [ ] **NEGATIVE:** a replayed key payload does not re-apply
- [ ] DoD §44: state transition complete, evidence complete, audit complete,
      security reviewed
- [ ] No TypeScript errors, no lint errors, build passes

## Open gaps
`«TBD»` — single-key retry and reset detail, liveness retry count at unlock,
exact BOM-mismatch flow, and **whether offline unlock is supported at all**. Gap
G12. **Do not resolve by inference.**

## Traceability
REQ-UNLOCK-9 → 2 of 3 keys stays sealed, no override → three-key server guard →
`services/container/unlock.ts` → exhaustive-combination and override-absence
tests.
