# AIEC Domain Invariants

The things that must be true no matter who is writing the code.

Everything here is stated with a file reference. If you change one of these,
change this document in the same commit — an invariant nobody wrote down is an
invariant nobody keeps.

---

## 1. The job lifecycle has exactly one authority

**`src/backend/types/jobs.mo` is the source of truth.** Eleven states, linear:

```
requested → assigned → acknowledged → enRoute → onSite → ppeCheck
          → inProgress → pendingSig → completed → invoiced → closed
```

Two back-transitions are legal (`src/backend/lib/jobs.mo:10`):
`assigned → requested` (unassign) and `ppeCheck → onSite` (failed PPE, retry).
Everything else is rejected by `validateTransition`. There is no cancel, no
reject, no escalate, no no-show — a job that starts can only finish or sit.

### The three vocabularies in this repo

| Backend variant (canonical) | Bindgen string value | UI enum (`src/frontend/src/types/index.ts`) |
| --------------------------- | -------------------- | ------------------------------------------- |
| `#requested`    | `"requested"`    | `REQUESTED` |
| `#assigned`     | `"assigned"`     | `ASSIGNED` |
| `#acknowledged` | `"acknowledged"` | `ACKNOWLEDGED` |
| `#enRoute`      | `"enRoute"`      | `EN_ROUTE` |
| `#onSite`       | `"onSite"`       | `ON_SITE` |
| `#ppeCheck`     | `"ppeCheck"`     | `PPE_CHECK` |
| `#inProgress`   | `"inProgress"`   | `IN_PROGRESS` |
| `#pendingSig`   | `"pendingSig"`   | `PENDING_SIGN` |
| `#completed`    | `"completed"`    | `COMPLETED` |
| `#invoiced`     | `"invoiced"`     | `INVOICED` |
| `#closed`       | `"closed"`       | `CLOSED` |

The two enums align one-to-one in *meaning* and not at all in *value*.
`"completed" === "COMPLETED"` is `false`. Any UI comparison against live
canister data using the UI enum silently evaluates to false — see
[findings-register.md](findings-register.md) F-01.

**Rule: no raw comparison across the seam.** All translation goes through one
adapter module. Until that adapter exists, treat every
`liveJobs as unknown as ...` as a known bug site, not as working code.

### States the UI can render but the backend can never produce

`CREATED`, `ACCEPTED`, `SAFETY_CHECK`, `INSPECTED`, `PAYMENT_PENDING`, `PAID`,
`CANCELLED`, `DISPUTED` — 8 orphans, 61 references across the frontend. They are
reachable only from `src/frontend/src/data/mockData.ts`. They are not "legacy
compat"; they are a second product design that was never built.

Either promote them into `types/jobs.mo` or delete them. Do not leave them
half-alive.

### `DESIGN.md` describes a fourth vocabulary

`pending / in_progress / safety_check / work_ongoing / sign_off / payment /
closed / rejected / cancelled / escalated / no_show`. It matches neither the
backend nor the UI. Treat `DESIGN.md`'s state table as **aspirational product
intent, not a spec**, until someone reconciles it. Its colour system is also not
what `StatusBadge.tsx` implements.

---

## 2. Money is integer paise, and it must conserve

All amounts are `Nat` paise. `8500_00` is ₹8,500.00. Never floats, never rupees.

Rates are basis points: `1500` = 15%, `1800` = 18%.

Commission (`src/backend/lib/jobs.mo:52`):

| Job shape | Rate |
| --------- | ---- |
| `#annualMaintenanceContract` | 12% |
| `#emergency` priority | 18% |
| everything else | 15% |

GST is 18% of **commission**, not of job value. Intra-state splits CGST 9% /
SGST 9%; inter-state is IGST 18%. `isInterState` is caller-supplied and
currently unvalidated against the building's state — see F-05.

### The conservation invariant

> The client pays `jobAmount`. Every paisa of `jobAmount` must land in exactly
> one of: technician payout, platform commission, or tax liability.
> Nothing may be created.

**This invariant is currently violated.** `calcFinancials` produces
`technicianPayout + platformRevenue = jobAmount + totalGST`. On seeded job 0:
₹7,225.00 + ₹1,504.50 = ₹8,729.50 against a job amount of ₹8,500.00 — ₹229.50
of GST appears from nowhere because it is added to platform revenue but never
charged to anyone. See F-02.

Whichever way this is resolved (charge GST on top of `jobAmount`, or carve it
out of commission), add the assertion. A finance model that does not balance is
not a rounding question.

---

## 3. Authorisation is per-method, and absence of a gate is a bug

Every public method must resolve `roles.get(caller)` and then make an explicit
decision. "Authenticated" is not a permission level.

| Method | Required | Actual |
| ------ | -------- | ------ |
| `createJob` | client, admin | ✅ gated |
| `assignTechnician` | admin | ✅ gated |
| `adminOverride` | admin + reason | ✅ gated |
| `registerTechnician` | admin | ✅ gated |
| `createPayout` | admin | ✅ gated |
| `getAuditLog` / `listPaymentRecords` / `getKPIs` | admin | ✅ gated |
| `setStripeKey` | admin | ⚠️ gated but fails **silently** (F-06) |
| `updateJobState` | assigned technician or admin | ❌ **any role, any job** (F-03) |
| `getJob` (technician) | own jobs only | ❌ any assigned job (F-03) |
| `listJobs` (technician) | own jobs only | ❌ caller-supplied `techId` (F-03) |
| `getBuilding` / `listElevators` | tenant-scoped | ❌ any authenticated caller |

The pattern to copy is `assignTechnician` (`src/backend/mixins/jobs-api.mo:117`):
resolve role, reject explicitly, act, append audit.

### Role bootstrap

First principal to call `assignRole` with no admin present becomes admin
(`main.mo:62`). `seedDemoData` also grants `#admin` to its caller and is
uncontrolled (`main.mo:86`). **Both must be closed before any mainnet
deployment.** Whoever calls the canister first owns the platform.

---

## 4. Every state change writes an audit entry

`ComplianceLib.appendAudit` is append-only and takes actor, role, old state,
new state, and reason. Entries are never mutated or deleted — that is the
compliance product.

If you add a mutating method and it does not append an audit entry, it is
incomplete. Admin overrides additionally require a non-empty reason
(`jobs-api.mo:150`).

---

## 5. IS 17900:2025 gates closure — in intent, not yet in code

`project.json` advertises "mandatory checklist gates before job closure."
`ComplianceLib.validateClosureCompliance` implements exactly that check.

`updateJobState` never calls it. `validateJobCompliance` is a `query` the client
may choose to call, and a client-side gate on a compliance product is not a
gate. See F-04.

**Invariant to restore:** no job reaches `#closed` without a passing checklist
bound to that `jobId`, enforced inside the canister.

---

## 6. There is one job store

`main.mo` holds both a `jobStore : Map` and a `jobList : List`. `createJob`
writes only to the map; `jobList` is appended to only inside `seedDemoData`.
Compliance KPIs read `jobList` — so they report on 2 jobs forever, regardless of
platform activity. See F-07. Collapse to one store.

---

## 7. Frontend/backend contract

- Bindings are generated, never hand-edited: `pnpm bindgen` from the repo root
  after any change to a public backend method or type. `src/frontend/src/backend.d.ts`
  and `src/frontend/src/declarations/` are build outputs.
- Canister IDs are `bigint`. Timestamps are `bigint` nanoseconds, not
  JavaScript dates. `?T` in Motoko arrives as an optional field, not as `T`.
- `ApiResult` is discriminated on `__kind__`. Always branch on it; never assume
  `ok`.
- Mock data (`src/frontend/src/data/mockData.ts`, 4,794 lines) uses a different
  shape from the canister: string ids, ISO date strings, `createdAt` where the
  backend has `requestedAt`, non-optional `financials`. These two shapes must
  never meet without an adapter.
