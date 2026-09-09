# Traceability Template

**Extends PRD §47's format rather than replacing it.** PRD §47 is a starter
matrix covering the gate-defining requirements; this template is the shape every
new row takes as the backlog is groomed.

## The chain

```
PRD requirement -> business rule -> product behaviour -> feature spec ->
implementation area -> acceptance test -> verification result
```

## Row format

| Req ID | Source requirement | PRD | Business rule | Behaviour | Spec | Implementation | Test | Result |
|---|---|---|---|---|---|---|---|---|

`Result` is one of: `NOT_STARTED · IN_PROGRESS · VERIFYING · BLOCKED · PASSED ·
FAILED`.

## Mandatory coverage

A row is **required** for every one of:

- each of the **12 Laws** (PRD §4.1)
- each of the **5 Payment Gates** (§4.2)
- each of the **5 Non-Negotiables** (§4.3)
- each **state transition** in §29 and in `project-state-machine.md`
- each of the **24 exception scenarios** (§30)
- each of the **11 time budgets** (UX Arch Part 0.9)

Nothing else is mandatory. Do not pad the matrix with rows that carry no rule.

## Rules

1. **Every row carries its provenance tag** — `[SOURCE]`, `[SOURCE/INFERENCE]`,
   `[INFERENCE]`, `[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT]`,
   `[LEGAL/COMPLIANCE DEPENDENCY]`, `«TBD / PRODUCT DECISION REQUIRED»`.
   An untagged row is a defect.
2. **Every Law, Gate and Non-Negotiable row names at least one negative test** —
   the test that proves the forbidden thing fails. See `acceptance-tests.md`.
3. **A row with no test is not `PASSED`.** Ever.
4. **A row whose requirement is `«TBD»` is `BLOCKED`, not `NOT_STARTED`**, and
   carries its gap ID from `current-issues.md`.
5. The `Implementation` column names an **area** — a module or component — not a
   line number. Line numbers rot.

## Seeded from PRD §47

PRD §47 already provides eighteen rows: `REQ-L1`, `REQ-L4`, `REQ-L6`, `REQ-L10`,
`REQ-L11`, `REQ-GATE1` through `REQ-GATE5`, `REQ-NN2` through `REQ-NN5`,
`REQ-UNLOCK-9`, `REQ-SEI`, `REQ-EVID-APPEAL`, `REQ-LOC-STOP`.

**Do not restate them here.** Extend them in place with the four columns this
template adds — business rule, behaviour, spec, and verification result — and add
rows for the Laws, transitions, exceptions and budgets §47 does not yet cover.

## Worked example row

| Req ID | Source requirement | PRD | Business rule | Behaviour | Spec | Implementation | Test | Result |
|---|---|---|---|---|---|---|---|---|
| REQ-UNLOCK-9 **[SOURCE]** | 2 of 3 keys, lock stays sealed, no override | §18, §30 #9 | 3 keys, one 5-min window, one geofence, payment cleared | Panel shows missing keys, no partial progress, no override affordance | 22 | `services/container/unlock.ts`, `TripleKeyPanel` | exhaustive combination test **+ NEGATIVE: no override endpoint, flag or admin action exists in code** | NOT_STARTED |
