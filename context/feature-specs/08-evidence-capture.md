# 08 — Evidence Capture

## Goal
The single highest-craft surface in the product: a camera that turns a photograph
into money the worker can trust, with no path by which a photograph can come from
anywhere else.

## Source
PRD §26, §4.1 Law 11, §4.3 NN1 · UX Arch §3.6, Law IV · backlog **AIEC-003**.
Provenance: **[SOURCE]**; device fingerprinting **[RECOMMENDED IMPLEMENTATION]**.

## Scope
`EvidenceCapture` component and the receiving service: in-app camera; GPS at
shutter-press; mock-location detection; server-assigned timestamp; perceptual
hash against the full historical index; geofence check; screen-of-a-screen
detection; content classification hook; liveness capture; binding chips; haptics;
permission reason-screens.

## Out of scope
The verdict UI and the appeal (spec 10). The offline queue (spec 09) — this slice
must call into its interface, which spec 09 completes. SOP step content.

## Actors and authorization
Rider, Technician, QC, Customer (shaft readiness), Supplier (loading). Each
capture is bound to the authenticated actor.

## Dependencies
01-07.

## Design decisions
Camera at **60% of the screen**. Above: requirement number, guide sentence, and
the **reference thumbnail for this exact shot**. Below: a **72dp shutter**,
retake, and the binding chips. **The camera never closes between shots in a
multi-shot sequence** — the rider's 11 seconds and the technician's flow both
depend on it. Haptics: light tick on shutter, double tick on pass, long buzz on
reject.

Binding chips read `On site · Live · In-app · Yours alone` — **not** "GPS
verified / timestamp valid / camera confirmed / hash checked". Same four checks,
opposite feeling.

States: `ready · guiding · captured · checking · pass · retake · frozen ·
queued-offline`.

## States and transitions
`EVID`: captured → pending verification → verified/rejected → sealed if part of
an immutable package. **[PRD §29.11]**

## Business rules and invariants
- **NN1: gallery upload does not exist.** Not a disabled button, not a hidden
  menu item, not a validation. **No gallery-import code path anywhere in this
  component.**
- **Law 11:** mock-location detection triggers **immediate account suspension**,
  not a warning. Server receipt time is canonical; EXIF and device time are
  stored and never trusted.
- **Law IV:** no worker-facing string uses *verified, validated, detected,
  flagged, suspicious*. No confidence score is ever shown to a worker.
- **Permission reason-screen before every OS dialog**, each stating the
  consequence if denied.
- Every rejection logs **the specific check that failed**.

## Requirements by surface
- **UI:** all eight states, in Slate and Sunlight; safety content above the
  shutter is never scrollable-past (see spec 24)
- **Mobile:** 64dp minimum for every control in the evidence path; 72dp shutter;
  landscape supported
- **Offline:** capture **always succeeds**; queues with full metadata and a
  client-generated idempotency key
- **Evidence:** every attribute in `evidence-policy.md`
- **API:** `POST /evidence` — assigns the server timestamp on receipt, runs the
  checks, returns a specific, actionable result
- **Data:** `EVID` with polymorphic parent; perceptual-hash index
- **Audit:** every capture attempt, pass or fail, with the checks that ran
- **Idempotency:** client key deduplicates replayed syncs
- **Localization:** guide sentences and rejection reasons in three languages
- **Error handling:** a rejection reason is specific and actionable, never
  generic

## Implementation
`components/workflow/evidence-capture.tsx`; `services/evidence/` — `receive.ts`,
`perceptual-hash.ts`, `geofence.ts`, `mock-location-detector.ts`,
`screen-detection.ts`, `liveness.ts`.

## Time budget
**Camera cold start ≤ 800ms.** Rider's 3-photo capture with confirm: **11s
target, 15s failure** (spec 11 measures the whole flow).

## Verification checklist
- [ ] **NEGATIVE — static code-path audit: no gallery-picker, file-input, or
      document-picker import exists anywhere in this component or its
      dependencies.** This is a code test, not a UI test
- [ ] **NEGATIVE:** a photo reused from a prior job or step is caught by
      perceptual hash and rejected
- [ ] **NEGATIVE:** a mock-location capture triggers immediate suspension, not a
      warning
- [ ] **NEGATIVE:** geofence boundary cases — inside tolerance passes, outside
      fails
- [ ] **NEGATIVE:** a device-supplied timestamp cannot influence the record
- [ ] **NEGATIVE:** no worker-facing string contains a forbidden Law IV term
- [ ] Camera stays open across a multi-shot sequence
- [ ] Capture succeeds with the network off and shows the queue marker
- [ ] DoD §44: offline complete, evidence complete, audit complete, security
      reviewed, localization complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
NN1 / Law 11 / REQ-L11 → camera-only, anti-spoofing → `EvidenceCapture` +
`services/evidence/` → gallery-path-absence audit, mock-location and duplicate
tests.
