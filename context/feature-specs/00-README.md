# Feature Specs

**These are the interim stand-in for UX Architecture Part 5**, which does not
exist. If Part 5 arrives, it outranks the screen-level guidance here and every
affected spec must be reconciled. Logged as D2 in `current-issues.md`.

One business behaviour per spec. Small enough to implement, verify, review and
roll back in a single focused session. Ordered by business dependency and mapped
to PRD §45 phases. **The ordering may not be reshuffled for technical
convenience.**

Every spec is executed with the same instruction, verbatim:

> *Read `context/feature-specs/NN-name.md`. Mark it in progress in
> `context/progress-tracker.md`. Implement it exactly as specified, nothing more.
> Then verify against its checklist.*

**Fresh session per spec.**

Specs cite the PRD, UX Architecture and Design System by section rather than
restating them. Read the citation. Values are named, never invented — every
number lives in configuration per `code-standards.md`.

| Phase | Specs |
|---|---|
| 0 Substrate | 01-07 |
| 1 Evidence and offline | 08-10 |
| 2 Sales and Gate 1 | 11-15 |
| 3 QC, supplier, container | 16-22 |
| 4 Technician | 23-27 |
| 5 Customer, NOC, AMC | 28-30 |
| 6 Exceptions, admin, owner | 31-34 |
| 7 Hardening | 35-36 |
