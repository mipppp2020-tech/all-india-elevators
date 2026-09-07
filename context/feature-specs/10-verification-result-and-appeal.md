# 10 — Verification Result and Appeal

## Goal
No automated negative decision is rendered without a visible human path, and no
payment is withheld while that path is open.

## Source
PRD §26.3, §20.3, Part 14 Risk #6 · UX Arch Law V, §3.7, §3.8. Provenance:
**[SOURCE]** — the risk register makes this a first-class requirement.

## Scope
`VerificationResult` and `AppealPath`; the four-hour appeal clock; pay-while-
pending wallet state; the reviewer-named resolution message; false-positive-rate
instrumentation.

## Out of scope
The AI checks themselves (specs 08, 24). The admin review queue UI (spec 33) —
this slice emits into it.

## Actors and authorization
Rider, Technician, QC, Supplier, Customer see their own verdicts. Admin resolves
appeals. **The reviewer may not be the actor whose work is under review** —
`assertNotSelfApproval`.

## Dependencies
01-09.

## Design decisions
**On pass:** the credit, the unlock, the next step. Three seconds, done, forward.

**On fail — four mandatory blocks, in this order:** specific instruction · plain
reason · reference image beside the worker's image · retries left **plus** *"your
₹2,800 is held, not lost"* · then two actions: `Retake {n}` and
`This is correct — ask a person`.

`AppealPath` is **one tap, no form**. It captures job, step, evidence and AI
reason automatically and opens a four-hour clock the worker can see.

## States and transitions
Appeal: opened → under review → upheld / overturned. Credit: stays in the pending
state, labelled **held, under review**, throughout. **[PRD §29.11]**

## Business rules and invariants
- **Law V:** `AppealPath` is a **required child of every negative machine
  verdict, in every role.** Not optional, not a settings item, not a support
  ticket. It sits inside the rejection card, **above the retake button**.
- **The credit is never removed from the wallet while an appeal is open.**
- **Forbidden:** a confidence score shown to a worker · the word "rejected" ·
  a fail with no reference image · a fail whose only actions are Retake and
  Dismiss · an appeal buried in support · a frozen credit with no visible timer.
- On success, the worker gets a message **naming the person who reviewed it**.
- **False-positive rate is a first-class KPI on the Owner dashboard** — that loop
  is what keeps this component honest.

## Requirements by surface
- **UI:** all four blocks always, in that order; the four-hour countdown chip
- **Mobile:** reachable in the thumb zone; 64dp controls
- **Offline:** an appeal raised offline queues and opens its clock on receipt
- **Evidence:** the reference image and the worker's image are shown side by side
- **API:** `POST /appeals`, `POST /appeals/:id/resolve` (Admin, written reason
  required)
- **Data:** appeal record appended to the immutable `EVID`, never mutating it
- **Audit:** appeal opened, resolved, by whom, with reason; the AI model/ruleset
  version that produced the original verdict
- **Idempotency:** one appeal per verdict; a repeat tap is a no-op
- **Localization:** all four blocks in three languages
- **Error handling:** an appeal that cannot reach the server still opens its
  clock locally and syncs

## Implementation
`components/workflow/verification-result.tsx`, `appeal-path.tsx`;
`services/appeals/`; wallet held-state in `services/wallet/`.

## Time budget
**Evidence rejection to human appeal resolved: 4 hours.** Measured, alerted, and
reported on the Owner dashboard.

## Verification checklist
- [ ] Every negative verdict surface in the product renders `AppealPath`
- [ ] The four-hour clock is visible from the moment the appeal opens
- [ ] **NEGATIVE:** a verdict card cannot be rendered without `AppealPath` — it
      is a required child in the type, not a conditional
- [ ] **NEGATIVE:** the credit is not removed from the wallet while an appeal is
      open — asserted on the ledger, not the UI
- [ ] **NEGATIVE:** no confidence score reaches a worker-role payload
- [ ] **NEGATIVE:** the reviewer cannot be the actor under review
- [ ] **NEGATIVE:** no worker-facing string contains "rejected"
- [ ] False-positive rate is emitted as a metric from day one
- [ ] DoD §44: audit complete, localization complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
REQ-EVID-APPEAL → human appeal within 4h, worker paid pending → `AppealPath` +
held-credit state → `services/appeals/` → required-child, pay-while-pending and
self-review negative tests.
