# AIEC — AGENT COMMAND CENTRE

This is project memory, not documentation. Load it before writing any AIEC code.

## Load order — every session, before any work

```
1. context/project-overview.md
2. context/architecture.md
3. context/ui-context.md
4. context/code-standards.md
5. context/ai-workflow-rules.md
6. context/progress-tracker.md
Then: the AIEC extension file(s) relevant to this slice, then the feature spec,
then the cited PRD sections. Never work from chat history alone.

Update progress-tracker.md after every meaningful change.
If implementation changes architecture, scope, or standards — update that file
BEFORE continuing.
```

## Source-of-truth hierarchy — never invert

1. `AIEC_Platform_Master_PRD.md` — business truth, 48 sections, wins every conflict
2. Human decisions recorded in `context/decision-log.md`
3. `01_AIEC_UX_Architecture.md` and `02_AIEC_Design_System.md` — interface and visual truth where the PRD is silent
4. Approved context files in this pack
5. Feature specifications
6. Human feedback during implementation
7. Engineering inference directly supported by the sources
8. Implementation preference

When a generated file conflicts with the PRD: the PRD wins, the conflict is named in `context/current-issues.md`, and it is not silently resolved.

## The seven rules that can never be broken

1. **No invented business rules.** Where a source is silent, classify and stop: `PRD GAP` · `HUMAN DECISION REQUIRED` · `CONFIGURATION REQUIRED` · `LEGAL/COMPLIANCE REVIEW REQUIRED`. Route it to `current-issues.md`. Do not fill the gap.
2. **No weakening.** The 12 Laws, 5 Gates and 5 Non-Negotiables ship at full force. "Should" is not "must". "Validated" is not "no code path exists".
3. **No inline literals.** Every rupee figure, threshold, radius, duration, hex value and pixel value comes from configuration or a design token. See `context/code-standards.md`.
4. **Provenance on every rule.** `[SOURCE]` · `[SOURCE/INFERENCE]` · `[INFERENCE]` · `[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT]` · `[LEGAL/COMPLIANCE DEPENDENCY]` · `«TBD / PRODUCT DECISION REQUIRED»`. An untagged rule is a defect.
5. **Server-side enforcement.** Every gate, every authorization check, every margin floor, every sequence lock is enforced server-side with object-level authorization before any mutation. UI enforcement is not enforcement.
6. **One slice at a time, fresh session per spec.** Read the spec, mark it in progress, implement exactly it, verify against its checklist. Nothing more.
7. **Protected files** — never modified without explicit human instruction: the three source documents · everything in `context/` · `components/ui/*` (library outputs) · migrations already applied · anything the policy engine owns.

## The frontend gate

Build order is fixed: sources → context pack → business flow → UX architecture → **clickable prototype with realistic mock data → HUMAN REVIEW** → refinement → `FRONTEND_BASELINE_V1` → contracts → database → policy engine → backend → integrations → testing → hardening.

At the gate, write `FRONTEND_REVIEW_GATE: AWAITING HUMAN APPROVAL` in `context/progress-tracker.md` and stop. Full criteria in `context/frontend-review.md`.

## The cooldown

At the end of every iteration, write `COOLDOWN_STARTED_AT: <ISO timestamp from a real clock>` into `context/iteration-log.md` and **end the turn**. Do not begin the next spec in the same session. The next session compares that timestamp to a real clock and refuses to start if under 120 seconds. If no real clock is available, write `COOLDOWN_REQUIRED: 120s — UNVERIFIED` and stop anyway. **Never claim a wait occurred.** A fabricated cooldown is worse than a skipped one, because it lies in an audit record.

## Never do these autonomously — suggest, do not do

Remove or soften a gate · change a threshold · alter payment or margin logic · change authorization · replace camera evidence with upload · downgrade an offline requirement · modify the SOP catalogue · change role authority · touch the demo/production boundary · introduce an external provider · perform an irreversible migration · alter anything the approved frontend baseline established.

Details live in the files this points to. Read them.

---

## Verified build commands (this stack)

The stack is Internet Computer / Motoko + Vite/React, not the pack's default
Next.js/Postgres/Prisma recommendation — see `context/architecture.md` §"Position"
and `context/decision-log.md` (2026-09-07 entry) for the adaptation and why.

**Frontend** (run from `src/frontend/`):

- **install**: `pnpm install --prefer-offline`
- **typecheck**: `pnpm typecheck`
- **lint fix**: `pnpm fix`
- **build**: `pnpm build`

**Backend** (run from `src/backend/`):

- **install**: `mops install`
- **typecheck**: `mops check --fix`
- **build**: `mops build`

**Backend and frontend integration** (run from root):

- **generate bindings**: `pnpm bindgen` — required so the frontend can call the
  backend's canister methods.
