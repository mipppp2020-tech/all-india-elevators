# 36 — Production Hardening

## Goal
Go-live readiness: every Definition of Done item passing for every module, every
risk-register item resolved or owned, and the two legal blockers honestly named
rather than quietly carried.

## Source
PRD §45 Phase 7, §44, §40, §41, §42, §48, Part 14 Risk Register. Provenance:
**[SOURCE]**.

## Scope
AI evidence-accuracy hardening and false-positive-rate tracking; IoT hardening
including battery and solar autonomy plus siren and tamper reliability; the full
security, offline and device test matrices; the Part 14 risk-register review;
the Section 48 open-question sweep.

## Out of scope
New features. **This slice adds nothing; it proves what exists.**

## Actors and authorization
Engineering executes. **Owner signs off on any Section 48 item accepted as launch
risk.**

## Dependencies
01-35.

## Design decisions
None. This is verification, not design. Any design change discovered here is a
spec update plus a `decision-log.md` entry, not an in-place fix.

## States and transitions
None.

## Business rules and invariants
- **Every Definition of Done item (PRD §44) passes for every shipped module.**
  No partial credit.
- **Every Part 14 Risk Register item is either resolved or has a named owner and
  a target date.**
- **[LEGAL/COMPLIANCE DEPENDENCY] This phase cannot be marked complete while Risk
  #1 (lift safety statute) and Risk #3 (money-handling structure) remain
  unresolved.** The source treats these as **go-live blockers, not post-launch
  cleanup.** Do not mark the phase complete anyway and note it as a caveat.
- **No production mock data path exists anywhere.** Only the isolated demo tenant
  may use mocks.
- **IoT cannot be fully validated in software-only simulation.** Physical
  hardware testing is required, and the app is tested **in a real basement
  shaft** before launch.

## Requirements by surface
- **Security:** the complete PRD §40 matrix — GPS spoofing · duplicate photo ·
  reused evidence across roles · fake payment callback · replay attack ·
  unauthorized 2-of-3 unlock · duplicate reward · duplicate payment · offline
  replay · multi-job fraud · QC-technician collusion · account takeover
- **Offline:** the complete PRD §41 matrix, run on the target device
- **Device:** the complete PRD §42 matrix — five breakpoints, both orientations,
  200% scale, low-end Android, cracked-screen dead zone, 2G, one-handed, every
  theme at every applicable breakpoint
- **Localization:** translation completeness green; **no safety-critical string
  is English-only in any build**
- **Observability:** every KPI feeding; SEI computing from real transitions
- **Audit:** the audit log is complete, append-only and queryable by parent chain
- **Idempotency:** every write endpoint verified idempotent
- **Legal:** the §48 sweep, with each item resolved or explicitly accepted by
  Owner

## Time budget
All eleven budgets re-measured on a ₹8,000-class Android at 360px on a throttled
connection.

## Verification checklist
- [ ] Every PRD §40 security and fraud case passes
- [ ] Every PRD §41 offline case passes, including the real-basement test
- [ ] Every PRD §42 device case passes
- [ ] All eleven time budgets pass on the target device
- [ ] Every §44 DoD item passes for every module
- [ ] Every mandatory negative test in `docs/acceptance-tests.md` passes
- [ ] IoT battery and solar autonomy, siren and tamper reliability validated on
      **physical hardware**
- [ ] `docs/prd-coverage.md` shows **no section without a destination** — every
      one of 1-48 resolves to a context file, a spec, an explicit out-of-scope
      entry, or a logged gap
- [ ] **NEGATIVE:** no mock or simulated data path exists in any production code
      path
- [ ] **NEGATIVE:** no unresolved `«TBD»` has been silently filled in — diff the
      gap list in `current-issues.md` against the pack as generated
- [ ] **NEGATIVE:** no marketing or legal string claims zero liability without
      the statutory-safety caveat
- [ ] Part 14 Risk Register reviewed; Risks #1 and #3 resolved, or the phase is
      **not complete**
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §44 → Definition of Done → every module → the full test suite → sign-off.
§48 → open questions → resolved or Owner-accepted → `decision-log.md` entries.
