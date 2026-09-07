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

These five were surfaced at pack generation. Q1, Q2 and (a related question,
C6 in `current-issues.md`) are resolved below, directly from the now-supplied
source documents. Q3-Q5 remain open.

| # | Question | Blocks | Answer |
|---|---|---|---|
| Q1 | Is "Pending" permitted as a **money-state** label while banned as a **lifecycle status**? DS §7.2 bans it; PRD §13.3 and UX Law VI require it | specs 02, 25 | **Resolved 2026-09-07** — see below |
| Q2 | Sunlight accent: accept the Design System's saffron-red over the PRD's stated "white/orange"? | spec 01 | **Resolved 2026-09-07** — see below |
| Q3 | Does Gate 2 (QC clearance) have **any** override path, or is it as hard as Gate 3? | spec 17 | *(awaiting)* |
| Q4 | Spec 22 (triple-key) is Phase 3, but Key 2 is a technician biometric on a **registered device** and the technician app is Phase 4. Move technician identity and device binding into Phase 3? | specs 22, 23 | *(awaiting)* |
| Q5 | `FRONTEND_REVIEW_GATE` scope: the demonstration list in `frontend-review.md`, or all 36 slices prototyped first? | the gate | *(awaiting)* |

---

## Decisions made during implementation

| Date | Decision | Reason | Supersedes | Decided by |
|---|---|---|---|---|
| 2026-09-07 | Stack is Internet Computer / Motoko + Vite/React (this repo's existing, working build), not the pack's default Next.js/PostgreSQL/Prisma recommendation. `context/architecture.md` "Position" and module-boundary sections rewritten to name the actual folders (`src/backend/lib/*.mo` + `mixins/*-api.mo`, stable-memory storage, a separate demo canister). | PRD §48.5 leaves the stack open; the repo already has a working ICP build predating this pack, and re-scaffolding a second backend runtime would be a major, unrequested architectural change. Confirmed via `AskUserQuestion` at pack-install time. | The stack line in `architecture.md` "Position" (pack v1) | Human (session AskUserQuestion, "Adapt the pack to ICP/Motoko") |
| 2026-09-07 | **Q1 resolved:** "Pending" is permitted, and required, as the `WLET`/wallet money-state label (PRD §13.3, §13.6, the ER table's `WLET.status`, and every R5/wallet screen description use `Pending`/`Cleared` explicitly). DS §7.2's forbidden-lexicon ban on "Pending" targets vague loading/system-status copy — it is grouped with "Processing", "In progress", "Awaiting approval", none of which are money states. These are two different senses of one English word, not one contradicted rule. | PRD §13.3 "Micro-credits land in Pending, become Cleared..."; the R5 Earnings screen literally reads "Pending vs Cleared"; UX Law VI requires the money state be shown at all times. DS's own forbidden list is a loading/error-copy smell-list, not a wallet-ledger vocabulary ban. | current-issues.md C1 | Human (session AskUserQuestion approved proceeding on source docs; resolution derived directly from the supplied PRD/DS text) |
| 2026-09-07 | **Q2 resolved:** DS §2.2's Sunlight accent `#E8451F` ("saffron-red — controls only, never a pin") is accepted as the precise implementation of PRD §7's general "white/orange" direction, not a conflicting value. PRD gives a colour family; DS gives the exact value engineered so the accent cannot be confused with the amber transit pin — that is DS doing exactly the job the source hierarchy assigns it ("authoritative for interface and visual questions the PRD does not decide"). | No PRD text states an exact hex for Sunlight; DS's choice does not fall outside the "orange" family PRD names, it specifies within it. | current-issues.md C2 | Human (same as above) |
| 2026-09-07 | **C6 resolved:** 5 themes total, not 9. "Command light" and "Command warehouse" (UX Arch Part 2 naming) are the same DS §2.2 light variant ("Light variant for Sales and Supplier inverts surface and ink, keeping the same rule"), applied to two roles — not a third palette. "Sunlight-aspirational" (Candidate) and "Slate-judicial" (QC) are the base Sunlight/Slate themes applied to a different role, not distinct palettes either. | DS §2.2 states the light variant explicitly for "Sales and Supplier"; no DS text gives a fourth or fifth palette for the other two named variants. | current-issues.md C6 | Human (same as above) |
