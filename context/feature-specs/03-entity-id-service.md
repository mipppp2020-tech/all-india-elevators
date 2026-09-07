# 03 — Entity ID Service

## Goal
Nothing exists in AIEC without a server-issued, location-aware, check-digited,
immutable ID — because a dispute is settled by pulling one ID and replaying its
timeline.

## Source
PRD §28, §4.1 Law 1, §37 · backlog **AIEC-001**. Provenance: **[SOURCE]**;
immutability and serial-exhaustion handling **[RECOMMENDED IMPLEMENTATION]** and
`«TBD»` respectively.

## Scope
Generator and validator for `STATE-CITY-ZONE-ENTITY-SERIAL-CHECK` across all 19
entity codes; Damm check character; GIS ward-polygon zone lookup; atomic
per-zone-per-entity serial allocation; partial-match search resolution; QR
encode/decode; audit event on every issuance.

## Out of scope
`GlobalSearch` UI (spec 33 surfaces it; the resolver lives here). Any entity's
business behaviour. A twentieth entity code.

## Actors and authorization
System only. **ID generation is never client-triggerable and never accepts a
client-chosen serial.**

## Dependencies
01, 02 (for the search-result `EntityCard` shell only).

## Design decisions
Full dashed format for documents and search; QR for the physical world; tabular
lining figures wherever an ID renders so IDs align in a list. `identity-policy.md`
is authoritative.

## States and transitions
Issued → (never re-issued). A voided record keeps its ID; the ID is never
recycled.

## Business rules and invariants
Law 1 in full. Malformed or duplicate generation attempts are **rejected
server-side, never silently corrected**. Every child record is stamped with its
parent ID **at creation** — there is no "attach to job" step anywhere in this
product.

## Requirements by surface
- **API:** `issue(entityType, location|address)` → full ID; `validate(id)`;
  `resolve(fragment)` → entity or entities
- **Data:** serial counters keyed by (zone, entityType), atomic increment
- **Audit:** every issuance is an immutable audit event with the issuing
  service's timestamp
- **Idempotency:** an issuance request carries an idempotency key; a replay
  returns the original ID, never a second one
- **Offline:** offline-originated entities use a **temporary local reference**
  until the server issues the real ID; the client never generates one
- **Localization:** ID display is script-independent; digits are Latin in all
  three languages
- **Error handling:** a corrupted check character returns a specific rejection
  naming the check that failed

## Implementation
`services/id-generator/index.ts`, `damm.ts`, `zone-lookup.ts`,
`serial-allocator.ts`, `resolver.ts`. Zone lookup goes through the maps adapter
(`provider-adapters.md`).

## Time budget
Search resolution must not put `GlobalSearch` over its interactive budget on a
throttled connection.

## Verification checklist
- [ ] Damm known-vector tests pass
- [ ] 10,000 concurrent issuances for the same zone and entity type produce **no
      duplicate serial**
- [ ] Partial-match search (`LIFT-0089`, without state/city prefix) resolves to
      the correct record
- [ ] QR encode/decode round-trips for all 19 entity codes
- [ ] **NEGATIVE:** a deliberately corrupted check character fails validation
- [ ] **NEGATIVE:** a client-supplied serial is rejected; the API has no
      parameter for it
- [ ] **NEGATIVE:** re-issuing an ID for a different entity is impossible; a
      voided record's ID cannot be recycled
- [ ] DoD §44 items that apply: audit complete, idempotency complete, source
      requirement mapped
- [ ] No TypeScript errors, no lint errors, build passes

## Open gap
`«TBD / PRODUCT DECISION REQUIRED»` — serial exhaustion past 9999 per zone and
entity type. **Do not invent a rollover, a fifth digit, or a zone split.** Fail
loudly and log G11.

## Traceability
Law 1 / REQ-L1 → ID rules → server-issued immutable IDs → `services/id-generator/`
→ Damm, concurrency, corruption and search-resolution tests.
