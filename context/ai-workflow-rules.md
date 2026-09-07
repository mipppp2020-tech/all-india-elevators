# 5 — AI Workflow Rules

## Incremental and spec-driven

One feature spec per session. Fresh session per spec. A stale conversation is how an agent forgets a decision made four features ago and breaks three others.

## The execution prompt — verbatim, unvaried

> *Read `context/feature-specs/NN-name.md`. Mark it in progress in `context/progress-tracker.md`. Implement it exactly as specified, nothing more. Then verify against its checklist.*

Do not add scope. Do not "while I'm here". Do not refactor an adjacent module. If you find something worth doing that is not in the spec, write it into `current-issues.md` and continue.

## When to split a spec

Split when any one of these is true: the slice touches more than one payment gate · it requires a new external provider · it changes both a state machine and a UI surface that another spec already owns · its verification checklist exceeds what one session can honestly run. Record the split in `progress-tracker.md` with the new numbering.

## Handling missing requirements — never infer

Where a source is silent, **classify and stop**:

| Classification | Means | Route to |
|---|---|---|
| `PRD GAP` | The PRD does not cover it and should | `current-issues.md`, severity, decision needed |
| `HUMAN DECISION REQUIRED` | A product choice, not an engineering one | `current-issues.md` -> `decision-log.md` on answer |
| `CONFIGURATION REQUIRED` | A number or catalogue AIEC must supply | config surface, left empty and flagged |
| `LEGAL/COMPLIANCE REVIEW REQUIRED` | Statute, licensing, money structure, biometrics | `current-issues.md`, blocks the slice |

This binds hardest on statutory and safety matters, exact SOP steps, prices, penalties, rewards, and vendor commitments. Never fill one of these in to keep moving.

## The non-negotiable prohibitions

An agent may **suggest** any of the following. It may never **do** them without explicit human approval:

- remove or soften a gate
- change a threshold
- alter payment or margin logic
- change authorization
- replace camera evidence with upload
- downgrade an offline requirement
- modify the SOP catalogue
- change role authority
- touch the demo/production boundary
- introduce an external provider
- perform an irreversible migration
- alter anything the approved frontend baseline established

## AIEC-specific prohibitions, restated so they can be checked

- Do not build a gallery-import affordance, a disabled-and-hidden upload path, or a "choose file" fallback anywhere in an evidence flow. Not disabled. **Not built.** **[SOURCE — NN1]**
- Do not implement a margin floor as UI validation. **[SOURCE — NN2]**
- Do not allow any code path where the actor performing work can approve it. **[SOURCE — NN3]**
- Do not let any time or early-completion bonus reach a step flagged safety-critical. **[SOURCE — NN4]**
- Do not make any field capture depend on connectivity. **[SOURCE — NN5]**
- Do not add an override affordance to the triple-key unlock, or a progress indicator implying 2 of 3 keys is partial progress. **[SOURCE — PRD §18, §30 #9]**
- Do not collect a field worker's location after check-out. **[SOURCE — §35.7]**
- Do not author SOP step content. Build the engine; load the catalogue as configuration. **[SOURCE — §20.5]**

## Protected files

Never modified without explicit human instruction: the three source documents · everything in `context/` · `components/ui/*` · migrations already applied · anything `services/policy/` owns.

`progress-tracker.md`, `current-issues.md` and `iteration-log.md` are the exceptions — they are written every iteration by design.

## Doc-sync discipline

If implementation changes architecture, scope, or standards, update that file **before** continuing — not after, not at the end of the session. A spec that turns out to be wrong is corrected in the spec first, then in code. Code that disagrees with an approved context file is the code that is wrong.

## The iteration loop

```
READ CONTEXT -> PLAN -> IMPLEMENT ONE SLICE -> VERIFY ->
UPDATE PROGRESS - ISSUES - LOG -> COMMIT -> COOLDOWN -> STOP
```

Autonomous does not mean uncontrolled. The full iteration protocol — explore before assuming a structure, plan, check the plan against the business rules, implement — is in `autonomous-build-rules.md`.

## Debugging discipline

When something breaks: paste the error and its context into `current-issues.md` and **analyse and propose before executing**. Wait for the green light, then run the fix. That file states why.

`current-issues.md` **must never contain tokens, keys, or PII.** In the reference build this methodology comes from, that file leaked a JWT and an automated review flagged it as critical.

## Human checkpoints

Mandatory at `FRONTEND_REVIEW_GATE`. Also required when: a source conflict is found · a safety rule is ambiguous · pricing is unclear · authoritative SOP content is needed · a major architectural change is proposed · a new provider is introduced · a legal/compliance dependency blocks progress.

## Pre-commit checklist

See `code-standards.md`. Run it. Do not commit past a failing line.
