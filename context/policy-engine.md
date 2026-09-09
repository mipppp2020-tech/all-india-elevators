# Policy Engine

**One versioned, server-side policy library, consumed by every module.** A change
to a threshold or a ladder timing is one audited configuration change, not a
multi-service code change.
**[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT, PRD §4 cross-cutting note]**

`services/policy/` is a **protected** folder. Rules live here and nowhere else. A
module that re-implements a check inline has introduced a second, weaker copy
that will drift — that is a defect, not a shortcut.

## The conceptual surface

Names are the agent's to choose. **The single enforcement point is not.**

```ts
assertTokenPaid(liftId): void                  // Gate 1
assertQCCleared(liftId): void                  // Gate 2
assert90PercentPaid(contId): void              // Gate 3
assertEvidenceVerified(sopxId): void           // Gate 4
assertFinalPaymentPaid(liftId): void           // Gate 5
assertMarginFloor(quote, actorRole): void      // NN2
assertAuthorized(actor, action, object): void  // role + object level
assertNotSelfApproval(actor, workRecord): void // NN3
assertSafetyStepNotBonused(step, bonus): void  // NN4
assertDemoIsolation(session, target): void     // Law 10
```

Each is a **contract sketch, not an implementation.** No function bodies belong
in this pack.

Supporting assertions the sources also require, under the same rules: geofence
tolerance · sequence integrity (step N+1 before step N verified) ·
perceptual-hash uniqueness · mock-location rejection · rotation lock (same QC
cannot audit the same technician within the configured window) · gamification
budget cap · supplier concentration cap · escalation-ladder timing · unlock
window and 3-of-3 key completeness · post-checkout location stop.

## Rules

1. **Every assertion throws; none returns a boolean.** A caller cannot
   accidentally ignore a `false`. The thrown error carries the lock name, the
   requirement, the custodian and the consequence, so a `KeyringGate` can be
   rendered from it directly rather than inventing copy.
2. **Assertions run server-side, before the mutation, inside the transaction.**
   A client-side call is a UX courtesy and is never the enforcement.
3. **Every assertion reads its numbers from configuration**, versioned per
   `code-standards.md`. No literal thresholds inside the policy engine either.
4. **Every assertion evaluation is auditable.** A rejection logs the specific
   check that failed. **[SOURCE — Law 11]**
5. **Every assertion is versioned.** The policy version in force at decision
   time is recorded on the resulting audit event, so a dispute six months later
   replays against the exact logic that applied.
6. **AI never substitutes for an assertion.** An AI signal may be an input to an
   assertion; it is never the assertion. See `ai-policy.md`.
7. **Configuration changes are non-retroactive.** A job created before a change
   keeps the policy version it started under. **[SOURCE — PRD §31.6]**

## Enforcement point map

| Rule | Assertion | Called from |
|---|---|---|
| Gate 1 | `assertTokenPaid` | agreement creation, `CUST`/`LIFT` creation, shaft-SOP dispatch |
| Gate 2 | `assertQCCleared` | drawing release, BOM generation, supplier allocation |
| Gate 3 | `assert90PercentPaid` | Key 3 issuance in the unlock service |
| Gate 4 | `assertEvidenceVerified` | wallet credit, next-step unlock, kit-pouch unlock |
| Gate 5 | `assertFinalPaymentPaid` | NOC/warranty/manual generation, held-payout release |
| NN1 | none — **no code path exists** | evidence capture component |
| NN2 | `assertMarginFloor` | quote write, negotiation write, Owner override write |
| NN3 | `assertNotSelfApproval` | QC assignment, QC verdict write, audit assignment |
| NN4 | `assertSafetyStepNotBonused` | bonus calculation in the wallet service |
| NN5 | none — architecture | offline queue, every capture surface |
| Law 10 | `assertDemoIsolation` | tenant middleware, every outbound adapter |

NN1 and NN5 have no assertion **by design**. A camera-only requirement is
satisfied by the *absence of a code path*, not by a check — a check implies a
path exists to check. Offline is satisfied by architecture, not by a guard.

## What the policy engine is not

Not a rules DSL. Not a workflow engine. Not runtime-configurable by an end user.
It is a plain, typed, versioned library of assertions over configuration values,
and it should stay boring enough that a reviewer can read all of it in one
sitting.
