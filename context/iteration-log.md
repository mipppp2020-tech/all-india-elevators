# Iteration Log — APPEND-ONLY

One entry per iteration. Never edit a past entry. Never delete one.

The `COOLDOWN_STARTED_AT` line is an **audit record**, not a note to self. It
must come from a real clock. **Never claim a wait occurred** — a fabricated
cooldown lies in an audit record, which is worse than a skipped one.

Protocol, and what the next session does with this line:
`autonomous-build-rules.md` §cooldown. Do not restate it here.

---

## Entry template

```
### ITER-NNN
- date:
- objective:
- spec:
- scope:
- files touched:
- verification performed:
- result:
- issues found:
- decisions made:
- next iteration:
- COOLDOWN_STARTED_AT:
```

---

### ITER-000 — pack generation

- date: 2026-09-06
- objective: generate the AIEC Claude Code Context Pack
- spec: n/a — this is the pack itself
- scope: `CLAUDE.md`, `AGENTS.md`, `README.md`, 24 context files, 36 feature
  specs, 3 docs files
- files touched: all of the above; **no application code written**
- verification performed: consistency, force, provenance, actionability,
  no-filler, no-invention and falsification checks per master prompt §13; the
  eleven gate questions answered
- result: pack complete; 6 source conflicts and 20 gaps logged unresolved in
  `current-issues.md`; 5 questions seeded in `decision-log.md`
- issues found: UX Architecture Parts 4, 5 and 7 do not exist — logged as an open
  dependency; the specs are the interim stand-in for Part 5
- decisions made: see `decision-log.md`, "carried into the pack at generation"
- next iteration: `01-design-tokens-and-themes` — **but Q1 and Q2 in
  `decision-log.md` should be answered first**
- COOLDOWN_STARTED_AT: 2026-09-06T00:00:00Z

### ITER-001 — Rider role, production code round 2

- date: 2026-09-08
- objective: continue the human-directed production-code frontend build
  (still pre-`FRONTEND_REVIEW_GATE`) with the next flagship role
- spec: none formally opened — this is the same deliberate, human-directed
  compression of the spec sequence already recorded for the canvas and the
  first production-code round (`progress-tracker.md` session notes,
  2026-09-07)
- scope: Rider role only — mock data, hooks, i18n (EN/MR/HI), page,
  role/App wiring
- files touched: `src/frontend/src/{mocks/aiecData.ts, hooks/aiec/
  useAiecData.ts, i18n/{en,mr,hi}.json, pages/aiec/rider/index.tsx,
  theme/roles.ts, App.tsx}`, `context/progress-tracker.md`
- verification performed: `pnpm typecheck`, `pnpm check` (biome — 2 a11y
  findings fixed: `noSvgWithoutTitle`, `useSemanticElements`), `pnpm build`,
  all clean; real-browser (Playwright) smoke test at 390px and 834px widths
  covering initial render, the CAPTURE mutation flow, and an EN→MR language
  switch — all correct
- result: 4 of 9 roles now real code (Rider, Customer, Technician, Admin);
  committed `77de063`, pushed to `claude/aiec-git-project-setup-zbdouo`
  (PR #13)
- issues found: no design-system token exists for a map "your live
  position" marker — canvas used a literal hex that collides with the
  `sales` lifecycle hue; substituted the theme's accent token and logged
  as `current-issues.md` G25 rather than copying the literal
- decisions made: none beyond G25's interim substitution
- next iteration: another flagship role (Sales Desk, QC, Supplier,
  Candidate or Owner) if human direction continues in this vein, or
  `FRONTEND_REVIEW_GATE` approval / refinement feedback if not
- COOLDOWN_STARTED_AT: 2026-09-08T14:37:39Z

### ITER-002 — Sales Desk role, production code round 2

- date: 2026-09-08
- objective: continue the human-directed production-code build with the
  next flagship role
- spec: none formally opened — same deliberate compression as ITER-001
- scope: Sales Desk role only — mock data, hooks, i18n (EN/MR/HI), page,
  a shared `formatRupees` utility, role/App wiring
- files touched: `src/frontend/src/{mocks/aiecData.ts, hooks/aiec/
  useAiecData.ts, i18n/{en,mr,hi}.json, pages/aiec/sales-desk/index.tsx,
  lib/utils.ts, theme/roles.ts, App.tsx}`, `context/progress-tracker.md`
- verification performed: `pnpm typecheck`, `pnpm check`, `pnpm build`, all
  clean; real-browser (Playwright) smoke test at 1100px and 390px widths,
  including dragging the margin slider past the hard floor (confirmed it
  stops exactly at the 20% wall) and the send-counter flow
- result: 5 of 9 roles now real code (Rider, Sales Desk, Customer,
  Technician, Admin); committed and pushed to
  `claude/aiec-git-project-setup-zbdouo` (PR #13)
- issues found: caught and fixed a real bug during smoke testing — the
  margin-percentage cost-basis formula was inverted (`wall / 0.8` instead
  of `wall * 0.8`), which displayed negative margins; also confirmed the
  canvas's literal margin-bar colors collide with the lifecycle ramp's
  reserved hues and substituted theme-semantic tokens instead (no new
  gap logged — this one resolves directly from the already-sourced
  Reserved Spectrum rule, not a genuine open question)
- decisions made: none beyond the substitution above
- next iteration: another flagship role (QC, Supplier, Candidate, Owner)
  if human direction continues, or `FRONTEND_REVIEW_GATE` approval /
  refinement feedback if not
- COOLDOWN_STARTED_AT: 2026-09-08T15:24:59Z

### ITER-003 — QC Inspector role, production code round 2

- date: 2026-09-09
- objective: continue the human-directed production-code build with the
  next flagship role
- spec: none formally opened — same deliberate compression as ITER-001/002;
  overlaps feature-specs/17-qc-clearance.md (Gate 2) for the business rules
  honored (ALL-PASS-only cascade, mandatory photo/note, equal-weight verdict
  controls)
- scope: QC Inspector role only — mock checklist data, hooks, i18n
  (EN/MR/HI), page, role/App wiring
- files touched: `src/frontend/src/{mocks/aiecData.ts, hooks/aiec/
  useAiecData.ts, i18n/{en,mr,hi}.json, pages/aiec/qc/index.tsx,
  theme/roles.ts, App.tsx}`, `context/progress-tracker.md`
- verification performed: `pnpm typecheck`, `pnpm check`, `pnpm build`, all
  clean; real-browser (Playwright) smoke test at 390px covering both
  outcome branches — a FAIL verdict with the note-gate blocking "Next item"
  until filled, then confirmed enabled after; a full 18-item all-PASS run
  reaching the "shaft cleared" screen; a separate run reaching the rework
  summary and sign-and-submit
- result: 6 of 9 roles now real code (Rider, Sales Desk, Customer, QC,
  Technician, Admin); committed and pushed to
  `claude/aiec-git-project-setup-zbdouo` (PR #13)
- issues found: PRD §14.1's checklist table names 8 groups with sourced
  sub-topics but states the total as 18 items — a literal split of the
  sub-topics yields ~26, not 18. Logged as `current-issues.md` G26
  (CONFIGURATION REQUIRED): shipped a demo 18-item roster that merges the
  sourced sub-topics down to 18, with the merge choice (not the vocabulary)
  flagged as an inference pending a human decision on the authoritative
  roster
- decisions made: none beyond G26's interim roster
- next iteration: another flagship role (Supplier, Candidate, Owner) if
  human direction continues, or `FRONTEND_REVIEW_GATE` approval /
  refinement feedback if not
- COOLDOWN_STARTED_AT: 2026-09-09T03:50:44Z
