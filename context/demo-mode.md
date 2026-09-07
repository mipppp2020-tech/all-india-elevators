# Demo Mode

**Law 10: two login doors only — real and demo — and they are never mixed.**
Demo is a **sales surface**, not a developer convenience. It is how investors,
city partners and job candidates form their first opinion of the company, and it
gets designed with the same care as the customer's progress ring.
**[SOURCE — PRD §6.2; UX Arch Part 0.8]**

## Isolation — five layers, so no single bug can cross

| Layer | Requirement |
|---|---|
| Data | Separate schema/tenant. **Not a boolean flag on shared tables** — a flag alone is a single point of failure for any query that forgets to filter it |
| Config | The demo runtime **does not contain** production gateway or API keys. Not "keys present but code path skipped" |
| Network | Demo traffic cannot resolve or reach live payment-gateway or messaging endpoints. Egress allow-listing per tenant |
| Auth | Demo tokens are scoped to the demo tenant only and must be structurally incapable of authorizing a production API call |
| Provider | Payment SDK swapped for a mock provider; outbound WhatsApp/SMS/voice network-disabled |

**[SOURCE §6.2 isolation rules + RECOMMENDED IMPLEMENTATION for the layering]**

## What stays genuinely live

**Map, GPS and camera are real, even in demo.** Only money and messaging are
simulated. **[SOURCE — PRD §6.2]** This is not a detail: a demo with fake GPS
would be a mock data path, which Law 11 forbids everywhere.

## What the demo contains

Entry: "Try Demo" then a role grid of 8 tiles — Rider, Sales, Customer,
Technician, QC, Supplier, Admin, Owner. Instant entry, no password, no OTP, no
wait. Seeded sandbox with illustrative volumes (leads, running jobs, containers
in transit, a wallet balance) — configuration, not constants.
A 4-card coach overlay on first entry: map, Money Meter, next task, Help.
**[SOURCE — PRD §6.2]**

**A seeded state that is visually alive on second one.** Containers actually
moving, a leaderboard with names. An empty demo kills conversion.
**[SOURCE — UX Arch Part 0.8]**

## The ribbon and the switcher

- **`DemoRibbon`** — persistent, orange, undismissable, on every screen for the
  whole session. Designed as a **deliberate brand element, not a warning
  banner**, because it will be on screen throughout every pitch this company
  ever gives.
- **`RoleSwitcher`** — demo-only, fast, beautiful. The seven-minute demo script
  switches roles six times, **with no loading state visible to the room**.
- **Conversion bar** — a slim bottom bar on every demo screen. A designed
  component, because this is the actual top of the recruitment and investment
  funnel.

**[SOURCE — PRD §6.2; UX Arch §3.25, Part 0.8]**

## Lifecycle rules

- **24-hour auto-reset** to a clean seeded state, without manual intervention.
- **One-way door.** Demo can convert to real, with **no data carryover**. A real
  account can **never** enter demo mode.

**[SOURCE — PRD §6.2]**

## Failure behaviour

**Any attempt to reach a live payment or messaging endpoint from a demo-flagged
session must hard-fail — at the network layer, not the application layer — and
never silently succeed.** **[SOURCE — Law 10]**

## Audit

**A demo/production boundary crossing attempt is itself a P0 security event.**
This is the single highest-priority security boundary in the product, per the
source's own Law 10 framing. Treat any crossing as a P0 security incident.
**[SOURCE — PRD §6.2, AIEC-002]**

## Required tests

- Cross-tenant data-leak test in **both directions**: query production data with
  a demo token, and demo data with a production token.
- Network egress test from the demo tenant to a live gateway host.
- 24-hour reset runs unattended and restores the seed exactly.
- A demo session cannot reach any production-flagged endpoint.
- A real account cannot enter demo mode by any route.

## Prohibition

**An agent may never touch the demo/production boundary autonomously.** Suggest,
do not do. See `ai-workflow-rules.md`.
