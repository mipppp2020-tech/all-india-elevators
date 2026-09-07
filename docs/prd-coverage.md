# PRD Coverage

One row per PRD section 1-48.

**Every section resolves to a destination, an explicit out-of-scope entry in
`project-overview.md`, or a logged gap in `current-issues.md`. There is no third
option.** A section with no destination is a defect in this pack, not a gap in
the PRD.

Legend: **CF** = context file · **S** = feature spec · **G** = gap ID ·
**OOS** = out of scope.

| PRD | Section | Context file | Spec | Test |
|---|---|---|---|---|
| 1 | Executive summary | project-overview | — | — |
| 2 | Product vision | project-overview | — | — |
| 3 | Business workflow | project-state-machine | 15-29 | E2E lifecycle |
| 4 | Laws / gates / non-negotiables | aiec-business-rules, policy-engine | all | N1-N13 |
| 5 | Roles and RBAC | security-policy | 06 | matrix, object-auth |
| 6 | Login, auth, demo | demo-mode, security-policy | 06, 07 | cross-tenant leak |
| 7 | Device and UX | ui-context | 01 | device matrix §42 |
| 8 | Rider module | — | 11 | 11s/15s budget |
| 9 | AI sales module | ai-policy | 12, 15 | handoff triggers |
| 10 | Pricing and margin | pricing-policy | 13 | margin-floor bypass |
| 11 | Customer module | — | 16, 28 | custody completeness |
| 12 | Agreement and eSign | — | 15 | cascade atomicity |
| 13 | Payment engine | payment-policy | 15, 21, 25, 29 | gates, idempotency |
| 14 | QC module | — | 17 | ALL-PASS-only cascade |
| 15 | Supplier module | — | 18, 19 | allocation, kit gating |
| 16 | BOM and material | — | 18 | reconciliation outcomes |
| 17 | Container and IoT | — | 20 | state machine, tamper |
| 18 | Triple-key unlock | — | 22 | exhaustive combinations |
| 19 | Technician app | — | 23 | task card, checkout GPS |
| 20 | SOP engine | sop-policy | 24 | sequence-lock bypass |
| 21 | Rewards and penalties | payment-policy | 25 | cap, classification |
| 22 | Level progression | — | 23 | progression rules |
| 23 | Installation SLA | — | 26 | ladder auto-fire |
| 24 | Handover | — | 27 | presence, liveness |
| 25 | NOC and AMC | — | 29, 30 | NOC negative path |
| 26 | Evidence platform | evidence-policy | 08, 10 | N8, N10, N12 |
| 27 | Offline architecture | offline-policy | 09 | offline matrix §41 |
| 28 | Unique ID system | identity-policy | 03 | Damm, concurrency |
| 29 | State machines | project-state-machine | all | per-transition |
| 30 | Exception management | — | 31 | one test per scenario |
| 31 | Admin | — | 33 | 90s median, reason req. |
| 32 | Owner dashboard | — | 34 | SEI correctness |
| 33 | Notification system | — | 32 | fallback chain |
| 34 | Multi-language | i18n-policy | 05 | completeness CI |
| 35 | Security | security-policy | 06, 07 | §40 matrix |
| 36 | AI requirements | ai-policy | 12, 24 | AI-override negatives |
| 37 | Data model | architecture | 03, 04 | immutability |
| 38 | API requirements | code-standards | all | per-endpoint |
| 39 | Analytics and observability | — | 35 | per-KPI |
| 40 | Security and fraud tests | security-policy | 36 | §40 in full |
| 41 | Offline test matrix | offline-policy | 36 | §41 in full |
| 42 | Device test matrix | ui-context | 36 | §42 in full |
| 43 | Acceptance criteria | — | all | docs/acceptance-tests |
| 44 | Definition of Done | code-standards | all | per-slice checklist |
| 45 | Implementation phases | progress-tracker | all | phase gates |
| 46 | Claude Code backlog | progress-tracker | 03-20 map to AIEC-### | — |
| 47 | Traceability matrix | — | all | docs/traceability-template |
| 48 | Open questions / TBD | current-issues | — | gap-diff check |

## Sections with a partial destination

These resolve, but not fully. Each names what is missing and where it is logged.

| PRD | What is missing | Gap |
|---|---|---|
| 13.4 | Token forfeiture vs credit — a contractual term, not a numeric rule | G9 |
| 13.6 | Marketplace vs principal money structure; GST; RBI obligations | G2 |
| 18.5 | Unlock exceptions 2-7 and 9; liveness retry count; offline unlock | G12 |
| 20.5 | **The full 24-step SOP catalogue.** Engine built, content absent | G1 |
| 25.5 | AMC renewal mechanics: auto-renew vs opt-in, grace, lapse | G15 |
| 27.4 | QC's own offline sync-gap threshold | G13 |
| 28.3 | ID serial exhaustion past 9999 per zone and entity type | G11 |
| 31.7 | A8 User Management and A9 Audit Log are thin in source | — |
| 35.5 | Biometric vendor and DPDP consent/retention programme | G7 |
| 35.6 | CCTV retention period | G8 |
| 4.2 | Whether Gate 2 has any override path | G10 |
| 5.1 | P0-unacknowledged escalation target | G14 |
| 48.1 | Lift licensing; **Electrical Inspectorate workflow, missing entirely**; insurance; gig-worker classification | G3, G4, G5, G6 |
| 48.2 | All nine provider categories | G20 |
| 48.4 | Helper role; City Partner `PART`; post-signature amendment; Admin progression override | G16-G19 |

## Explicitly out of scope

Named in `project-overview.md`, not omitted by accident: in-house manufacturing ·
owned-fleet logistics · a general-purpose CRM · an HR or payroll platform · a
marketing site or CMS · an owned media/asset platform · any role or entity code
the PRD does not name · any resolution of a §48 open question by inference ·
microservices, Kafka, Kubernetes, event sourcing, CQRS, multiple databases,
workflow engines, service mesh.

## Backlog mapping

PRD §46's twenty tickets map into the spec list rather than being restated:

`AIEC-001` → 03 · `AIEC-002` → 07 · `AIEC-003` → 08 · `AIEC-004` → 09 ·
`AIEC-005` → 11 · `AIEC-006` → 12 · `AIEC-007` → 13 · `AIEC-008` → 15 ·
`AIEC-009` → 16 · `AIEC-010` → 17 · `AIEC-011` → 20 · `AIEC-012` → 22 ·
`AIEC-013` → 24 · `AIEC-014` → 25 · `AIEC-015` → 27 and 29 · `AIEC-016` → 33 ·
`AIEC-017` → 34 · `AIEC-018` → 32 · `AIEC-019` → 19 · `AIEC-020` → 35.

**PRD §46 is a representative starting set, not an exhaustive decomposition.**
Its own note says the same template should be applied to every remaining module,
API and state machine during sprint planning. The 36 specs cover the vertical
slices; ticket-level decomposition inside a slice happens at grooming.

## Maintenance rule

When a PRD section gains or loses a destination, update this file **in the same
change**. A section that quietly stops resolving is how scope goes missing.
