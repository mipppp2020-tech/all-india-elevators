# The Expert Collaboration Framework

How work gets done on AIEC when more than one mind — human or model — touches
the codebase.

This is not a style guide. It exists because of a specific, measurable pattern
in this repository, and it is designed to kill that pattern.

---

## The finding this framework is built on

A full baseline audit of `main` (2026-08-31) turned up ten defects. Three are
critical. **Every single one is a seam defect** — not a logic error inside
someone's work, but a disagreement between two pieces of work that nobody
reconciled:

| Finding | Expert A believed | Expert B believed |
| ------- | ----------------- | ----------------- |
| F-01 | states are `"completed"` (backend) | states are `"COMPLETED"` (UI) |
| F-02 | GST is platform revenue | the client pays only `jobAmount` |
| F-03 | the transition graph *is* the guard | authorisation is per-method |
| F-04 | closure is gated (`project.json`) | the gate is a client-side query |
| F-07 | KPIs read `jobList` | jobs are written to `jobStore` |
| F-09/F-10 | the lifecycle has cancel and escalate | the lifecycle is linear, 11 states |

Nobody here was careless. Every individual piece is competently built — the
Motoko mixin composition is clean, the audit log is genuinely append-only, the
frontend is 45,000 lines of coherent product. The failures are all in the
half-inch between two people's work.

And the tooling cannot see them. `pnpm typecheck` and `pnpm check` both exit 0
with all ten defects present, because the seam is bridged by 30 `as unknown as`
casts — 28 of them at the canister boundary, where their entire function is to
stop the compiler from noticing. **Green CI on
this repo is evidence of nothing at the seams.**

So: the bottleneck on AIEC is not individual expertise. It is reconciliation.
This framework spends its rules there.

---

## I. Seams have owners

A seam is any boundary where two representations of the same idea must agree.
This codebase has five, and each one has a named authority. When
representations disagree, the authority wins — not the more recent commit, not
the louder argument.

| Seam | Authority | The rule |
| ---- | --------- | -------- |
| **Job lifecycle** | `src/backend/types/jobs.mo` | 11 states, linear. UI enums, mocks, and `DESIGN.md` conform to it or file to change it. |
| **Money** | `src/backend/lib/jobs.mo` `calcFinancials` | Integer paise, basis points. Must conserve `jobAmount`. |
| **Authorisation** | the role gate in each public method | No method ships without an explicit role decision. |
| **Wire types** | `pnpm bindgen` output | Generated, never hand-edited. `bigint` ids, `bigint` nanosecond timestamps, optional fields stay optional. |
| **Audit trail** | `ComplianceLib.appendAudit` | Every mutation writes one. Append-only, forever. |

The authorities are catalogued with their current invariants in
[domain-invariants.md](domain-invariants.md).

**Changing an authority is a first-class act.** It gets its own commit, it
updates `domain-invariants.md` in that same commit, and it lists every consumer
it breaks. A change to `types/jobs.mo` that does not mention the UI enum is
incomplete work, not fast work.

---

## II. The council, and what each seat is accountable for

Any non-trivial change is reviewed from every seat below that it touches. One
mind can hold all of them — this is a checklist for thinking, not a staffing
plan. What matters is that each seat asks its own question and that no seat's
silence is read as approval.

**The Motoko engineer.** Does every public method resolve the caller's role and
make an explicit decision? Does every mutation append an audit entry? Does the
transition graph still hold? Is there exactly one store for this data?

**The financial controller.** Everything is `Nat` paise and basis points — no
floats, no rupees, no rounding by division without stating who eats the
remainder. Does the money conserve? Is the GST split derived from data the
canister owns, not from a flag the client sent?

**The compliance officer.** Is the gate *in the canister*? A check the client
can decline is not a control. Is the audit entry sufficient to reconstruct who
did what, when, and why, years later, to a regulator who is not friendly?

**The frontend engineer.** Does live canister data flow through the adapter?
Are `ApiResult`s branched on `__kind__`? Are optionals unwrapped? Would this
component still be correct if `mockData.ts` were deleted tomorrow?

**The designer.** Does this match what `DESIGN.md` promises — or does it match
what the codebase actually does, and has the divergence been filed? Dark-mode
first, OKLCH tokens, no decorative motion.

**The security reviewer.** Who can call this? What happens when the caller is a
technician who is not assigned to this job, or a client who does not own this
building? Does a refusal say so, or fail silently?

**The skeptic.** The seat that carries this framework. Its only question:
*where did I assume the other side agrees with me, and did I check?* It has veto
over "it typechecks."

---

## III. Contract before implementation

For any change crossing a seam, write the contract first — in the commit
message, the PR body, or a comment. Three lines is enough:

```
Backend emits:  state: "pendingSig"    (JobState variant, bindgen string)
UI expects:     JobState.PENDING_SIGN  ("PENDING_SIGN")
Bridge:         adapters/job.ts — backendJobToUiJob()
```

If you cannot write the third line, you do not have a design yet. F-01 is what
happens when the third line is `as unknown as`.

**`as unknown as` is banned at the canister seam.** It is the exact tool that
converts a type error you would have fixed in a minute into a runtime failure
you will find in production. Where a cast is
genuinely unavoidable, it is a one-line comment explaining why, and it goes in
the adapter — never in a component.

---

## IV. Definition of done

A change is done when all of these are true. Not most.

1. **It typechecks and lints** — `pnpm typecheck` and `pnpm check` from
   `src/frontend/`, `mops check --fix` from `src/backend/`. Necessary, and
   nowhere near sufficient.
2. **Bindings regenerated** if any public backend method or type moved —
   `pnpm bindgen` from the root, output committed.
3. **Every invariant it touches still holds**, and any it changes is updated in
   `domain-invariants.md` in the same commit.
4. **It works against real canister data**, not just `mockData.ts`. If you
   cannot demonstrate that, say so explicitly rather than implying it.
5. **Findings are filed, not silently inherited.** Spotted something broken
   that is out of scope? It goes in
   [findings-register.md](findings-register.md) with a file, a line, and a
   reproduction. Fixing it is optional; recording it is not.
6. **The seams you crossed are named** in the commit message.

---

## V. What "no mediocrity" actually means here

Not verbosity. Not a rewrite. Three concrete habits:

**Trace it to a line.** "The analytics might be wrong" is noise. "`AnalyticsTab.tsx:238`
casts live jobs onto the mock type, so `COMPLETED_STATES.includes(j.state)`
compares `"completed"` to `"COMPLETED"` and every revenue KPI renders zero once
one real job exists" is work. If you cannot name the file and the input, keep
digging.

**Say what you did not do.** Scope discipline is not silence. A change that
fixes F-02's arithmetic but leaves the seeded demo financials stale is fine —
if it says so. It is a defect if it doesn't.

**Refuse the comfortable half-fix.** The comment at `jobs-api.mo:62` —
*"Technician can only see jobs assigned to them — we need their TechId, which we
don't have here"* — is an author who saw the hole, described it precisely, and
shipped the hole. Looking it up in `techStore` was ten lines. When you find
yourself writing that comment, write the ten lines instead.

---

## VI. Escalate rather than guess

Stop and ask a human when:

- **The money model is ambiguous.** F-02 has two defensible resolutions with
  different tax consequences. Picking one silently is not decisiveness.
- **A compliance control would be weakened**, including "temporarily."
- **The lifecycle needs a new state.** F-09 needs `CANCELLED` and `DISPUTED`,
  and that is a product decision with audit and financial consequences.
- **An invariant in `domain-invariants.md` has to break.**

Everything else — naming, structure, refactors, filing findings, fixing an
unguarded method — proceed. Do the work, state your assumptions, flag what you
assumed.

---

## VII. Working agreements

- **Branch** per the task's designated branch. Never push to `main`.
- **Commits** name the seam: `fix(jobs): gate updateJobState on assigned
  technician or admin [seam: authorisation]`.
- **`AGENTS.md`** is the entry point — verified commands and hard-won
  learnings. When you learn something the hard way, write it there so the next
  person doesn't.
- **Generated files** — `src/frontend/src/backend.d.ts`,
  `src/frontend/src/declarations/` — are build outputs. Fix the `.mo` and
  regenerate.
- **`mockData.ts` is scaffolding, not a fixture.** Every component that reads it
  is a component that has not been proven against the real backend.
