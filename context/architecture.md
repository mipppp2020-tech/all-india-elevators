# 2 — Architecture

## The governing trade-off — stated once, cross-referenced everywhere

> **Keep the business system sophisticated. Keep the implementation straightforward.** Five payment gates are business complexity; they do not justify five services. A rich evidence model is business complexity; it does not justify a media platform.

## Position — ADAPTED to this repository's stack

**[HUMAN DECISION — 2026-09-07, see `decision-log.md`]** The pack's default
recommendation below this line was written against a green-field choice; this
repository already exists on a different, working stack. PRD §48.5 leaves the
stack open, so the existing choice stands and this file is corrected to match
it rather than the reverse. **Never re-scaffold Next.js/Postgres/Prisma into
this repo.**

**Simple modular monolith, on the Internet Computer.** React · TypeScript ·
Tailwind · Vite (not Next.js — no RSC, no file-based server routing; the SPA
lives at `src/frontend/`) · a single Motoko backend canister
(`src/backend/`, built with `mops`) for both application logic and storage ·
PWA with IndexedDB for the offline queue · Vitest/Playwright for frontend
tests, `mops test` / PocketIC for backend tests. No Docker — canisters build
to Wasm via `dfx`/`mops`, deployed to the IC (or the Caffeine hosting this
project already runs on).

**Not by default:** microservices · Kafka · Kubernetes · service mesh · event
sourcing · CQRS · multiple databases · workflow engines · distributed caching
· premature decomposition · a second (non-IC) backend runtime. Introduce any
of these only against a concrete PRD requirement the single canister cannot
satisfy, recorded in `decision-log.md` with the requirement cited.

### What replaces Postgres/Prisma

There is no relational database and no migration tool. The backend canister's
state **is** the database: Motoko stable variables / stable `Map`s hold every
record, surviving upgrades through orthogonal persistence. The *schema* is
the type definitions in `src/backend/types/*.mo`; the *migration* discipline
is: a stable type may gain fields, but an applied stable type may never be
narrowed or have a field repurposed without an explicit, human-approved
upgrade path (a stable-memory migration function run in `preupgrade`/
`postupgrade`). Treat shipped stable type definitions as the "applied
migrations" `code-standards.md` and `ai-workflow-rules.md` call PROTECTED.

## Module boundaries and folder ownership

Frontend keeps its existing shape; nothing here changes it:

```
src/frontend/src/components/ui/   design-system primitives — PROTECTED, library output
src/frontend/src/components/      the named workflow components (see ui-context.md)
src/frontend/src/pages/           one area per role surface (admin/, client/, compliance/, ...)
```

Backend module ownership follows the `lib/` (pure logic + state) +
`mixins/` (the actor-surface API, mixed into `main.mo`) pattern already
established by `assets`, `compliance`, `jobs`, `workforce`. Every pack
"service" below is a `lib/<name>.mo` + `mixins/<name>-api.mo` pair, not a
Next.js `services/` folder:

```
src/backend/lib/policy.mo            + mixins/policy-api.mo        the policy engine — PROTECTED, see policy-engine.md
src/backend/lib/id-generator.mo      + mixins/id-generator-api.mo  Damm, zone lookup, serial allocation      [PRD §28]
src/backend/lib/evidence.mo          + mixins/evidence-api.mo      capture receipt, perceptual hash, geofence, mock-location
src/backend/lib/offline-sync.mo      + mixins/offline-sync-api.mo  queue intake, idempotency                 [PRD §27]
src/backend/lib/payments.mo          + mixins/payments-api.mo      gates, escrow, webhooks, reconciliation   [PRD §13] (payments-api.mo already exists — extend, do not replace)
src/backend/lib/pricing.mo           + mixins/pricing-api.mo       cost ladder, margin floor, quote versions [PRD §10]
src/backend/lib/sop.mo               + mixins/sop-api.mo           config-driven step catalogue + verification[PRD §20]
src/backend/lib/container.mo         + mixins/container-api.mo     state machine, telemetry, triple-key      [PRD §17,18]
src/backend/lib/wallet.mo            + mixins/wallet-api.mo        ledger, cap, penalties, payouts           [PRD §13.3,21]
src/backend/lib/notify.mo            + mixins/notify-api.mo        channels + fallback chains                [PRD §33]
src/backend/lib/audit.mo             + mixins/audit-api.mo         append-only event store                   [PRD §35.8]
src/backend/lib/adapters/            thin provider interfaces (outcalls or stubs) [provider-adapters.md]
src/backend/lib/config.mo            + mixins/config-api.mo        ALL numeric business configuration — see code-standards.md; versioned records in stable storage, not a file
```

A module owns its `lib/`+`mixins/` pair. Cross-module reads go through the
owning module's exported functions, never another module's private state.

## Storage model

One backend canister's stable memory, not an external database. **Demo is a
structurally separate tenant, not a boolean flag on shared state** — PRD
§6.2 is explicit that a flag alone is a single point of failure for any query
that forgets to filter it. On this stack the strongest form of that isolation
is a **separate canister** for the demo tenant (its own stable memory, its
own canister ID) rather than a shared-store partition key, so a demo token is
*structurally* incapable of reaching production data because it never holds
production canister access at all. See `demo-mode.md`; this canister-split
approach should be confirmed there rather than assumed.

Append-only records: `AuditEvent`, `WalletLedgerEntry` (`WLET`), `Telemetry`,
quote versions, config versions — implemented as stable, monotonically-keyed
`Map`s that are only ever inserted into, never mutated or deleted from.
Immutable-once-sealed: `EVID` records and sealed packages (`hash` +
`locked_at`), signed `AGMT`, issued IDs — enforced by rejecting any update
call against a record once its seal/lock field is set, not by convention.
**[SOURCE — PRD §37]**

Offline durable queue lives in IndexedDB on the client. It is the client's
only source of truth until the canister acknowledges the call.
**[SOURCE — PRD §27]**

## Auth and access model

Google OAuth entry + phone OTP as the true identity binding **[SOURCE — PRD §6.1, §35.1]**. Phone is the primary identity key.

**RBAC is not sufficient.** Every read and every mutation also enforces **object-level authorization** at the data-access layer: a Customer reaches only their own `LIFT`/`AGMT`/`CMPL`; a Rider only their own `LEAD`; a Supplier only their own `CONT`/`PAYT`; a Technician only their own wallet and assigned jobs. **[SOURCE §5.2 + RECOMMENDED IMPLEMENTATION — PRD §35.2]** See `security-policy.md`.

Demo sessions issue tokens scoped to the demo tenant only; a demo token must be **structurally incapable** of authorizing a production call. **[RECOMMENDED IMPLEMENTATION — PRD §6.2]**

## The Event Spine — the one canonical object

Every module writes it. Every component renders from it. This is what makes nine role surfaces stay honest about the same reality, and it is what enforces role boundaries at the **contract** level rather than at screen-assembly time. **[SOURCE — UX Arch §3.0]**

```ts
Event {
  id            // MH-PUN-KOT-SOPX-0089-07-Q
  entity        // parent chain: LIFT-0089 → JOB → STEP
  at            // server timestamp, always. Device time is never trusted.
  actor         { type: 'human' | 'machine', id, role }
  verb          // 'verified' | 'rejected' | 'paid' | 'unlocked' | 'blocked' | ...
  gate?         { name, key: 'money' | 'proof', requirement, satisfied }
  proof[]       { evid_id, kind, geo, server_time, ai_result, thumb }
  money?        { delta, state: 'pending'|'cleared'|'held'|'deducted', reason }
  unlocked[]    // what this event opened
  custody?      { owner_role, owner_id, requirement, due_at, consequence }
  sla?          { target, elapsed, status }
  appeal?       { open, opened_at, resolve_by, paid_while_pending }
  visibility    { [role]: FieldMask }
}
```

Two rules that never bend **[SOURCE — UX Arch §3.0]**:

1. **A component may not render a field outside its role's mask.** Not hidden by CSS. **Not present in the payload.** The mask is applied server-side at serialisation.
2. **Server time only.** A device clock skew that shifts a technician's evidence out of a window costs them ₹2,800.

## Invariants the codebase may never violate

1. No entity exists without a server-issued ID; IDs are never client-generated, reused, reassigned or regenerated. **[SOURCE §28]**
2. No gate is satisfied by a client assertion. Every gate is a server-side guard executed before the mutation. **[SOURCE §4.2]**
3. No evidence enters the system from a gallery, an upload endpoint, or any path other than in-app capture. **[SOURCE §4.3 NN1]**
4. No price below the 20% margin floor is writable by any actor below Owner — a server-side numeric constraint, not validation. **[SOURCE §4.3 NN2]**
5. No lifecycle transition happens anywhere except through the state machine in `project-state-machine.md`. Screens never mutate lifecycle state.
6. No state-changing action completes without emitting an `AuditEvent`. **[SOURCE §44]**
7. No write endpoint is non-idempotent. **[SOURCE §44]**
8. Money is integer minor units. Never float. **[RECOMMENDED IMPLEMENTATION]**
9. No production code path contains mock or simulated data. Only the isolated demo tenant may use mocks. **[SOURCE §44, Law 11]**
10. Location collection for a field worker stops structurally at check-out — not display-stops, collection-stops. **[SOURCE §35.7]**
