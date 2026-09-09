# Frontend Review — the hard gate

An agent left alone will build infrastructure first, because infrastructure is
easier to feel productive in. **This file exists to stop that.**

## The fixed sequence

```
sources -> context pack -> business flow -> UX architecture ->
clickable prototype with realistic mock data -> HUMAN REVIEW ->
refinement -> FRONTEND_BASELINE_V1 -> contracts -> database ->
policy engine -> backend -> integrations -> testing -> hardening
```

No database work, no API implementation, no provider integration before the gate
passes.

## What the prototype must demonstrate

With **realistic mock data, not empty placeholders**:

- [ ] Every role's home surface, in its own theme — all nine roles
- [ ] **The map-first home** (Law 2 — the map is the app; list is a secondary
      toggle), with the universal legend and shape-coded pins
- [ ] The **full lifecycle including every blocked state**, each one naming its
      lock, its key, its owner and its consequence (Interface Laws I and II)
- [ ] **All five payment gates as the user meets them** — not as admin screens
- [ ] **Evidence capture with no gallery affordance present anywhere in the code
      path** — verified by reading the code, not the screen
- [ ] The **triple-key unlock panel**, including the 2-of-3 state that offers no
      partial progress and no override affordance
- [ ] Technician SOP step · QC checklist with PASS and FAIL visually symmetrical
      · supplier container · customer journey · rider capture · admin alert
      queue · owner dashboard
- [ ] Every state: **offline · syncing · stale · failed · retry ·
      permission-denied · loading · empty · error · blocked · waiting**
- [ ] **All three languages, including Devanagari layout** at full length
- [ ] **The five breakpoints, portrait and landscape, at 200% font scale**

## The falsification test — run all six on every screen

Stated in `ui-context.md`. Run it here, screen by screen, and record which screens
failed which check. **One failure is a redesign, not a backlog ticket** — do not
carry a failure into the gate as a known issue. **[SOURCE — UX Arch Part 1]**

## Time budgets measured at the gate

The eleven budgets in `ui-context.md` are pass conditions, measured on a
**₹8,000-class Android at 360px with a throttled connection** — not a developer's
phone. The two that fail most often and matter most: **rider capture 11s target /
15s failure**, and **admin alert to decision, 90s median**.
**[SOURCE — UX Arch Law X, Part 0.9]**

## Then stop

Write in `progress-tracker.md`:

```
FRONTEND_REVIEW_GATE: AWAITING HUMAN APPROVAL
```

and **do not proceed**. Not to contracts. Not to schema. Not to "just the auth
scaffold". Stop.

## On approval

Record `FRONTEND_BASELINE_V1` in `progress-tracker.md` with the date. Later
backend work **integrates with that baseline rather than redesigning it.**

Any later frontend change caused by a discovered business constraint requires all
four of: a stated reason · a spec update · a `ui-context.md` update · a
`decision-log.md` entry. An agent may **never** alter anything the approved
baseline established without explicit human approval.

## Why this gate is here

A prototype with realistic data is the cheapest place to discover that a gate is
confusing, that a status has no owner, that Marathi breaks a layout, or that the
90-second alert budget is impossible with the current card design. Discovering
any of those after the schema exists costs ten times more and usually gets
resolved by weakening the requirement — which is the failure this whole pack is
built to prevent.
