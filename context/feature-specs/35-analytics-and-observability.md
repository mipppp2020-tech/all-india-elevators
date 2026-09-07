# 35 — Analytics and Observability

## Goal
Every KPI the business is run on comes from the events the system already emits,
including the one that detects the product's own UX defects.

## Source
PRD §39, §32.3, §4.1 Law 8 · UX Arch §3.20 · backlog **AIEC-020**. Provenance:
**[SOURCE]**; system-health metrics **[RECOMMENDED IMPLEMENTATION]**.

## Scope
The ten KPI categories in PRD §39; the `screen_id` Help-open event stream and the
**Confusing Screen** detector; time-budget instrumentation for the eleven
budgets; system-health metrics; the AI model/ruleset version distribution.

## Out of scope
The Owner dashboard rendering (spec 34). The Admin analytics screen (spec 33).
Any new instrumentation that duplicates the audit log.

## Actors and authorization
Admin and Owner consume. Aggregates are role-masked: no aggregate may expose an
individual's masked field to a role that could not see it directly.

## Dependencies
01-34.

## Design decisions
**Analytics reads the audit and Event Spine stores. It does not maintain a
parallel counter** — a second counter drifts, and a drifted SEI is worse than no
SEI.

`ScreenHelp` telemetry is **a first-class design input, not a support metric.**
The help button is the product's own UX defect detector.

## States and transitions
None.

## Business rules and invariants
- **Law 8:** every Help open is logged by `screen_id`; **15+ opens on one screen
  in a week raises a P4 Confusing Screen alert** into the Admin queue.
  Aggregation is weekly and **thresholded, not per-event**: crossing the
  threshold creates one alert, not one per open.
- **KPI categories [SOURCE — §39]:** business · operational · financial · fraud ·
  AI · automation (SEI) · technician · supplier · customer · system health.
- **Fraud KPIs must include the false-positive AI rejection rate** — explicitly
  required as first-class by the risk register.
- **Financial KPIs must include gamification spend as a percentage of margin
  against the cap** — Law 4's audit requirement.
- **Every AI decision's model or ruleset version is tracked in the distribution**
  so a false-positive audit can be traced to the logic in force.
- **The eleven time budgets are instrumented as pass conditions**, measured on
  the target device class, not on a developer machine.
- **Translation completeness is a CI check**, reported as a release signal.
- **No production mock data.** Analytics never fills a gap with a synthetic
  value.

## Requirements by surface
- **UI:** none of its own; it feeds specs 33 and 34
- **Mobile:** the client emits time-budget measurements from the real device
- **Offline:** queued events contribute once, on sync, and are not double-counted
- **API:** `GET /metrics/*`, role-masked
- **Data:** derived views over audit and event stores; the Help-open stream
- **Audit:** the analytics layer is a reader, not a writer, of business facts
- **Idempotency:** an event contributes to an aggregate exactly once
- **Localization:** metric labels in three languages
- **Error handling:** an uncomputable metric reports as uncomputable; **never
  interpolated, never estimated**

## Time budget
Instruments all eleven from `ui-context.md`; owns none of its own.

## Verification checklist
- [ ] All ten KPI categories compute from existing events, with no parallel
      counter
- [ ] The Confusing Screen threshold raises a P4 alert, and a synthetic burst
      of 15+ opens on one screen in a week produces **exactly one** alert, not
      one per open **[SOURCE — PRD §46, AIEC-020 acceptance criteria]**
- [ ] All eleven time budgets are instrumented and reported per device class
- [ ] False-positive rate and gamification-versus-cap are both present
- [ ] AI model/ruleset version distribution is queryable
- [ ] **NEGATIVE:** an offline-synced event is not double-counted
- [ ] **NEGATIVE:** no aggregate exposes a field a role could not see directly
- [ ] **NEGATIVE:** no metric is estimated, interpolated or backfilled with mock
      data
- [ ] **NEGATIVE:** the SEI computed here matches a hand-calculated fixture from
      the same audit rows
- [ ] DoD §44: observability complete, RBAC complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 8 → Help-open telemetry by `screen_id` → Confusing Screen detector →
`services/analytics/help.ts` → threshold test. §39 → KPI catalogue → derived
views → per-category computation tests.
