# 1 — Project Overview

## What AIEC is

A platform that runs the lift sales → installation → maintenance lifecycle as an automated, evidence-gated production line. **[SOURCE — PRD §1]**

**Asset-light aggregator.** AIEC owns no lifts, no inventory, no vehicles, no warehouses, and employs no installation labour. It owns the platform, the customer relationship, and the evidence/payment rails that let customer, supplier and technician transact at near-zero counterparty risk. Revenue is the margin embedded in each sale. **[SOURCE — PRD §1]**

Read that sentence as an architectural constraint. AIEC is **not** a manufacturer owning stock and labour, so the codebase has no inventory-ownership model, no fleet management, no payroll. It is a transaction and evidence rail.

## The organising object

Not "job", not "order" — **gate**. 5 payment gates · 1 triple-key physical lock · 8 KIT-A…KIT-H pouches · 24 evidence gates · 1 sequence lock · 1 margin floor · 1 QC rotation lock. Every lock has exactly one key, and the key is always **a rupee or a photograph**. **[SOURCE — UX Arch Part 0.1]**

Every screen answers one question before anything else: *which lock am I at, and what key opens it?*

## The core lifecycle, one flow

```
Lead → Quote → Agreement + Token (GATE 1) → Shaft Readiness → QC Clearance (GATE 2)
→ Drawings + BOM + Phase-Sealed Kits → Supplier Allocation → Container Sealed + IoT armed
→ Transit → Geofence Arrival → 90% Payment (GATE 3) → Triple-Key Unlock (3 of 3, 5-min window)
→ Custody Transfer → 24-step SOP, each step evidence-verified (GATE 4) → Surprise QC Audit
→ Handover (3 parties, geofenced, liveness) → Final 10% (GATE 5) → NOC → AMC
```
**[SOURCE — PRD §29.4]**

## Features by category

**Field capture** — rider lead capture, technician SOP execution, QC checklists, evidence camera, offline queue.
**Sales** — lead scoring, WhatsApp/voice bot, quote versioning, negotiation ladder, margin floor, agreement + eSign.
**Money** — 5 gates, wallet ledger, gamification budget cap, supplier settlement, refunds, reconciliation.
**Material** — BOM, phase-sealed `KITB`, supplier allocation ranking, container IoT, triple-key unlock, scrap reconciliation.
**Governance** — RBAC + object-level authorization, audit events, exception playbook (24 scenarios), demo isolation.
**Surfaces** — 9 role UIs across 5 themes, trilingual, map-first, 5 breakpoints.

## Measurable goals

| Goal | Target | Source |
|---|---|---|
| System Efficiency Index | ≥ 95% automated state transitions | PRD §32.3 **[SOURCE]** |
| Human interventions | < 20/day | PRD §32.3 **[SOURCE]** |
| Admin hours | < 4/day | PRD §32.3 **[SOURCE]** |
| Installation window | 14 days | PRD §23 **[SOURCE]** |
| Rider lead capture | 11s target / 15s failure | UX Arch Part 0.9 **[SOURCE]** |
| Admin alert → decision | 90s median | PRD §31.2 **[SOURCE]** |
| Evidence rejection → human appeal resolved | 4h, worker paid while pending | PRD §26.3 **[SOURCE]** |
| Owner screen → comprehension | 10s | UX Arch Part 0.9 **[SOURCE]** |

The full 11 time budgets are in `ui-context.md` and are attached to screens as pass conditions, not aspirations.

## IN SCOPE

Everything in PRD §§8–36 for the 9 named roles: Rider · Sales AI + Sales Desk operator · Customer · QC Inspector · Supplier · Technician L1–L4 · Admin · Owner · New Worker onboarding funnel. Plus **Helper** and **City Partner (`PART`)** as *thinly specified* entities — see `current-issues.md`; build nothing for them beyond what the PRD states.

## OUT OF SCOPE — this section does the most important work in this pack

Do not build, do not scaffold, do not "prepare for":

- **In-house manufacturing modules.** AIEC does not manufacture. No production planning, no shop-floor, no machine scheduling. **[SOURCE — PRD §1 asset-light]**
- **Owned-fleet logistics.** No vehicle ownership, driver rostering, fuel or maintenance modules. Containers are supplier-shipped and IoT-tracked; that is the whole logistics surface. **[SOURCE — PRD §1]**
- **A general-purpose CRM.** The sales surface is exactly PRD §§8–12. No custom pipelines, no deal stages beyond `LEAD` states in §29.1, no email marketing.
- **An HR or payroll platform.** Wallets and payouts are PRD §13.3 and §21 only. No leave, no attendance beyond geofenced job check-in/out, no appraisals beyond §22 level progression.
- **A marketing website, CMS, or blog.**
- **An owned media/asset platform.** Evidence is a gated capture and verification pipeline, not a DAM. No albums, no sharing, no editing.
- **Anything for a role or entity the PRD does not require.** Nine roles. Nineteen entity codes (PRD §28.1). No others.
- **Anything resolving a PRD §48 open question by inference.** Vendors, legal structure, SOP catalogue content, retention periods, renewal mechanics — all `«TBD»`. Build the engine; do not author the content.
- **Microservices, Kafka, Kubernetes, event sourcing, CQRS, multiple databases, workflow engines, service mesh** — see `architecture.md`.

If a task is not in a numbered feature spec and not in scope above, stop and ask.

## Success criteria

The build succeeds when: every one of the 12 Laws, 5 Gates and 5 Non-Negotiables has a server-side enforcement point and a passing negative test proving the forbidden thing fails (`docs/acceptance-tests.md`); every PRD section 1–48 resolves to a destination in `docs/prd-coverage.md`; the SEI computes from real audit events; and no rupee, threshold or hex value appears as a literal in application code.
