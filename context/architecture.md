# 2 — Architecture

## The governing trade-off — stated once, cross-referenced everywhere

> **Keep the business system sophisticated. Keep the implementation straightforward.** Five payment gates are business complexity; they do not justify five services. A rich evidence model is business complexity; it does not justify a media platform.

## Position

**Simple modular monolith.** Next.js · React · TypeScript · Tailwind · PostgreSQL · Prisma · PWA with IndexedDB for offline · Vitest · Playwright · Docker where it earns its place. **[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT; PRD §48.5 leaves stack open]**

**Not by default:** microservices · Kafka · Kubernetes · service mesh · event sourcing · CQRS · multiple databases · workflow engines · distributed caching · premature decomposition. Introduce any of these only against a concrete PRD requirement the monolith cannot satisfy, recorded in `decision-log.md` with the requirement cited.

## Module boundaries and folder ownership

```
app/                    routes, one segment per role surface
components/ui/          design-system primitives — PROTECTED, library output
components/workflow/    the 25 named components (see ui-context.md)
services/policy/        the policy engine — PROTECTED, see policy-engine.md
services/id-generator/  Damm, zone lookup, serial allocation      [PRD §28]
services/evidence/      capture receipt, perceptual hash, geofence, mock-location
services/offline-sync/  queue store, sync worker, idempotency      [PRD §27]
services/payments/      gates, escrow, webhooks, reconciliation    [PRD §13]
services/pricing/       cost ladder, margin floor, quote versions  [PRD §10]
services/sop/           config-driven step catalogue + verification[PRD §20]
services/container/     state machine, telemetry, triple-key       [PRD §17,18]
services/wallet/        ledger, cap, penalties, payouts            [PRD §13.3,21]
services/notify/        channels + fallback chains                 [PRD §33]
services/audit/         append-only event store                    [PRD §35.8]
services/adapters/      thin provider interfaces                   [provider-adapters.md]
config/                 ALL numeric business configuration — see code-standards.md
prisma/                 schema + migrations (applied migrations PROTECTED)
```

A module owns its folder. Cross-module reads go through the owning module's exported contract, never its internals or its tables.

## Storage model

One PostgreSQL database. **Demo is a separate schema/tenant, not a boolean flag on shared tables** — PRD §6.2 is explicit that a flag alone is a single point of failure for any query that forgets to filter it. See `demo-mode.md`.

Append-only tables: `AuditEvent`, `WalletLedgerEntry` (`WLET`), `Telemetry`, quote versions, config versions. Immutable-once-sealed: `EVID` records and sealed packages (`hash` + `locked_at`), signed `AGMT`, issued IDs. **[SOURCE — PRD §37]**

Offline durable queue lives in IndexedDB on the client. It is the client's only source of truth until the server acknowledges. **[SOURCE — PRD §27]**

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
