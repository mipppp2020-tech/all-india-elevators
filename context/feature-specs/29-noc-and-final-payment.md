# 29 — NOC and Final Payment — GATE 5

## Goal
The last payment collects itself, because the customer cannot get their operating
licence without the completion documents — and that lever was disclosed on day 0.

## Source
PRD §25.1, §24.3, §4.2 Gate 5, §29.14, §30 #19 · backlog **AIEC-015**.
Provenance: **[SOURCE]**; the disclosure requirement is explicit and load-bearing.

## Scope
The final 10% payment surface; NOC, warranty and operating-manual generation;
the release cascade — held payout releases, AMC activates, the pin turns green;
the non-payment escalation path.

## Out of scope
Handover (spec 27). AMC service workflow (spec 30). The Electrical Inspectorate
application workflow itself — **gap G4, `«TBD»`, and the source states it is
missing entirely from the app design.**

## Actors and authorization
Customer pays. System issues. **No role can self-authorize a NOC without
confirmed final payment — including Admin and Owner.**

## Dependencies
01-28.

## Design decisions
The NOC seal is the `Premium` theme's single signature moment — `confirmation`
motion, fired **once per event, ever**.

**The disclosure requirement is part of this slice's correctness, not its copy.**
The source is explicit: *"It must be explicitly stated in the agreement the
customer signs on day 0 — an undisclosed document lever is a dispute; a disclosed
one is a payment term."* Spec 15 places the clause; this slice must **verify it
is present in the signed agreement before relying on the lever.**

## States and transitions
`FinalPaymentPending → NOCIssued → AMCActive`. **[PRD §29.4, §29.14]**

## Business rules and invariants
- **GATE 5: no final 10%, no NOC.** NOC generation requires final-payment-
  confirmed state. Warranty and operating-manual documents are held with it.
- **The technician's held payout does not release until the NOC cascade fires.**
- **Non-payment escalates to a payment plan, then to legal per the signed
  agreement.** Value already delivered stays protected by the agreement, **not by
  a platform workaround.** Do not build a workaround.
- **Dispute at handover:** the final 10% is **held in escrow, forfeited to
  neither side**, pending independent re-inspection within 24 hours.
- **Year 1 AMC is included from the NOC date** and auto-activates in this
  cascade (pre-enrolled at token payment).
- Every generated document renders in the recipient's chosen language — a legal-
  clarity requirement, not a cosmetic one.
- **[LEGAL/COMPLIANCE DEPENDENCY]** The NOC lever's enforceability is tied to the
  Electrical Inspectorate workflow, which is unresolved. Gap G4.

## Requirements by surface
- **UI:** the payment gate with progress, deadline and consequence; the document
  release with the seal moment
- **Mobile:** payable and downloadable from a phone
- **Offline:** not supported — payment and issuance require the server
- **Evidence:** the sealed handover package is a precondition
- **API:** `POST /payments/final`, `POST /noc/:liftId` — the latter is
  system-triggered only, never directly callable by a role
- **Data:** `PAYT`, NOC/warranty/manual documents with hashes; `AMCX` activation
- **Audit:** payment, issuance, cascade, payout release, escalation to legal
- **Idempotency:** a replayed final-payment webhook does not re-issue documents
  or double-release the payout
- **Localization:** NOC, warranty, manual and AMC certificate in three languages
- **Error handling:** a failed payment states what is still safe and what the
  customer still holds

## Time budget
No stated screen budget.

## Verification checklist
- [ ] The cascade fires completely and exactly once: documents issued, held
      payout released, AMC activated, pin green
- [ ] All released documents render correctly in all three languages
- [ ] Non-payment escalates to a payment plan and then to legal
- [ ] **NEGATIVE: the NOC cannot be generated via any path without confirmed
      final payment** — including a direct API call with an Admin or Owner
      session
- [ ] **NEGATIVE:** the technician's held payout does not release without the
      NOC cascade
- [ ] **NEGATIVE:** a replayed webhook does not re-issue documents or
      double-release
- [ ] **NEGATIVE:** no workaround path exists that delivers NOC value without
      payment
- [ ] The disclosure clause is verified present in the signed agreement before
      the lever is applied
- [ ] A handover dispute holds the final 10% in escrow rather than forfeiting it
- [ ] DoD §44: state transition complete, audit complete, idempotency complete,
      localization complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
GATE 5 / REQ-GATE5 → no final 10%, no NOC → `assertFinalPaymentPaid` →
`services/handover/noc.ts` → negative-path NOC-rejection test.
