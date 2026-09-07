# 24 — SOP Engine — GATE 4

## Goal
A config-driven, evidence-gated, sequence-locked execution engine for the 24-step
installation — built without inventing a single step of its content.

## Source
PRD §20, §4.2 Gate 4, §4.3 NN4, §29.10, §20.5 · UX Arch §3.12 · backlog
**AIEC-013**. Provenance: **[SOURCE]** for the engine; the step catalogue is
`«TBD — AUTHORITATIVE SOP CONFIGURATION REQUIRED»`.

## Scope
The step catalogue schema and loader; step unlock; `WorkflowStep`; evidence
requirements per step; the nine-signal verification chain; the retry and
escalation ladder; the sequence lock; kit-pouch gating; safety-critical flagging;
Admin review queue emission on second failure.

## Out of scope
**Authoring any step's name, instructions, evidence list, duration, payment value
or safety flag.** Wallet credit mechanics (spec 25). Kit definitions (spec 18).

## Actors and authorization
Technician executes. Admin reviews frozen steps. **No actor can mark a step
verified by declaration.**

## Dependencies
01-23.

## Design decisions
`sop-policy.md` is authoritative. **`WorkflowStep` render order is fixed:** lock
state → instructions in the active language → video → **safety line** →
materials and kit → evidence requirements → value → primary action.

**The safety line sits above the primary action and cannot be collapsed.** The
safety content can never be scrolled past on the way to the shutter — *"safety
must visually dominate speed."*

The reward is shown **before** the step starts. The lock state names what
unlocked it and when.

## States and transitions
`SOPX`: Locked → Unlocked → In Progress → Verified / Rejected / Frozen / Revoked.
Project stays `InstallationInProgress`, unlocking the next step on each
verification. **[PRD §29.10, §29.4]**

## Business rules and invariants
- **GATE 4: no verified SOP evidence, no worker credit.** Credit fires only on
  status Verified after the multi-signal check. **A step can never be marked
  verified by declaration alone.**
- **Sequence lock:** step N+1 evidence is rejected if submitted before step N is
  verified — enforced **server-side against true server state**, including on
  offline replay.
- **Kit pouches gate at Steps 4/6/9/12/15/18/21/23** — fixed, not `«TBD»`.
- **NN4: steps flagged safety-critical are excluded from every time and
  early-completion bonus**, enforced by `assertSafetyStepNotBonused`, not by
  configuration discipline.
- **The nine checks produce signals; the pass/fail decision is a policy
  assertion**, not the model's opinion. Every AI decision logs its model or
  ruleset version.
- The retry ladder: all pass verifies and credits; one fail returns a **specific**
  retake instruction with two retries; two fails freeze the step into the Admin
  queue; three fails revoke access and rebroadcast the job with a surge bonus.
- **Every negative verdict carries `AppealPath`** (spec 10).
- **Configuration is versioned, reasoned, and non-retroactive** — a job keeps the
  catalogue version it started under.

## Requirements by surface
- **UI:** one step, one screen, fixed order; locked steps render a `KeyringGate`
  naming the step that opens them
- **Mobile:** 64dp minimum in the evidence path; 72dp shutter; landscape
- **Offline:** the full tree cached at check-in; steps and evidence queue in
  order; sync replays through the same guards
- **Evidence:** roughly 90 photos per job; each shot named, with a guide sentence
  and a reference image
- **API:** `POST /sopx/:id/start|submit`; `GET /sop/catalogue?version=`
- **Data:** `SOPX` per step execution; the catalogue as versioned configuration
- **Audit:** every attempt, every check result, every escalation, with versions
- **Idempotency:** a replayed submission does not double-credit
- **Localization:** step text, safety warnings and video subtitles in three
  languages; **a missing safety translation blocks release**
- **Error handling:** never generic — the source's own example is *"Retake photo
  2 — torque reading not legible"*

## Time budget
Per-step duration estimates come from the catalogue and are shown before start.

## Verification checklist
- [ ] The engine runs entirely from configuration; **no step content exists in
      code**
- [ ] All nine verification checks run and log individually
- [ ] The retry ladder produces the correct outcome at 1, 2 and 3 failures
- [ ] **NEGATIVE: a step cannot be skipped, even by direct API call with a valid
      session** — sequence lock enforced server-side
- [ ] **NEGATIVE:** step N+1 evidence submitted before step N verifies is
      rejected, live and on offline replay
- [ ] **NEGATIVE:** a kit pouch cannot open before its gating step verifies
- [ ] **NEGATIVE: a time or early-completion bonus cannot reach a step flagged
      safety-critical**
- [ ] **NEGATIVE:** no credit is issued for an unverified step
- [ ] **NEGATIVE:** the safety line cannot be collapsed or scrolled past
- [ ] **NEGATIVE:** no AI decision is written without its model/ruleset version
- [ ] DoD §44: all items — this is the highest-risk slice in the product
- [ ] No TypeScript errors, no lint errors, build passes

## Open gap
`«TBD — AUTHORITATIVE SOP CONFIGURATION REQUIRED»` — the full 24-step catalogue.
Only Step 6 is fully worked in the source. **Build the engine; do not author the
procedures.** Load an empty or partial catalogue and flag it. Gap G1.

## Traceability
GATE 4 / REQ-GATE4 → no verified evidence, no credit → `assertEvidenceVerified` →
`services/sop/` → sequence-lock bypass test. NN4 / REQ-NN4 → safety steps never
time-bonused → `assertSafetyStepNotBonused` → bonus-exclusion test.
