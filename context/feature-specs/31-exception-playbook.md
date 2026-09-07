# 31 — Exception Playbook

## Goal
All twenty-four exception scenarios as coded system behaviour — because the
source is explicit that *"every one of these is a coded system behaviour, not a
policy document."*

## Source
PRD §30 (all 24 scenarios), §29.16 · UX Arch §3.17. Provenance: **[SOURCE]** for
every scenario's automated response; severity and SLA labels are **[INFERENCE]**
structuring except where the source states a timing.

## Scope
The exception engine: detection query → automatic action → escalation owner →
SLA, per scenario; the generic `Exception` state machine; the written-reason
requirement on every override; the rules-engine configuration surface.

## Out of scope
Each scenario's underlying module behaviour, which is owned by its own spec —
this slice **wires and configures**, it does not re-implement. Admin console UI
(spec 33). Notification delivery (spec 32).

## Actors and authorization
System detects and acts. Admin owns most human responses. Owner co-owns the
fraud-pattern and margin-override scenarios. **Every override requires a written
reason and is permanently logged — the admin is audited too.**

## Dependencies
01-30.

## Design decisions
**[RECOMMENDED IMPLEMENTATION — PRD §30]** Implement the table as **rules-engine
configuration** — scenario, detection query, automatic action, escalation owner,
SLA — so new exception types can be added through Admin's configuration surface
(A7) without an engineering release, consistent with the versioned and
non-retroactive change-control pattern used everywhere else.

## States and transitions
`Exception`: Flagged → Resolved / Escalated. `exception_id` and `flagged_at` are
immutable; the full resolution decision trail and the written-reason field are
mandatory for any override. **[PRD §29.16]**

## Business rules and invariants
The twenty-four scenarios, grouped by what they protect:

- **Evidence and identity fraud** (1 rider GPS spoofing, 10 reused photo, 15
  QC-technician collusion, 24 cross-job fraud pattern): instant suspension or
  freeze; the rotation lock and random re-audit carry #15; accounts freeze and a
  full evidence package is assembled for #24.
- **Money and gates** (4 sub-20% demand, 8 unpaid at 48h, 9 **2-of-3 keys**, 19
  refused final 10%, 20 gateway outage): #4 is a hard block to Owner; #8 recalls
  the truck with zero loss; **#9 stays sealed with no override at any level**;
  #19 goes to a payment plan then legal; #20 retries across rails and **pauses
  SLA clocks**.
- **Safety and security** (7 container tamper, 16 injury on site, 17 person
  trapped): all P0. Siren, CCTV clip, route lock and police-contact-ready for #7;
  SOS with location, hospital, emergency contact and an insurance claim for #16;
  **all SLAs bypassed** with the fire-services number surfaced for #17.
- **Delivery and quality** (6 shaft fails QC, 12 technician abandons, 13 site not
  ready, 14 material short, 18 quality dispute, 23 supplier late): each has a
  named automatic response; #12 keeps verified steps paid; #13 pauses the clock
  and pays the wasted-trip fee; #18 holds escrow and books re-inspection in 24h.
- **Sales and comms** (2 duplicate capture, 3 no response, 5 token paid then
  silence, 21 WhatsApp template rejected): #2 blocks at radius with the
  commission held by the first capture; #21 falls back to SMS plus voice and
  alerts Admin.
- **System** (11 no network all day, 22 app-wide outage): #11 syncs on exit and
  flags for spot QC past the gap threshold; #22 keeps field roles working offline
  with **nothing lost**.

Every scenario is logged. Several are marked permanently logged: #4, #7, #24.

## Requirements by surface
- **UI:** exceptions surface as `AlertCard`s in the Admin queue with their
  priority and the action already taken
- **Mobile:** the Admin mobile view is limited to P0 and P1 only
- **Offline:** #11 and #22 are themselves offline scenarios
- **Evidence:** each scenario names its evidence; that evidence must be attached
  automatically, not requested
- **API:** detection runs server-side on a schedule and on event triggers
- **Data:** `Exception` with a polymorphic parent
- **Audit:** every firing, every automatic action, every human decision with its
  written reason
- **Idempotency:** a scenario fires once per triggering condition, not once per
  evaluation
- **Localization:** every worker-facing and customer-facing consequence message
  in three languages
- **Error handling:** a detection failure is itself an alert; silence is not an
  acceptable outcome

## Time budget
P0 to Admin: immediate. **P0 unacknowledged to the Owner's phone: 15 minutes** —
though the exact escalation target is gap G14, `«TBD»`.

## Verification checklist
- [ ] All 24 scenarios have a detection query, an automatic action, an owner and
      a logged outcome
- [ ] P0 scenarios reach the Admin's phone directly
- [ ] **NEGATIVE:** scenario 9 offers no override at any level
- [ ] **NEGATIVE:** scenario 4 cannot be resolved by anyone below Owner
- [ ] **NEGATIVE:** no override commits without a written reason
- [ ] **NEGATIVE:** an exception fires once per condition, not per evaluation
- [ ] Scenario 22: field roles keep working with nothing lost
- [ ] DoD §44: audit complete, state transition complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §30 → 24 coded exception behaviours → rules-engine configuration →
`services/exceptions/` → one test per scenario, plus the named negative tests.
