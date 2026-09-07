# Project State Machine

**One authoritative transition mechanism.** Screens never mutate lifecycle state directly. Every transition is a server-side function that evaluates its guard through `policy-engine.md`, writes the new state, and emits an Event Spine event plus an `AuditEvent` in the same transaction. **[SOURCE — PRD §29]**

## The canonical `LIFT` lifecycle

```
Lead -> Quote -> Token (GATE 1) -> Shaft Readiness -> QC (GATE 2) -> Material
 -> 90% (GATE 3) -> Container Unlock -> Installation -> Evidence (GATE 4)
 -> QC Audit -> Handover -> Final 10% (GATE 5) -> NOC -> AMC
```

## `LIFT` states and transitions

Source: PRD §29.4. **[SOURCE]**

| From | Event | Guard | To |
|---|---|---|---|
| (start) | token paid | `assertTokenPaid` (Gate 1) | `ShaftReadiness` |
| ShaftReadiness | customer marks ready, or 14-day SLA passes | — | `QCPending` |
| QCPending | QC passes checklist | all items PASS | `Cleared` |
| QCPending | QC fails any item | — | `Rework` |
| Rework | re-inspection booked | — | `QCPending` |
| Cleared | drawings released, BOM generated | `assertQCCleared` (Gate 2) | `MaterialAllocated` |
| MaterialAllocated | container dispatched | container sealed, IoT armed | `InTransit` |
| InTransit | geofence arrival | — | `AwaitingPayment90` |
| AwaitingPayment90 | 48h window expires unpaid | — | `Returned` (terminal) |
| AwaitingPayment90 | 90% paid + 3-of-3 unlock | `assert90PercentPaid` (Gate 3) | `CustodyTransferred` |
| CustodyTransferred | technician begins SOP | job accepted | `InstallationInProgress` |
| InstallationInProgress | step verified | `assertEvidenceVerified` (Gate 4) | `InstallationInProgress`, next step unlocked |
| InstallationInProgress | unannounced QC audit at 40-90% | — | `SurpriseAudited` |
| SurpriseAudited | pass or minor rectified | — | `InstallationInProgress` |
| SurpriseAudited | major failure | — | `WorkStopped` |
| WorkStopped | reassigned or rectified | — | `InstallationInProgress` |
| InstallationInProgress | all 24 steps verified | — | `HandoverPending` |
| HandoverPending | triple signature complete | 3 parties geofenced + liveness | `FinalPaymentPending` |
| FinalPaymentPending | final 10% paid | `assertFinalPaymentPaid` (Gate 5) | `NOCIssued` |
| NOCIssued | AMC auto-activates | — | `AMCActive` |
| AMCActive | complaint / service / annual renewal | — | `AMCActive` |

## The other state machines

Each is authoritative in its own PRD section. Do not restate them here; read them there and implement the transition function in the owning module.

| Machine | PRD | Owning module |
|---|---|---|
| Lead | §29.1 | `services/sales` |
| Quote | §29.2 | `services/pricing` |
| Agreement | §29.3 | `services/agreements` |
| QC inspection | §29.5 | `services/qc` |
| Material / BOM / kit | §29.6 | `services/material` |
| Container | §17.2, §29.7 | `services/container` |
| Unlock (triple-key) | §18.4, §29.8 | `services/container` |
| Technician job | §29.9 | `services/jobs` |
| SOP step | §20.3, §29.10 | `services/sop` |
| Evidence | §29.11 | `services/evidence` |
| Payment | §29.12 | `services/payments` |
| Handover | §29.13 | `services/handover` |
| NOC | §29.14 | `services/handover` |
| AMC | §29.15 | `services/amc` |
| Exception | §29.16, §30 | `services/exceptions` |

## Rules that bind every machine

1. A transition exists only if the PRD names it. There is no generic "set state" endpoint.
2. Every transition evaluates its guard through the policy engine. A guard is never re-implemented inline.
3. Every transition emits an `AuditEvent` and an Event Spine event in the same transaction as the state write.
4. Transitions are idempotent by transition key; a replay is a no-op returning the original result.
5. Terminal states (`Returned`, `Lost`, `Cancelled`, `CustodyTransferred` for a container) accept no further transitions.
6. `waiting` and `blocked` are different. Waiting means the system is correctly holding for a named custodian and is healthy; blocked means something is wrong. Never collapse them. **[SOURCE — DS §6]**
7. Every state that a user can see renders with the five-slot status grammar, naming its custodian, clock and consequence. **[SOURCE — UX Arch Law II]**
8. Offline-originated transitions replay through the same guards on sync. The server rejects an out-of-order sync exactly as it would reject a live out-of-order submission — it never silently reorders. **[SOURCE — PRD §27.2]**
