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
