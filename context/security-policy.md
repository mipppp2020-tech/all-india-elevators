# Security Policy

## Authentication

Google OAuth entry plus **phone OTP as the true identity binding**. Phone is the
primary identity key. **[SOURCE — PRD §6.1, §35.1]**

**[RECOMMENDED IMPLEMENTATION — PRD §35.10]** Short-lived access tokens with
refresh; device-binding for biometric-unlock sessions specifically (Key 2 of the
triple-key unlock is bound to a **registered technician device**, not any device
the technician happens to be holding); forced re-authentication for high-value
actions — payment confirmation, unlock key entry, Owner margin override. The
source does not specify session-timeout or token-refresh policy.

## RBAC plus object-level authorization

Role-level authorization is **not sufficient**. Every read and every mutation
also enforces object-level authorization **at the data-access layer** (row-level
security or equivalent), not solely in application logic, given the financial and
evidentiary sensitivity of every entity.
**[SOURCE §5.2 + RECOMMENDED IMPLEMENTATION — PRD §35.2]**

- Customer reaches only their own `LIFT` / `AGMT` / `CMPL`
- Rider only their own `LEAD`
- Supplier only their own `CONT` / `PAYT`
- Technician only their own wallet and assigned jobs
- QC only their assigned inspections

The permission matrix is PRD §5.2. Read it there; do not restate it.

## Anti-privilege-escalation

- **Non-Negotiable 3:** the person who does the work never approves the work.
  QC is structurally separate — Level-5 promoted technicians who no longer
  install. Self-certification and self-audit must be *impossible*, not merely
  disallowed. Enforced by `assertNotSelfApproval`.
- **Rotation lock:** the same inspector cannot audit the same technician within
  the configured window; inspector drawn from a different zone where possible.
  **[SOURCE — PRD §14.2]**
- **Admin cannot approve a margin below 20%** — routes to Owner.
- **Nobody can approve an unlock with fewer than 3 keys.** No override exists at
  any level, and the UI must not imply one does.
- **The admin is audited too.** Every Admin and Owner decision is permanently
  logged with actor, timestamp and written reason. **[SOURCE — PRD §31.3]**

## Tenant isolation

See `demo-mode.md`. A demo token must be **structurally incapable** of
authorizing a production call. Boundary-crossing attempts are P0 security events.

## Audit

Every state-changing action emits an `AuditEvent`. Every ID issuance, evidence
verification, escalation transition and payment-gate crossing is itself an audit
event. The audit store is append-only. **[SOURCE — PRD §35.8]**

## Encryption, secrets, PII

**[RECOMMENDED IMPLEMENTATION — PRD §35.3]** Standard practice for the implied
sensitivity level: encryption in transit and at rest; KYC document references
encrypted; secrets never in source, never in `current-issues.md`, never in a log
line. The source does not specify a cryptographic policy.

## Location — a hard technical rule, not a policy note

> *"Location tracking must stop at check-out — tracking a worker's off-hours
> movement is both unlawful and a guaranteed way to lose your workforce."*

**The location service must structurally stop collecting and transmitting a field
worker's GPS the moment they check out — not merely stop displaying it.**
Mandatory negative test: no GPS record exists for any field worker with a
timestamp after their check-out. **[SOURCE — PRD §35.7, Part 14 Risk #5]**

The 90-minute stationary safety ping is framed as *safety, not surveillance*, and
that framing must hold in the copy. **[SOURCE — UX Arch Law IV]**

## Biometric and DPDP dependency

Fingerprint biometric for the technician unlock key; front-camera liveness selfie
at every digital-signature moment — agreement, unlock, handover.
**[SOURCE — PRD §35.5]**

**[LEGAL/COMPLIANCE DEPENDENCY]** Biometric handling must comply with DPDP Act
consent and retention requirements. The biometric-processing vendor is
`«TBD / PRODUCT DECISION REQUIRED»`. CCTV retention period is
`«TBD / PRODUCT DECISION REQUIRED»`. The full DPDP compliance programme —
privacy policy, consent flows, retention periods, data localization, breach
response — is recommended but unspecified in source. **[PRD §35.5, §35.6, §48.1]**

## Fraud and abuse

Anti-spoofing: `evidence-policy.md`. The 24-scenario exception playbook: PRD §30.
Security and fraud test cases: PRD §40 — all of them are required, including
account-takeover step-up authentication **[RECOMMENDED IMPLEMENTATION]**.

## The honest limit — Law 12

This system reduces financial, material and disputational risk to near zero. It
**cannot eliminate statutory lift-safety liability in Maharashtra. A platform
cannot contract out of a statutory safety duty.** No copy, no marketing string,
no legal template may claim zero liability without that caveat.
**[SOURCE — PRD §4.1 Law 12, §48.1]**

**[LEGAL/COMPLIANCE DEPENDENCY]** Maharashtra lift licensing, the Electrical
Inspectorate permission workflow (which the source states is *currently missing
entirely* from the app design), insurance, and gig-worker classification under
the Code on Social Security 2020 are all unresolved. They are go-live blockers,
not post-launch cleanup. **[PRD §48.1, Part 14 Risks #1, #2, #4]**
