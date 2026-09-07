# 26 — SLA and the Escalation Ladder

## Goal
A fourteen-day installation deadline that is enforceable because every delay has
an owner in the data — and an escalation ladder that runs itself.

## Source
PRD §23, §4.1 Law 3, §30 #12, #13 · UX Arch Law II, §3.18, §3.13. Provenance:
**[SOURCE]**.

## Scope
The installation SLA clock; the five status bands; the diagnostic push with three
tappable answers; admin notification and the helper offer; reassignment review;
the escalation ladder as a state machine; `SLAIndicator`; `WorkflowProgress`
burn-down; the wasted-trip case.

## Out of scope
Notification delivery (spec 32). Exception scenarios generally (spec 31). Wallet
mechanics for bonuses and penalties (spec 25).

## Actors and authorization
Technician sees their own clock. Admin sees city-wide. Customer sees the
schedule, never the technician's penalty exposure.

## Dependencies
01-25.

## Design decisions
> *"Every delay has an owner in the data: if the customer's shaft was wet, there
> is a photo; if material arrived late, there is a container GPS log; if the
> technician was absent, there is a missing geofence check-in. The deadline is
> enforceable because the blame is attributable — that is the actual innovation,
> not the deadline itself."*

That sentence is a UI specification. Every SLA display is paired with a
`CustodyLine`, **because an SLA without an owner is a complaint rather than a
signal**.

`SLAIndicator` is thin and quiet, three bands: on track (no colour) · at risk
(75% of window, amber) · breached (red). **`WorkflowProgress` burn-down is silent
when on track** — *"no noise when things are fine."*

## States and transitions
SLA status: Ahead → On track → Slipping 1 day → Slipping 2 days → Slipping 3+
days. Job may transition to Reassigned. **[PRD §23.1, §29.9]**

## Business rules and invariants
- **Ahead:** the on-time bonus is locked, with an early-finish bonus named.
- **On track: silent.**
- **Slipping 1 day:** an automated diagnostic push with **three tappable
  answers** — material, site access, or a technical issue — and the answer drives
  the system's next automated action.
- **Slipping 2 days:** Admin notified; **a helper is offered at company cost**;
  the on-time bonus is at risk. (Helper role is thin in source — gap G17.)
- **Slipping 3+ days:** reassignment review. **Completed verified steps remain
  paid to the original technician**; remaining work is rebroadcast.
- **Law 3 escalation ladder:** nudge, warning, penalty, reassign, then flag on
  repeat — timings are configuration. **It fires automatically. There is no
  manual snooze that resets the clock.**
- **Site not ready on arrival:** photo evidence pauses the clock, the delay is
  attributed to the customer, and a wasted-trip fee is paid to the technician.
  **[§19.5, §30 #13]**
- **Gateway outage pauses SLA clocks.** **[§30 #20]**

## Requirements by surface
- **UI:** `SLAIndicator` always paired with `CustodyLine`; burn-down for
  technician and admin; ring for the customer
- **Mobile:** the diagnostic is three taps, no typing
- **Offline:** clock state renders from cache; answers queue
- **Evidence:** the site-not-ready photo is what pauses the clock
- **API:** ladder transitions are server-driven, not client-triggered
- **Data:** full SLA-status transition history on the job
- **Audit:** every escalation transition with its trigger, timestamp and
  resulting action
- **Idempotency:** a ladder step fires once per window
- **Localization:** diagnostics and pushes in three languages, with voice
- **Error handling:** a breach names the custodian, never the worker by default

## Time budget
Ladder timings are configuration. The 14-day window is the business clock.

## Verification checklist
- [ ] All five bands produce the specified behaviour
- [ ] The diagnostic answer changes the system's next automated action
- [ ] Reassignment keeps verified steps paid to the original technician
- [ ] Site-not-ready pauses the clock, attributes the delay, and pays the fee
- [ ] **NEGATIVE: no snooze endpoint exists that resets the clock**
- [ ] **NEGATIVE:** the ladder fires with no human input
- [ ] **NEGATIVE:** an SLA is never rendered without a `CustodyLine`
- [ ] **NEGATIVE:** a customer payload contains no technician penalty exposure
- [ ] On track produces **no notification at all**
- [ ] DoD §44: state transition complete, audit complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 3 → escalation ladder as a state machine → automatic transitions →
`services/sla/` → no-snooze and auto-fire tests. Law II → SLA plus custody →
`SLAIndicator` + `CustodyLine` → pairing test.
