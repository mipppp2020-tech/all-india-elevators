# 17 — QC Clearance — GATE 2

## Goal
An independent inspector clears the shaft, and no drawing or material moves until
they do — with an economy that pays for being correct, not for passing.

## Source
PRD §14.1, §4.2 Gate 2, §4.3 NN3, §29.5 · UX Arch §2.4, Law VII · backlog
**AIEC-010**. Provenance: **[SOURCE]**.

## Scope
Auto-assignment by distance, rating and availability; geofenced check-in; the
18-item checklist across 8 groups, each item PASS/FAIL/CONDITIONAL with a
mandatory photo and a mandatory note when not PASS; AI cross-check against GA
drawing tolerance; digital signature; the `QCIN` report; the rework list and
auto-booked re-inspection; the Inspector Accountability Review.

## Out of scope
The post-install surprise audit (spec 24 dependencies; audit mechanics live with
the QC module but the surprise-selection engine is specified here for reuse).
Drawings release (spec 28). Supplier allocation (spec 19).

## Actors and authorization
QC Inspector only. **Sole authority to clear or fail a shaft; cannot be
overridden by a technician or a customer.** Structurally cannot install.

## Dependencies
01-16.

## Design decisions
Theme `Slate, judicial variant`. **Law VII exception 1: PASS and FAIL are
visually symmetrical — equally easy to reach, equally sized, equally weighted.**
A fat green PASS button quietly fights the anti-rubber-stamp economy on every
tap. Symmetry here is the ethical choice and the correct one. Voice is neutral
and procedural, with **no praise for passing**.

## States and transitions
`QCIN`: Assigned → En Route → In Progress → Cleared / Failed. Project:
`QCPending` → `Cleared` on all-pass, or → `Rework` on any fail. **[PRD §29.5]**

## Business rules and invariants
- **GATE 2: no QC clearance, no drawings, no material.** Both the drawing-release
  service and the material-allocation service require a `QCIN` with status
  Cleared. **Treat as hard — see gap G10, `«TBD»` on whether any override
  exists.**
- **NN3:** the inspector never installs and never audits their own prior work.
- **Anti-rubber-stamp:** an inspector who passes everything is **not** rewarded;
  the bonus is paid for **catching confirmed defects**. If a shaft passes and a
  technician later reports a dimensional problem, an **Inspector Accountability
  Review** fires: rating drops, and repeat offences revoke Level-5 status.
  *"Passing is not the profitable behaviour; being correct is."*
- A FAIL or CONDITIONAL **requires** a photo and a note. Not optional.
- Customer never gets a phone call and an argument — they get a **structured
  rework list with annotated photos and an auto-booked re-inspection**.

## Requirements by surface
- **UI:** inspection map home; the 18-item checklist; report builder; earnings
  and rating
- **Mobile:** Slate, gloved, one-handed; SOS permanently present
- **Offline:** cache-and-queue like the technician **[INFERENCE — §27.1]**; see
  gap G13 on the sync-gap threshold
- **Evidence:** 18+ photos, geofenced check-in, digital signature
- **API:** `POST /qc/:id/items/:n`, `POST /qc/:id/sign`
- **Data:** `QCIN` with per-item results; signed results immutable after
  signature
- **Audit:** every checklist entry timestamp, the verdict, the signature, and
  every accountability review
- **Idempotency:** a re-submitted item replaces its own entry, never duplicating
- **Localization:** checklist items and the signed report in three languages
- **Error handling:** a blocked clearance names the failing items, not a generic
  failure

## Time budget
QC ETA is shown live to the customer; no screen budget stated.

## Verification checklist
- [ ] All 8 groups and 18 items render with PASS/FAIL/CONDITIONAL
- [ ] **NEGATIVE:** ALL-PASS is the only route to the clearance cascade — a
      single FAIL or CONDITIONAL cannot release drawings or material
- [ ] **NEGATIVE:** a FAIL or CONDITIONAL without a photo and a note is rejected
- [ ] **NEGATIVE:** PASS and FAIL controls are measurably identical in size,
      position weight and reachability — asserted in the test, not eyeballed
- [ ] **NEGATIVE:** a technician cannot clear or influence a `QCIN`
- [ ] **NEGATIVE:** an inspector cannot audit work they performed
- [ ] Inspector Accountability Review fires on a later-confirmed missed defect
- [ ] Rework list reaches the customer with annotated photos and a booked
      re-inspection
- [ ] DoD §44: RBAC complete, state transition complete, evidence complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
GATE 2 / REQ-GATE2 → no clearance, no drawings or material → `assertQCCleared` →
`services/qc/` → ALL-PASS-only-cascade test. NN3 → role separation →
`assertNotSelfApproval` → self-audit negative test.
