# 14 — Quote and Negotiation

## Goal
A versioned quotation the customer can read in their own language, negotiated
down a defined concession ladder that stops exactly where the source says it
stops.

## Source
PRD §9.3, §9.4, §10.3, §37 Quote · UX Arch §2.2. Provenance: **[SOURCE]**.

## Scope
Quote generation and PDF; the concession ladder with its hard discount ceiling;
version-per-revision; Sales Desk escalation in the 20-30% band with an
AI-recommended counter and win probability; customer-side incentives; delivery.

## Out of scope
The margin floor itself (spec 13 owns and enforces it). Agreement and token
(spec 15).

## Actors and authorization
Sales bot within the ladder; Sales Desk operator in the escalated band; Customer
reads only. Customer **cannot** see internal margin or cost data.

## Dependencies
01-13.

## Design decisions
The margin bar is the Sales Desk's primary object. **The objection belongs on the
first screen** — that is the one thing that breaks this role. Customer-facing
copy is calm and precise, never salesy, never urgent.

## States and transitions
`QUOT` per PRD §29.2. Each concession is a **new immutable version**, never an
edit.

## Business rules and invariants
- The concession ladder and its discount ceiling are **configuration**, and the
  ceiling is a hard stop the bot may never type past.
- **Below the ceiling but at or above 20% margin: human Sales Desk only. Below
  20%: Owner only, written reason, permanently logged.**
- **Law IX:** no worker earnings, penalties, rating or level on any customer
  surface; no internal margin on any customer surface.
- Customer incentives are rate-card configuration, not constants.
- Every quotation renders in the customer's chosen language. **[§34.5]**

## Requirements by surface
- **UI:** Quote Builder (rate-card config Admin-locked); customer quote view with
  one primary action
- **Mobile:** readable on a phone and on a builder's desktop
- **Offline:** not required
- **API:** `POST /quotes/:id/negotiate` returns a new version;
  `GET /quotes/:id` masked per role
- **Data:** `QUOT` with a versioned suffix in the ID; `pdf_hash` stored
- **Audit:** every version with its actor — bot, human desk, or Owner
- **Idempotency:** a repeated negotiate call does not create two versions
- **Localization:** the quotation PDF in all three languages
- **Error handling:** a request below the ceiling explains **who can approve it
  and how long that takes**, rendered as a `KeyringGate`

## Implementation
`app/(sales)/quotes/`, `app/(customer)/quote/`, `services/quotes/`; PDF through
the document template layer from spec 05.

## Time budget
**Lead to quotation: 9 minutes**, end to end from capture.

## Verification checklist
- [ ] Lead to quotation completes inside 9 minutes
- [ ] Each concession creates a new version; the prior version is retained intact
- [ ] The quotation PDF renders correctly in Marathi and Hindi
- [ ] **NEGATIVE:** the bot cannot emit a discount past the ceiling
- [ ] **NEGATIVE:** a customer-role payload contains **no margin or cost field**
- [ ] **NEGATIVE:** a superseded version cannot be edited
- [ ] **NEGATIVE:** a below-floor request cannot be approved by anyone below
      Owner, by any route
- [ ] DoD §44: localization complete, RBAC complete, audit complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §9.4 → concession ladder → versioned quotes → `services/quotes/` → ceiling
and version-immutability tests. Law IX → role masking → customer payload →
margin-absence test.
