# 06 — Auth, RBAC and Object-Level Authorization

## Goal
Nine roles, each reaching only their own records, with the self-approval ban and
the anti-privilege-escalation rules enforced at the data layer rather than in
application logic.

## Source
PRD §6.1, §5.1, §5.2, §35.1, §35.2, §35.10, §4.3 NN3 · UX Arch Law IX.
Provenance: **[SOURCE]** for roles, matrix and NN3; **[RECOMMENDED
IMPLEMENTATION]** for row-level enforcement, session policy and device binding.

## Scope
Google OAuth entry plus **phone OTP as the true identity binding**; role
assignment and suspension; the PRD §5.2 permission matrix; **object-level
authorization at the data-access layer**; `assertAuthorized` and
`assertNotSelfApproval` in the policy engine; the rotation-lock check.

## Out of scope
Demo tenancy (spec 07). KYC (spec 23's onboarding funnel). Any role's screens.

## Actors and authorization
All nine: Rider · Sales AI + Sales Desk operator · Customer · QC Inspector ·
Supplier · Technician L1-L4 · Admin · Owner · New Worker. Plus **Helper** and
**City Partner (`PART`)** as thin entities — build only what the PRD states, and
see gaps G17 and G18.

## Dependencies
01-04.

## Design decisions
Phone is the primary identity key. The Owner's backend RBAC is a **superset**;
the Owner UI deliberately does not surface operational controls — that is a UX
scope constraint, not a permission constraint, and the two must not be conflated.

## States and transitions
User: created at first login → active → suspended → reinstated. Every role
assignment and suspension is fully history-tracked.

## Business rules and invariants
- **Object-level authorization is required, not optional.** Customer sees only
  their own `LIFT`/`AGMT`/`CMPL`; Rider only their own `LEAD`; Supplier only
  their own `CONT`/`PAYT`; Technician only their own wallet and assigned jobs.
- **NN3:** the person who does the work never approves the work. QC is
  structurally separate. Self-certification and self-audit must be **impossible**,
  not merely disallowed.
- **Rotation lock:** the same inspector cannot audit the same technician within
  the configured window; different zone where possible.
- **Admin cannot approve a margin below 20%** — routes to Owner.
- **The admin is audited too:** every Admin and Owner decision is permanently
  logged with actor, timestamp and written reason.
- **[RECOMMENDED IMPLEMENTATION]** short-lived tokens with refresh; **Key 2 of
  the triple-key unlock is bound to a registered technician device**; forced
  re-authentication for payment confirmation, unlock key entry and Owner margin
  override.

## Requirements by surface
- **UI:** login with two doors only; permission-denied renders a `KeyringGate`
  naming who can open it, never a bare 403
- **API:** every route enforces role **then** object authorization **before** the
  policy assertion and before any mutation
- **Data:** row-level security or equivalent, not application-logic-only
- **Audit:** every role grant, suspension, reinstatement and override decision
- **Idempotency:** OTP verification and role writes are idempotent
- **Offline:** an authenticated session survives offline; no capture is blocked
  on a token refresh
- **Localization:** all auth copy in three languages

## Implementation
`app/(auth)/`, `services/auth/`, `services/policy/authorization.ts`,
`middleware/authz.ts`, Prisma row-level policies.

## Time budget
Install to inside the app: 90 seconds, including OTP.

## Verification checklist
- [ ] The full PRD §5.2 matrix is covered by tests, one case per cell
- [ ] **NEGATIVE:** a Customer querying another customer's `LIFT` gets nothing —
      at the data layer, verified with application logic bypassed
- [ ] **NEGATIVE:** a Rider cannot read another rider's commission detail
- [ ] **NEGATIVE:** a technician cannot approve, certify or audit their own work
      by any route, including direct API call
- [ ] **NEGATIVE:** the same QC cannot audit the same technician inside the
      rotation window
- [ ] **NEGATIVE:** an Admin cannot write a sub-20% margin approval
- [ ] **NEGATIVE:** an Admin or Owner decision without a written reason is
      rejected
- [ ] DoD §44: RBAC complete, audit complete, security reviewed
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
NN3 / REQ-NN3 → structural role separation → QC never installs →
`services/policy/` + RBAC scaffold → self-approval and rotation-lock negative
tests. PRD §35.2 → object-level authorization → data layer → cross-tenant and
cross-owner read tests.
