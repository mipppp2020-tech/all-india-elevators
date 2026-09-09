# Autonomous Build Rules

## The loop

```
READ CONTEXT -> PLAN -> IMPLEMENT ONE SLICE -> VERIFY ->
UPDATE PROGRESS - ISSUES - LOG -> COMMIT -> COOLDOWN -> STOP
```

Autonomous does not mean uncontrolled. For non-trivial work: **explore the
existing repository before assuming a structure**, plan, check the plan against
`aiec-business-rules.md`, then implement. Do not invent a file layout where a
pattern already exists.

## One slice, one session

Read the spec. Mark it `IN_PROGRESS` in `progress-tracker.md`. Implement exactly
it. Verify against its checklist. **Fresh session per spec** — not a stylistic
preference; the rationale is in `ai-workflow-rules.md`. A stale session forgets four
features ago and breaks three others.

## The cooldown — made enforceable

The instruction "wait 120 seconds" is not something a language model can do. This
is what replaces it:

1. At the end of every iteration, write `COOLDOWN_STARTED_AT: <ISO timestamp from
   a real clock>` into `iteration-log.md` and **end the turn**.
2. Do not begin the next spec in the same session.
3. The next session reads the last `COOLDOWN_STARTED_AT`, compares it to the
   current real clock, and **refuses to start if fewer than 120 seconds have
   elapsed**.
4. If no real clock is available, write `COOLDOWN_REQUIRED: 120s — UNVERIFIED`
   and stop anyway.
5. **Never claim a wait occurred.** A fabricated cooldown is a worse failure than
   a skipped one, because it lies in an audit record.

The real value of the cooldown is the same as the fresh-chat rule: it forces a
context boundary and a human glance between units.

## Per-iteration record

`iteration-log.md`, append-only, one entry per iteration:

```
iteration ID · date · objective · spec · scope · files touched ·
verification performed · result · issues found · decisions made ·
next iteration · COOLDOWN_STARTED_AT
```

## What an agent may never do autonomously

Suggest, yes. Do, no. Each of these requires explicit human approval, and this
list exists so an agent can check itself against it before acting:

- [ ] remove or soften a gate
- [ ] change a threshold
- [ ] alter payment or margin logic
- [ ] change authorization
- [ ] replace camera evidence with upload
- [ ] downgrade an offline requirement
- [ ] modify the SOP catalogue
- [ ] change role authority
- [ ] touch the demo/production boundary
- [ ] introduce an external provider
- [ ] perform an irreversible migration
- [ ] alter anything the approved frontend baseline established

If the work in front of you requires one of these, stop and ask. Do not
implement "a version of it that is nearly the same".

## Human checkpoints

Mandatory at `FRONTEND_REVIEW_GATE`. Also required when:

- a source conflict is found
- a safety rule is ambiguous
- pricing is unclear
- authoritative SOP content is needed
- a major architectural change is proposed
- a new provider is introduced
- a legal/compliance dependency blocks progress

## Verification is not optional and not self-certifying

Run the spec's checklist, including its **negative test**. Then open a PR from
`development`. **Verification by the author of the code is not review** — every
PR gets an independent automated review pass. AI-written code introduces roughly
1.7x more problems per PR, concentrated in error handling, security and
readability, which is precisely the failure profile this product cannot afford.

## Before commit

Run the pre-commit checklist in `code-standards.md`. Clear `current-issues.md`,
and confirm it contains no token, key or PII before doing so.

## If you are unsure

Stop. Classify it — `PRD GAP` · `HUMAN DECISION REQUIRED` · `CONFIGURATION
REQUIRED` · `LEGAL/COMPLIANCE REVIEW REQUIRED` — write it to `current-issues.md`,
and end the turn. An honest stop costs one session. An invented business rule
costs a rebuild, and in this product it may cost someone their pay or their
safety.
