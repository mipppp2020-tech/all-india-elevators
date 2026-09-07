# 04 — Event Spine and Audit

## Goal
One canonical event object that every module writes and every component renders
from, with role visibility enforced in the payload rather than at screen
assembly, plus the append-only audit store that makes any dispute replayable.

## Source
UX Arch §3.0, Law IX · PRD §35.8, §37 (Audit Event), §44. Provenance:
**[SOURCE]** for the spine and the audit requirement.

## Scope
The `Event` type and its serializer; the `visibility` FieldMask mechanism; the
append-only `AuditEvent` store; the emit helper that writes state change, audit
event and spine event **in one transaction**; the `EntityTimeline` data shape.

## Out of scope
`EntityTimeline` and `EntityCard` rendering (spec 33 and the role specs consume
them). Analytics aggregation (spec 35). Notifications (spec 32).

## Actors and authorization
Every role reads through its mask. **No role writes an audit event directly** —
the store is append-only and written by the emit helper only.

## Dependencies
01, 02, 03.

## Design decisions
The shape in `architecture.md` is the contract. `CustodyLine`, `SLAIndicator`,
`MoneyFeedback`, `KeyringGate`, `AppealPath` and `EntityTimeline` all read from
it; none of them accepts a bespoke prop shape that bypasses it.

## States and transitions
Append-only. No event is ever updated or deleted.

## Business rules and invariants
- **Law IX:** a component may not render a field outside its role's mask —
  **not hidden by CSS, not present in the payload.** The mask is applied
  server-side at serialisation.
- **Law 11:** `at` is the **server timestamp, always**. Device time is stored for
  forensics and never trusted for any decision.
- **PRD §44:** every state-changing action emits an `AuditEvent`.
- **Law 1 layer 3:** every event is queryable by its parent chain.

The worked example the mask must satisfy — the same event, *Step 7 verified at
11:42*, renders as three different objects: technician sees the credit, the
unlock and the streak; customer sees the work item, the time and the photo count;
admin sees the `SOPX` ID, the AI confidence and the attempt number.

## Requirements by surface
- **API:** `emit(event)`; `timeline(entityId, role)`; `audit(query)` for Admin
  and Owner only
- **Data:** append-only tables; parent-chain index; policy version recorded on
  every event that resulted from an assertion
- **Audit:** the audit event carries actor, action, entity ref, reason where
  applicable, and server timestamp
- **Idempotency:** emit is keyed by transition key; a replay is a no-op
- **Offline:** offline-originated events are emitted on sync with the server
  timestamp of receipt, and carry their local capture time as informational data
- **Localization:** verbs and reasons are keys, not sentences
- **Error handling:** an emit failure rolls back the state change with it

## Implementation
`services/audit/` (store, query), `services/events/` (type, mask, serializer,
emit helper), `prisma/schema.prisma` audit and event tables.

## Time budget
Timeline queries feed screens with a 10s comprehension budget (Owner) and a 90s
decision budget (Admin). Index for that.

## Verification checklist
- [ ] Every state-changing service call in the codebase emits an audit event —
      enforced by a test that fails when a mutation has no emit
- [ ] Timeline for one `LIFT` ID replays the full chain across modules
- [ ] **NEGATIVE:** a customer-role payload for a step-verified event **contains
      no worker money field at all** — asserted on the serialized JSON, not on
      the rendered DOM
- [ ] **NEGATIVE:** a technician-role payload contains no customer deal value
- [ ] **NEGATIVE:** an attempt to update or delete an audit row fails at the
      database level
- [ ] **NEGATIVE:** device time cannot influence `at`; a skewed client clock
      changes nothing
- [ ] DoD §44: audit complete, idempotency complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law IX → visibility mask → payload filtering → `services/events/` → role-payload
negative tests. Law 11 → server time canonical → `at` → clock-skew test.
PRD §44 → audit completeness → emit helper → mutation-without-emit test.
