# Decision Log — DURABLE

Every human decision, its date, its reason, and what it supersedes. This is what
a session six months from now reads to understand why something is the way it is.

Never delete a row. A reversed decision gets a new row that names the row it
supersedes.

---

## Format

```
| Date | Decision | Reason | Supersedes | Decided by |
```

---

## Decisions carried into the pack at generation

| Date | Decision | Reason | Supersedes | Decided by |
|---|---|---|---|---|
| Pack v1 | Simple modular monolith; Next.js / React / TS / Tailwind / Postgres / Prisma / PWA+IndexedDB / Vitest / Playwright | Five payment gates are business complexity; they do not justify five services. PRD §48.5 leaves the stack open | — | Master prompt §6 |
| Pack v1 | One `architecture.md`; `simple-architecture.md` merged into it | Two architecture files invite contradiction | — | Master prompt §5.2 |
| Pack v1 | Demo is a separate schema/tenant, never a boolean flag on shared tables | PRD §6.2: a flag alone is a single point of failure for any query that forgets to filter it | — | PRD §6.2 |
| Pack v1 | Feature specs are the **interim stand-in for UX Arch Part 5**, explicitly marked | Part 5 does not exist. If it arrives it outranks these specs | — | Master prompt §2 |
| Pack v1 | Where PRD and DS give different strictness for the same rule, the stricter value applies | Never weaken. The stricter value satisfies both sources | — | Master prompt §4.3 |
| Pack v1 | Spec list adopted verbatim, all 36, in the given order, no deviations | Ordering is business-dependency ordering and may not be reshuffled for technical convenience | — | Master prompt §7.4 |
| Pack v1 | The pack references PRD §§43-48 by section number and does not paraphrase them | Paraphrase creates a weaker second copy that drifts | — | Master prompt §2 |

---

## AWAITING HUMAN DECISION

Two remain genuinely open. They are tracked in `current-issues.md`.

| # | Question | Blocks | Answer |
|---|---|---|---|
| Q3 | Does Gate 2 (QC clearance) have **any** override path, or is it as hard as Gate 3? | spec 17 | *(awaiting — interim: hard, no override, per PRD §4.2's own default)* |
| Q4 | Spec 22 (triple-key) is Phase 3, but Key 2 is a technician biometric on a **registered device** and the technician app is Phase 4. Move technician identity and device binding into Phase 3? | specs 22, 23 | *(awaiting — does not block frontend prototype)* |

---

## Decisions made during implementation

| Date | Decision | Reason | Supersedes | Decided by |
|---|---|---|---|---|
| 2026-09-07 | Q1 resolved: "Pending" **is** permitted as a money-state label (`Pending`→`Cleared`), banned only as a bare **lifecycle/workflow status** string | Received `01_AIEC_UX_Architecture.md` directly: the Law VI Money template itself reads `₹2,800 / added to Pending / Step 6 verified · 11:04 / Clears Friday · Step 7 open` — the source that states the forbidden-lexicon rule is the same source that uses "Pending" as a money state. DS §7.2's ban is about a *bare, unqualified* status word standing in for the five-slot status grammar; a money state inside the four-part Money template is a different grammatical slot, not a lifecycle status | C1 (current-issues.md) | Resolved from primary source, not invented |
| 2026-09-07 | Q2 resolved: Sunlight accent is `#E8451F` (saffron-red), per Design System §2.2, over the PRD's generic "white/orange" | PRD §7's "white/orange" is a one-line design-rationale gloss in a device/UX requirements table, not a hex spec. DS §2.2 gives the actual token value and states its own reason for choosing red-leaning saffron over amber: "so it cannot be confused with the amber transit pin." UX Architecture Part 0.2 independently names this exact collision and resolves it via the reserved-spectrum rule (pins own lifecycle hues, controls own role accent) — DS §2.2 is that resolution already applied, not an open conflict | C2 (current-issues.md) | Resolved from primary source, not invented |
| 2026-09-07 | C3 resolved: edge dead-zone is **16px** (24px at bottom), per DS §3.2 | DS §3.2 explicitly states the PRD's 8px and sets 16px/24px as a deliberate strengthening ("the system sets 16px"), not a contradiction — never-weaken rule applies and the stricter value satisfies both | C3 (current-issues.md) | Resolved from primary source |
| 2026-09-07 | C5 resolved: offline requirement cites **Non-Negotiable 5**, not Law 12 | Confirmed against PRD §4.3 (NN5: "Offline must work") and §4.1 Law 12 (zero-risk doctrine, a different rule) directly — §27's "Law 12" reference is a citation slip in the PRD's own text | C5 (current-issues.md) | Resolved from primary source |
| 2026-09-07 | C7 (new, found while building the prototype) resolved: reserved Slate safety red `#FF4D3D` is used for the SOS control only; a safety-critical instruction line (e.g. "Harness mandatory for this step") is rendered in high-contrast ink + bold weight, not the reserved red | DS §2.2 states plainly, for the token itself: "`safety #FF4D3D` — SOS only, no other element may use this value." UX Architecture 2.6's looser "safety content... uses the reserved safety red" is read as referring to the SOS control specifically (the section's own worked example is the permanent SOS button), not every safety-flagged line — the stricter, more specific, token-level rule wins per the never-weaken principle. Logged as C7 in `current-issues.md`, not silently applied — flag if this reading is wrong | — | Resolved from primary source, flagged for confirmation |
| 2026-09-07 | C6 resolved: **5 base themes** (Sunlight/Slate/Premium/Command/Executive) **plus 4 named variants** (Sunlight aspirational, Slate judicial, Command light, Command warehouse) across 9 roles — not 9 separate themes | PRD §7's device/theme table lists exactly 5 role→theme rows. UX Architecture Part 2's 9 role sections each declare a theme in the form `Theme` or `Theme, variant` (e.g. "QC · *Slate, judicial variant*", "Supplier · *Command, warehouse variant*") — variants share a base theme's tokens, they are not additional themes | C6 (current-issues.md) | Resolved from primary source |
