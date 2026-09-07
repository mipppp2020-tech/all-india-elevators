# Payment Policy

All amounts are illustrative configuration. See `code-standards.md`.
**[SOURCE — PRD §13, §10.5]**

## Payment types

| Type | Trigger | Recipient |
|---|---|---|
| Token | agreement signature | Company — commitment device, not material revenue |
| Material / 90% | container geofence-arrives at site | escrow, then supplier same day |
| Final 10% | handover complete, before NOC | Company; releases technician's held payout |
| Supplier settlement | same day the customer's 90% clears | Supplier |
| Technician payout | weekly, Friday, from Cleared balance | Technician |
| Micro-rewards | instant on verification | worker wallet, Pending then Cleared |
| Penalties | on confirmed shortfall or violation | Pending first, then Cleared |
| AMC | annual renewal, Year 2+ | Company |

**[SOURCE — PRD §13.1]**

## The gates

Gate 1 token · Gate 3 ninety percent · Gate 5 final ten percent. Full force and
override authority in `aiec-business-rules.md`. Gates 1 and 3 have **no override
at any level**. Gate 5 escalates to a payment plan then legal per the signed
agreement, never to a workaround. **[SOURCE — PRD §4.2]**

## Wallet mechanics

Credits land in **Pending** and become **Cleared** on QC or AI verification.
Cleared auto-pays every Friday to the linked bank account. Penalties deduct from
Pending first, then Cleared. The full ledger is visible to the worker, and
**every line carries its `WLET` ID and taps through to the evidence that earned
it.** A worker who can trace every rupee back to a photograph is a worker who
trusts the ledger. **[SOURCE — PRD §13.3, UX Arch §3.9]**

### Gamification Budget Cap

Total micro-rewards on a job are capped at a configured percentage of that job's
gross margin, computed at deal-won time. The system **refuses** to issue credits
beyond the cap and substitutes non-cash rewards — badges, rank, priority job
access — surfaced to the worker, never silently blocked. **[SOURCE — Law 4]**

**Ledger classification.** Conversion commissions and completion bonuses are
**direct cost of sale**. Only streaks, leaderboard, target and wastage bonuses
count against the discretionary cap. Getting this wrong makes gamification spend
look uncontrolled to an auditor or investor.
**[SOURCE — PRD §13.3, explicit correction in the manual]**

## Refunds, failures, reconciliation

- **Token forfeiture** if a customer disappears after the shaft SLA lapses is
  *treated per the agreement clause*. The exact forfeiture-vs-credit logic is
  `«TBD / PRODUCT DECISION REQUIRED»` — a contractual term, not a numeric rule.
  **[SOURCE — PRD §13.4]**
- **Non-payment at container arrival:** truck recalled, material returns to the
  supplier, zero loss to company or supplier.
- **Gateway outage:** auto-retry across alternate rails; customer notified;
  **SLA clocks pause.**
- **Dispute at handover:** final 10% held in escrow, forfeited to neither side,
  pending independent re-inspection within 24h.
- **Customer refuses final 10%:** no NOC; payment plan, then legal per the
  agreement.

## Webhooks and idempotency

**[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT, PRD §13.5]**

- Every provider callback is idempotent. A duplicate webhook for the same `PAYT`
  must not double-credit escrow, double-pay a supplier, or double-fire a cascade.
- **Gate cascades are resumable sagas, not single synchronous transactions.** The
  token cascade alone fires eight downstream actions. A partial failure must
  never leave money moved with the gate's consequences unfired, or the reverse.
- A daily reconciliation job compares local `PAYT` status against the provider's
  settlement report and surfaces every disagreement on Admin Money Control.
- A callback must match a known `PAYT` and a valid provider signature. A callback
  for a payment never initiated is rejected and raised as an anomaly.
  **[SOURCE — PRD §40]**

## Override authority — and where none exists

| Decision | Who |
|---|---|
| Deal at 20-30% margin | human Sales Desk |
| Deal below 20% margin | **Owner only**, written reason, permanently logged |
| Emergency payout outside the Friday cycle | Admin, written reason |
| Penalty waiver | Admin, written reason |
| Refund or goodwill credit | Admin, written reason |
| Unlock with fewer than 3 keys | **nobody — no override exists at any level** |
| Gate 1 bypass | **nobody** |
| Gate 2 bypass | none documented; treat as hard, `«TBD»` |

Every Admin and Owner decision is permanently logged with actor, timestamp and
reason. **The admin is audited too.** **[SOURCE — PRD §31.3]**

## Legal boundary

**[LEGAL/COMPLIANCE REVIEW REQUIRED — PRD §13.6, §48.1]** Collecting the
customer's 90% and paying the supplier from it may make the platform a
**principal** rather than a marketplace, which changes GST treatment, may trigger
RBI payment-aggregator obligations, and affects who legally owns goods in
transit. **No escrow, nodal-account or aggregator structure is assumed by this
pack.** A payments lawyer and CA must decide before the first large payment
moves. Sandbox integration may proceed; production money movement may not.
