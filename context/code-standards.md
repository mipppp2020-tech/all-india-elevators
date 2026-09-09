# 4 — Code Standards

## TypeScript

`strict: true`. **No `any`** — use `unknown` and narrow. No non-null assertions on data crossing a boundary. Validate every boundary (HTTP body, query params, webhook payload, IndexedDB read, provider response) with a schema parser before the value enters application types. A parsed type is the only type the domain sees.

## Server-component default

React Server Components by default. `'use client'` only for: camera, map interaction, offline queue, haptics, animation, and form state. If a component does not need the browser, it does not opt in.

## Styling — token only

No hard-coded hex, rgb, px, dp, ms, or font-size anywhere. Every value resolves through a `--aiec-*` token or a Tailwind theme key generated from the token set. A literal in a style is a failing lint rule, not a review comment. **[DS §10]**

## Numbers are configuration, not constants

**Every rupee figure, threshold, radius, duration, percentage, tolerance and window in the sources is illustrative unless the source marks it otherwise.** They live in one configuration surface — the versioned rate-card / policy configuration owned by PRD §31 A7 — and are read at runtime through the policy engine. Never inline. **[SOURCE — PRD §10.5, §21 preamble, §31.6]**

Includes but is not limited to: the ₹6,15,000 / ₹5,00,000 worked example · 60% list markup · 30% bot discount ceiling · **20% margin floor** · ₹10,000 token · ₹500 wasted-trip fee · ₹2,800 step reward · ₹450/₹150/₹800/₹1,200/₹500/−₹1,000/₹3,000 QC amounts · 2.5% target and 4% ceiling gamification cap · 50m geofence · 48h payment window · 4h appeal window · 5-min unlock window · 14-day shaft and installation SLAs · 12h sync-gap · 90-day rotation lock · 40% supplier concentration cap · escalation ladder 15/30/60/90 min · 24h demo reset.

Three of these are **not** ordinary configuration and carry an extra rule:

- **The 20% margin floor** is a server-side numeric constraint, configurable in value but not in existence, and not writable below by any actor under Owner. **[SOURCE — §4.3 NN2]**
- **Configuration changes are versioned, require a written reason, and apply only to jobs created after the change.** Never retroactive. *"Changing the deal after work has started is the fastest way to destroy trust in a gig workforce."* **[SOURCE — §31.6]**
- **Currency precision and audit history are preserved on every change.** Every config edit is an audit event with actor, timestamp, reason, prior value.

## Money

Integer minor units (paise). **Never float, never `number` arithmetic on rupees.** Format at the presentation edge only, with Indian grouping, in all three languages. **[RECOMMENDED IMPLEMENTATION]**

## Time

**Server timestamp is canonical.** Device/EXIF time is stored for forensics and never trusted for any decision — ordering, windows, sequencing, or eligibility. Offline-queued items are ordered by upload sequence and internal consistency, not by the device clock. **[SOURCE — Law 11, PRD §27.2]**

## API routes

Every route, in this order, before any mutation:

1. Parse and validate input against a schema.
2. Authenticate; resolve tenant. Reject a demo token on a production route structurally, not by branch.
3. Enforce **role** authorization.
4. Enforce **object-level** authorization — does this actor own or have a granted relationship to this specific record.
5. Call the policy engine assertion(s) for the gate(s) this route crosses.
6. Apply the idempotency key; a repeat is a no-op returning the original result.
7. Mutate inside a transaction.
8. Emit the `AuditEvent` and the Event Spine event in the same transaction.
9. Serialise the response through the role's `FieldMask` — a field outside the mask is **absent from the payload**, not hidden.

A route that skips 3, 4, 5, 6 or 8 is a defect regardless of what it does correctly.

## File organisation

`app/` routes · `components/ui/` primitives (protected) · `components/workflow/` the 25 named components · `services/<module>/` per `architecture.md` · `config/` all business configuration · `lib/` pure helpers with no I/O. Colocate tests as `*.test.ts` beside the unit; Playwright specs in `e2e/`.

Names use PRD terminology exactly: `LIFT` `AGMT` `QCIN` `KITB` `SOPX` `WLET` `CONT` `PART` `LEAD` `CUST` `QUOT` `RIDR` `TECH` `SUPP` `PAYT` `CMPL` `CHAT` `EVID` `AMCX`; Rider, Sales Desk, QC Inspector, Technician L1-L4, New Worker, Helper, City Partner, Supplier, Admin, Owner. Do not invent role constants the PRD does not name.

## Errors

No user-facing string from the forbidden lexicon (`ui-context.md`). Every error surface carries cause and recovery. Server errors are logged with the failing check named — anti-spoofing rejections log **which specific check failed**. **[SOURCE — Law 11]**

## Tests

Colocated unit tests for every policy function, state transition, Damm validation, pricing calculation and cap computation. Every gate has an integration test **and a negative test proving the forbidden thing fails** — see `docs/acceptance-tests.md` for the mandatory list. A slice is not done without its negative test.

## Vendor lag

Agent training data lags framework releases. **Before implementation begins, install the official agent skills for the chosen stack packages** (`npx skills add <pkg>`) so the agent writes against the shipped API rather than a remembered one. The PRD leaves vendors open (§48.2) — this pack names categories, not products.

## Branch discipline

`development` → PR → `main`. **Every PR gets an independent automated review pass.** Verification by the author of the code is not review. The cited industry finding is that AI-written code introduces roughly 1.7x more problems per PR, concentrated in error handling, security and readability — which is exactly the failure profile this product cannot afford.

## Pre-commit checklist

- [ ] No TypeScript errors, no lint errors, build passes
- [ ] No literal money, threshold, duration, hex or px value added
- [ ] Every new rule carries a provenance tag
- [ ] Object-level authorization enforced on every new read and write
- [ ] Idempotency key on every new write endpoint
- [ ] `AuditEvent` emitted for every new state change
- [ ] Negative test written for any gate or guard touched
- [ ] All three languages present for any new user-facing string; safety-critical strings are a release blocker if missing
- [ ] `progress-tracker.md` updated
- [ ] `current-issues.md` cleared of secrets and PII, then cleared entirely
