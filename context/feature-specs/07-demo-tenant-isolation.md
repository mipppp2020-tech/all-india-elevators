# 07 — Demo Tenant Isolation

## Goal
A demo that feels alive to an investor and is structurally incapable of touching
real money, real messages or real data.

## Source
PRD §6.2, §4.1 Law 10 · UX Arch Part 0.8, §3.25 · backlog **AIEC-002**.
Provenance: **[SOURCE]** for the isolation rules and the surface; **[RECOMMENDED
IMPLEMENTATION]** for the five-layer enforcement.

## Scope
Separate schema/tenant; tenant-scoped auth tokens; per-tenant network egress
allow-listing; demo runtime configuration containing **no production keys**; mock
payment provider; network-disabled outbound messaging; 24-hour auto-reset and
re-seed; one-way conversion; `DemoRibbon`; `RoleSwitcher`; the conversion bar; the
4-card coach overlay; the 8-tile role grid.

## Out of scope
Any role's real functionality. The seed **content** is configuration, not code.

## Actors and authorization
Anyone, with no signup. Demo tokens are scoped to the demo tenant only.

## Dependencies
01-06.

## Design decisions
`demo-mode.md` is authoritative. **The ribbon is a designed brand element, not a
warning banner** — it is on screen throughout every pitch this company ever
gives. The `RoleSwitcher` must complete six role changes in seven minutes **with
no loading state visible to the room**. The seed must be **visually alive on
second one**; an empty demo kills conversion.

## States and transitions
Demo session: entered → active → reset at the configured interval (source states
24 hours). Conversion: demo → real, **one
way, no data carryover**. Real → demo is impossible.

## Business rules and invariants
- **Law 10, five layers:** data (separate schema, **not a boolean flag**), config
  (no production keys present at all), network (egress allow-list), auth
  (tenant-scoped tokens), provider (mock payment, disabled messaging).
- **Map, GPS and camera stay genuinely live.** Only money and messaging are
  simulated — a fake GPS would itself be a mock data path, which Law 11 forbids.
- **Any attempt to reach a live payment or messaging endpoint from a demo session
  hard-fails at the network layer**, never silently succeeds.
- **A boundary-crossing attempt is a P0 security event.**

## Requirements by surface
- **UI:** persistent, undismissable orange ribbon on every screen; role grid;
  coach overlay on first entry; conversion bar at the bottom of every demo screen
- **API:** tenant guard middleware ahead of every route
- **Data:** distinct schema; the reset job re-seeds it exactly
- **Audit:** every crossing attempt logged as a critical security audit event
- **Offline:** demo works offline the same way production does
- **Localization:** ribbon, grid, overlay and conversion bar in three languages
- **Error handling:** a blocked demo call returns a clear, non-alarming message
  in demo, and a P0 alert in the admin console

## Implementation
`services/tenancy/`, `middleware/tenant-guard.ts`, `config/demo-tenant.ts`,
`jobs/demo-reset.ts`, `components/workflow/demo-ribbon.tsx`,
`role-switcher.tsx`.

## Time budget
Role switch: no visible loading state. Entry: instant, no password, no OTP.

## Verification checklist
- [ ] 24-hour reset runs unattended and restores the seed exactly
- [ ] The role switcher completes a six-role script with no visible load
- [ ] Map, GPS and camera are genuinely live inside demo
- [ ] **NEGATIVE:** a demo token cannot authorize any production endpoint —
      structurally, not by a branch
- [ ] **NEGATIVE:** a production token cannot enter demo
- [ ] **NEGATIVE:** cross-tenant read fails in **both** directions
- [ ] **NEGATIVE:** a demo session cannot resolve or reach a live payment or
      messaging host — verified at the network layer, not the application layer
- [ ] **NEGATIVE:** the demo runtime configuration contains no production key —
      verified by inspecting the running config, not the code path
- [ ] **NEGATIVE:** demo data does not carry over on conversion
- [ ] DoD §44: security reviewed, audit complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 10 / REQ-L10 → demo never mixed with production → five-layer isolation →
`services/tenancy/` → cross-tenant leak and network egress tests.
