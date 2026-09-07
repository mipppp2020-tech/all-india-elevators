# 30 — AMC

## Goal
The relationship continues past handover: a complaint gets a `CMPL` ID and an
evidence trail, a trapped person bypasses every SLA in the system, and the
customer can see every past visit.

## Source
PRD §25.3, §25.4, §25.5, §29.15, §30 #17. Provenance: **[SOURCE]**; renewal
mechanics `«TBD»`.

## Scope
Year 1 AMC activation at NOC; Year 2+ paid renewal; the AMC contract; complaint
intake (bot chat, voice note, one-tap "Lift not working"); triage; dispatch;
the visible service schedule with past visit photos and checklists; predictive
maintenance signals.

## Out of scope
NOC issuance (spec 29). Notification delivery (spec 32). Exception engine
plumbing (spec 31).

## Actors and authorization
Customer raises and views. Technician resolves service visits. Admin sees
escalations. Customer sees their own AMC only.

## Dependencies
01-29.

## Design decisions
Theme `Premium`. **The service schedule is visible to the customer with every
past visit's photos and checklist** — that visibility is the product here.

## States and transitions
`AMCX`: Pre-Enrolled → Active (Year N) → renewed or lapsed.
`CMPL`: Raised → Triaged → Dispatched → Resolved. **[PRD §29.15, §29.16]**

## Business rules and invariants
- **Year 1 is included from the NOC date** and auto-activates as part of the NOC
  cascade, having been pre-enrolled at token payment.
- **Triage is two-track and the split is safety-critical:**
  - **Safety-critical — a person trapped in a lift — bypasses all SLAs**, the
    nearest technician is dispatched, **the admin's phone rings**, and the
    **fire-services number is surfaced**. This is a P0.
  - Non-critical gets the nearest available technician with a map ETA.
- **Every complaint gets a `CMPL` ID and a full evidence trail.**
- Predictive maintenance uses usage data — door cycles, motor current, levelling
  drift — to flag likely failures before a breakdown.
- All AMC amounts are rate-card configuration, versioned and non-retroactive.
- The AMC certificate renders in the customer's chosen language.

## Requirements by surface
- **UI:** AMC dashboard, complaint intake with three routes, service history with
  photos, renewal
- **Mobile:** the one-tap "Lift not working" control must be reachable
  immediately, without navigation
- **Offline:** the technician's service-visit capture follows the standard
  offline queue
- **Evidence:** resolution evidence per visit, captured camera-only
- **API:** `POST /complaints`, `POST /complaints/:id/triage|dispatch|resolve`
- **Data:** `AMCX` per lift per year; `CMPL` with the full triage, dispatch and
  resolution timeline
- **Audit:** every complaint, triage decision, dispatch and resolution
- **Idempotency:** a duplicate complaint submission does not create two `CMPL`
  records
- **Localization:** intake, triage prompts and the certificate in three languages,
  with a voice route
- **Error handling:** a safety-critical intake never fails silently — if
  submission fails, the fire-services number is still surfaced

## Time budget
Safety-critical dispatch is immediate; **all SLAs are bypassed**. Non-critical
shows a map ETA. AMC response-time commitments are **not specified in source** —
`«TBD»`, §48.3.

## Verification checklist
- [ ] Year 1 activates automatically in the NOC cascade
- [ ] All three intake routes create a `CMPL` with an evidence trail
- [ ] A safety-critical complaint bypasses SLA, dispatches the nearest
      technician, rings the admin and surfaces the fire-services number
- [ ] Service history shows every past visit's photos and checklist
- [ ] **NEGATIVE: a safety-critical triage cannot be queued behind a
      non-critical one, under any load**
- [ ] **NEGATIVE:** a customer cannot see another customer's AMC or complaints
- [ ] **NEGATIVE:** a duplicate submission does not create two `CMPL` records
- [ ] **NEGATIVE:** no AMC amount exists as a literal in application code
- [ ] DoD §44: state transition complete, evidence complete, localization
      complete, audit complete
- [ ] No TypeScript errors, no lint errors, build passes

## Open gaps
`«TBD / PRODUCT DECISION REQUIRED»` — renewal mechanics: auto-renew versus
opt-in, grace period, lapse handling (gap G15). AMC service-visit SLA commitments
(§48.3). **Do not invent either.**

## Traceability
PRD §25.5 → complaint triage with a safety bypass → two-track dispatch →
`services/amc/` → safety-bypass priority test. §30 #17 → person trapped → P0 path
→ emergency-dispatch test.
