# 18 — BOM and Phase-Sealed Kits

## Goal
Material arrives as eight sealed pouches that can only be opened at the site, by
the assigned technician, at the correct verified step — which removes both the
opportunity for micro-theft and the deniability.

## Source
PRD §16, §15.3, §15.6, §20.4, §29.6. Provenance: **[SOURCE]**.

## Scope
BOM generation at QC clearance; BOM versioning; the eight `KITB` phase packages
and their gating steps; kit barcodes and QR; the open-photo requirement; material
reconciliation, scrap and wastage against BOM at job end.

## Out of scope
Supplier allocation and container sealing (spec 19). The SOP engine (spec 24) —
this slice supplies the gating contract it consumes.

## Actors and authorization
System generates the BOM. Supplier packs. **Technician opens — and only at the
gating step.** Customer sees material tracking, never internal cost.

## Dependencies
01-17.

## Design decisions
**Kit-to-step mapping is fixed and is not part of the SOP `«TBD»`:** KIT-A brackets
and fasteners at **Step 4** · KIT-B rails and fishplates at **Step 6** · KIT-C
machine mounting at **Step 9** · KIT-D control panel, harness and exact cable
length at **Step 12** · KIT-E car frame and cabin panels at **Step 15** · KIT-F
landing doors, individually sealed per floor, at **Step 18** · KIT-G safety gear,
governor and ARD at **Step 21** · KIT-H trims, finishing and commissioning
consumables at **Step 23**.

`KeyringGate` variant: *"KIT-C opens when Step 9 verifies."*

## States and transitions
`KITB`: Packed → Loaded → In Transit → Opened (at the gating step).
BOM: Generated at QC clearance → versioned on revision, prior versions
immutable. **[PRD §29.6]**

## Business rules and invariants
- **A pouch is gated physically and digitally to open only at its assigned step,
  by the assigned technician, on site, with a mandatory open-photo.** This is a
  structural prevention of step-skipping, not a policy one.
- **The BOM algorithm computes exact cable length from shaft height**, so a
  request for extra cable is a **flagged anomaly, not a routine phone call**.
- Reconciliation at job end: within tolerance earns a zero-wastage bonus; a
  shortfall is auto-deducted at market price plus a penalty percentage; excess
  scrap copper returns to the supplier and credits back to the job's margin; a
  **pattern of shortfalls across jobs raises a fraud flag** for admin review.
- All amounts and tolerances are rate-card configuration.
- **Gate 2 precondition:** no BOM is generated before `assertQCCleared`.

## Requirements by surface
- **UI:** materials view for the technician showing locked and unlocked pouches
  with their gating step; supplier kit-packing screen
- **Mobile:** barcode and QR scanning; scanning a pouch is search (spec 03)
- **Offline:** pouch-open evidence queues offline like any capture
- **Evidence:** mandatory open-photo per pouch; reconciliation photos at job end
- **API:** `POST /kits/:id/open` — asserts the gating step is verified
- **Data:** `KITB` with `gating_sop_step`, `sealed_at`, `opened_at`, `opened_by`;
  BOM versions immutable once superseded
- **Audit:** every pouch open with its evidence; every reconciliation outcome
- **Idempotency:** a replayed open does not create a second open event
- **Localization:** kit contents and instructions in three languages
- **Error handling:** an early open attempt renders a `KeyringGate` naming the
  step that opens it

## Time budget

No stated screen budget. The supplier packing flow **must not require a
keyboard** — that is the one thing that breaks this role — so barcode scanning
is the input path, not typing.

## Verification checklist
- [ ] All eight pouches map to their fixed gating steps
- [ ] Cable length is computed from shaft height, not entered
- [ ] Reconciliation produces the correct outcome in all four cases
- [ ] **NEGATIVE:** a pouch cannot be opened before its gating step is verified —
      including by direct API call
- [ ] **NEGATIVE:** a pouch cannot be opened by a technician not assigned to the
      job
- [ ] **NEGATIVE:** a pouch open without the mandatory photo is rejected
- [ ] **NEGATIVE:** no BOM is generated without QC clearance
- [ ] **NEGATIVE:** a superseded BOM version cannot be edited
- [ ] A pattern of shortfalls raises a fraud flag
- [ ] DoD §44: state transition complete, evidence complete, audit complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §15.3 → phase-sealed kits as the micro-theft firewall → step-gated pouches →
`services/material/` → early-open and wrong-technician negative tests.
