# Project Guidance

ALL INDIA ELEVATORS COMPANY (AIEC) — four-sided elevator-services marketplace.
Motoko canister on the Internet Computer + React 19 / TypeScript frontend.

**Read before your first change:**

- [docs/collaboration-framework.md](docs/collaboration-framework.md) — how work
  gets done here, and why the rules are the rules.
- [docs/domain-invariants.md](docs/domain-invariants.md) — what must always be
  true: the job lifecycle, the money model, the RBAC matrix, the audit rules.
- [docs/findings-register.md](docs/findings-register.md) — what is currently
  broken, with file, line, and reproduction.

## User Preferences

[No preferences yet]

## Verified Commands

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

- **generate bindings**: `pnpm bindgen` This step is necessary to ensure the frontend can call the backend methods.

_Last verified 2026-08-31: frontend install, `pnpm typecheck`, and `pnpm check`
all exit 0. The Motoko toolchain (`mops`, `moc`) is not installed in every
sandbox — check before assuming backend commands will run._

## Learnings

**Green CI proves nothing at the frontend/backend seam.** `typecheck` and
`check` both pass with ten confirmed defects present, three of them critical.
Thirty `as unknown as` casts exist specifically to stop the compiler from
seeing the mismatch. Verify against real canister data, not `mockData.ts`.

**There is one job-state vocabulary, and it lives in `src/backend/types/jobs.mo`.**
Eleven states, linear, two legal back-transitions. Bindgen emits them as
lowerCamelCase strings (`"pendingSig"`); the UI enum uses SCREAMING_SNAKE
(`"PENDING_SIGN"`). These never match by direct comparison. The UI's eight
extra states (`PAID`, `CANCELLED`, `DISPUTED`, …) cannot be produced by the
backend at all — they are mock-only.

**`DESIGN.md` is not a spec.** Its 11-state table and colour system describe a
product that was never built and match neither the backend nor `StatusBadge.tsx`.
Treat it as intent; `domain-invariants.md` is the record of what exists.

**Money is `Nat` paise, rates are basis points.** `8500_00` is ₹8,500.00,
`1500` is 15%. No floats anywhere. The conservation invariant — payout +
platform revenue must equal `jobAmount` — is currently violated by the GST
handling (finding F-02).

**Every public canister method needs its own role gate.** The transition graph
is not an authorisation check. Copy the pattern in
`src/backend/mixins/jobs-api.mo:117` (`assignTechnician`): resolve role, reject
explicitly, act, append audit. `updateJobState` is the counter-example — it
resolves the role and never uses it.

**Compliance gates belong in the canister.** `validateJobCompliance` is a
`query` the client can simply not call. A control the caller can decline is not
a control.

**Bindings are generated.** `src/frontend/src/backend.d.ts` and
`src/frontend/src/declarations/` are build outputs of `pnpm bindgen`. Edit the
`.mo` file and regenerate; hand-edits get overwritten.
