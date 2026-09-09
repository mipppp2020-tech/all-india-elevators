# Acceptance Tests

**Derives from PRD §§40-43 rather than reinventing them.** PRD §43 holds the
Given/When/Then criteria, §40 the security and fraud cases, §41 the offline
matrix, §42 the device matrix. Read them there. This file states the **shape of
the suite** and the **tests that are mandatory and named**.

## Unit

Policy functions (every assertion in `policy-engine.md`) · pricing and margin
calculation across the whole ladder · every state transition in
`project-state-machine.md` and PRD §29 · Damm validation with known vectors ·
the gamification cap computation and its ledger classification · Indian number
formatting · the five-slot status grammar.

## Integration

Each of the five gates end to end · authorization at **both** role and object
level · the evidence pipeline including all nine anti-spoofing checks · offline
replay · idempotency on every write endpoint · every provider adapter against its
mock · the token cascade as a resumable saga · the exception engine's 24
scenarios.

## End to end

The full lifecycle, lead to AMC. Then per role, per journey: Rider · Sales Desk ·
Customer · QC · Supplier · Technician · Candidate · Admin · Owner.

## NEGATIVE — mandatory, named

**Each of these must have a test that proves the forbidden thing fails.** A slice
that touches one of these is not done without its test.

Provenance: every row below protects a rule tagged **[SOURCE]** in PRD §4
(Laws, Gates, Non-Negotiables), §26.2, §30 or §35.7. **[SOURCE]** for the
forbidden behaviours; **[RECOMMENDED IMPLEMENTATION]** for the test technique
where the source names the rule but not how to prove it — notably N8's
static-code-path audit.

| # | The forbidden thing | Spec |
|---|---|---|
| N1 | A worker approving their own work | 06, 17 |
| N2 | Container unlock at 2 of 3 keys | 22 |
| N3 | Progression without a token | 15 |
| N4 | Material released without QC clearance | 17, 18 |
| N5 | NOC issued without final payment | 29 |
| N6 | A time bonus reaching a safety step | 24, 25 |
| N7 | A margin below 20% typed by anyone below Owner | 13 |
| N8 | A gallery-import path existing anywhere in the evidence component | 08 |
| N9 | A demo session reaching a live payment or messaging endpoint | 07 |
| N10 | A duplicate or reused evidence photo accepted | 08 |
| N11 | Step N+1 evidence accepted before step N is verified | 24 |
| N12 | A mock-location capture accepted | 08 |
| N13 | GPS collected after check-out | 23 |

**N8 is a static code-path audit, not a UI test.** A disabled button passes a UI
test and fails the requirement.

Additional negative tests are named inside individual specs and are equally
mandatory — notably: no snooze endpoint that resets the SLA clock (26) · no
decision commits without a written reason (33) · no audit row can be updated or
deleted (04) · no override path for Gate 3 exists anywhere in code (21, 22) · no
customer payload carries worker money data (04, 28) · no safety-critical string
ships English-only (05).

## Non-functional

- **The eleven time budgets** (UX Arch Part 0.9) attached to their screens as
  pass conditions, measured on a ₹8,000-class Android at 360px on a throttled
  connection. The two that fail most often: rider capture 11s/15s, and admin
  alert to decision at a 90s median.
- **The offline matrix** — PRD §41 in full, including the real-basement test.
- **The device matrix** — PRD §42 in full: five breakpoints, both orientations,
  200% scale, low-end Android, cracked-screen dead zone, 2G, one-handed, every
  theme at every applicable breakpoint.
- **Translation completeness as a CI check**, with safety-critical keys failing
  the build rather than the check.
- **The falsification test** (UX Arch Part 1) on every screen: six checks, one
  failure is a redesign.

## Independent review

**Verification by the author of the code is not review.**

Branch discipline: `development` → PR → `main`. **Every PR gets an independent
automated review pass.** The cited industry finding is that AI-written code
introduces roughly **1.7x more problems per PR**, concentrated in **error
handling, security and readability** — which is exactly the failure profile this
product cannot afford: a bad error path costs a technician their pay, a security
gap costs the evidence model its credibility, and unreadable code makes the
forensic-reconstruction guarantee unmaintainable.

## Rules

1. A gate without a passing negative test is **not** implemented, however well
   the happy path works.
2. A test that mocks the thing under test proves nothing. The fallback chain (32)
   is exercised past the first hop; the policy assertion (13) is called through
   the real API, not stubbed.
3. Tests assert on **data**, not on rendered text, wherever the rule is about
   data — a customer payload's absence of worker money is asserted on the JSON.
4. Every test names the requirement it protects, so a failure points at a rule
   rather than at a function.
