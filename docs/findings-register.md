# Findings Register

Open defects found during the 2026-08-31 baseline audit of `main`.

Nothing here is speculative. Every entry names the file, the line, and the
input that makes it fail. Severity is about consequence, not effort.

Status legend: **OPEN** — confirmed, unfixed. Close an entry by linking the
commit that fixes it; do not delete entries.

> Baseline at time of audit: `pnpm typecheck` exits 0, `pnpm check` (biome,
> 89 files) exits 0. Both were green *while every finding below was already
> present.* That is the point of F-01.

---

## F-01 — Live canister data never matches the UI's state enum · **CRITICAL** · OPEN

**Where:** `src/frontend/src/pages/admin/AnalyticsTab.tsx:238`, and 27 further canister-boundary
`as unknown as` casts across `DispatchTab`, `JobsTab`, `OverviewTab`,
`PayoutsTab`, `TechnicianDirectory`, `TechnicianPage`.

Bindgen emits job states as lowerCamelCase strings — `"completed"`,
`"enRoute"`, `"pendingSig"`. The UI enum uses SCREAMING_SNAKE —
`"COMPLETED"`, `"EN_ROUTE"`, `"PENDING_SIGN"`. They are different strings.

`AnalyticsTab` casts the live array straight onto the mock type:

```ts
const jobs = liveJobs && liveJobs.length > 0
  ? (liveJobs as unknown as typeof mockJobs)   // :238
  : mockJobs;
```

**Failure:** with one real job in the canister, the mock fallback switches off
and `COMPLETED_STATES.includes(j.state)` (`:262`, `:307`, `:332`, `:358`,
`:411`) is false for every job. Revenue, turnaround, and completion KPIs all
render zero. No error, no warning — the dashboard just quietly reports that the
business did nothing.

The shape mismatch runs deeper than the enum. Live `Job` has `requestedAt`; the
mock has `createdAt`, so `isWithinRange(j.createdAt, ...)` (`:251`) reads `undefined` and
filters everything out. `financials` is optional on the wire and dereferenced
unconditionally at `:265`, `:311`, `:337`, `:365`. Ids are `bigint`, not `string`.

**Why typecheck is green:** `as unknown as` erases the mismatch by design. This
is the single highest-value fix in the repo.

**Fix:** one adapter module — `backendJobToUiJob(job: BackendJob): UiJob` —
owning enum translation, `requestedAt → createdAt`, `bigint → string`, and
optional unwrapping. Then ban `as unknown as` at the canister seam and let the
compiler do its job.

---

## F-02 — Financial model creates money · **CRITICAL** · OPEN

**Where:** `src/backend/lib/jobs.mo:52` (`calcFinancials`).

```
platformRevenue  = commissionAmount + totalGST
technicianPayout = jobAmount - commissionAmount
```

GST is added to platform revenue but never charged to anyone. The client pays
`jobAmount`; the two outflows sum to `jobAmount + totalGST`.

**Reproduce** with seeded job 0 (`main.mo`, ₹8,500.00 breakdown, high priority):

| | Paise | ₹ |
| --- | ---: | ---: |
| `jobAmount` | 850000 | 8,500.00 |
| `commissionAmount` (15%) | 127500 | 1,275.00 |
| `totalGST` (18% of commission) | 22950 | 229.50 |
| `platformRevenue` | 150450 | 1,504.50 |
| `technicianPayout` | 722500 | 7,225.00 |
| **payout + revenue** | **872950** | **8,729.50** |
| **overshoot** | **22950** | **229.50** |

The stored demo financials carry the same error, so any report built on them
inherits it.

**Decide, then encode:** either GST is charged on top of `jobAmount` (client
pays `jobAmount + totalGST`) or it is carved out of commission
(`platformRevenue = commissionAmount`, GST held as liability). Both are
defensible; the current state is neither. Add the conservation assertion so it
cannot regress.

---

## F-03 — `updateJobState` has no authorisation gate · **CRITICAL** · OPEN

**Where:** `src/backend/mixins/jobs-api.mo:91`.

The method resolves the caller's role and then never uses it for a decision. It
validates the *transition*, not the *actor*. Any principal holding any role —
including a `#client`, including a technician with no connection to the job —
can walk any job through `pendingSig → completed → invoiced → closed`.

Its siblings are gated: `assignTechnician` (`:122`) and `adminOverride`
(`:149`) are both admin-only. This one was missed.

Two related leaks in the same file:

- `getJob:62` — the code comments the hole itself: *"Technician can only see
  jobs assigned to them — we need their TechId, which we don't have here."*
  Any technician reads any assigned job.
- `listJobs:86` — `techId` is caller-supplied and unchecked, so a technician
  enumerates another technician's jobs by passing their id.

**Fix:** resolve the caller's `TechId` from `techStore` by principal, then
enforce: admin, or the technician assigned to this job, may advance state; the
owning client may sign off. Scope reads the same way.

---

## F-04 — IS 17900 closure gate is advertised but not enforced · **HIGH** · OPEN

**Where:** `src/backend/mixins/compliance-api.mo:72` vs `jobs-api.mo:91`.

`ComplianceLib.validateClosureCompliance` correctly refuses closure without a
passing checklist. It is reachable only through `validateJobCompliance`, a
`query` the frontend may call if it feels like it. `updateJobState(id, #closed)`
never calls it.

`project.json` sells this as "IS 17900:2025 compliance enforcement — mandatory
checklist gates before job closure." On a compliance product, a gate the client
can skip is not a gate — it is a suggestion with a certificate.

**Fix:** call `validateClosureCompliance` inside `updateJobState` on any
transition into `#closed` (and arguably `#completed`), returning `#err` with the
failing checklist codes. Keep the query for pre-flight UX.

---

## F-05 — `isInterState` is caller-supplied and unverified · **HIGH** · OPEN

**Where:** `src/backend/types/jobs.mo` (`CreateJobInput`), consumed at
`lib/jobs.mo:52`.

The client declares whether a job is inter-state, and that flag alone decides
CGST+SGST versus IGST. The canister already stores the building's `state`
(`types/assets.mo`) and could derive it.

**Failure:** a client books a Maharashtra job and flags it inter-state; GST is
booked as IGST against the wrong jurisdiction. That is a filing error, not a
display bug.

**Fix:** derive `isInterState` server-side from the building's state versus the
platform's registered state. Drop it from the input type.

---

## F-06 — `setStripeKey` fails silently for non-admins · **MEDIUM** · OPEN

**Where:** `src/backend/mixins/payments-api.mo:44`.

```motoko
switch (roles.get(caller)) {
  case (?#admin) stripeKey := key;
  case _ {};            // non-admin: nothing happens, nothing is said
};
```

Returns `async ()`, so the caller cannot distinguish success from refusal, and
no audit entry is written for a change to the platform's payment credential.

**Fix:** return `ApiResult<()>`, reject non-admins explicitly, and append an
audit entry recording that the key was rotated (never the key itself).

---

## F-07 — `jobList` is a second job store that is never written · **MEDIUM** · OPEN

**Where:** `src/backend/main.mo:49` (declaration), `:207-208` (only writes),
consumed by `ComplianceApi` for KPI computation.

`createJob` writes to `jobStore` only. `jobList` receives exactly the two jobs
seeded in `seedDemoData` and nothing thereafter. Every compliance KPI is
computed over those two rows for the life of the canister.

**Fix:** delete `jobList` and compute KPIs from `jobStore`. One store.

---

## F-08 — Uncontrolled admin bootstrap · **HIGH (pre-deploy)** · OPEN

**Where:** `src/backend/main.mo:62` (`assignRole`), `:86` (`seedDemoData`).

Both grant `#admin` to whoever calls first. `assignRole` lets an unassigned
caller name *any* principal as admin while no admin exists; `seedDemoData` is
public and grants admin to its caller as a side effect of seeding.

Acceptable in a demo canister. On mainnet, the first stranger to call the
canister owns the platform.

**Fix:** pin the initial admin to the deploying principal at install time, and
make `seedDemoData` admin-only (or strip it from release builds).

---

## F-09 — Eight UI job states the backend cannot produce · **MEDIUM** · OPEN

**Where:** `src/frontend/src/types/index.ts` — `CREATED`, `ACCEPTED`,
`SAFETY_CHECK`, `INSPECTED`, `PAYMENT_PENDING`, `PAID`, `CANCELLED`,
`DISPUTED`. 61 references outside the enum declaration.

Commented "extended states for legacy compat" — but there is no legacy; the
backend has never emitted them. They are styled in `StatusBadge.tsx` and bucketed
in `AnalyticsTab.tsx:110`, so they look supported.

The product gaps behind them are real: the backend has no way to cancel, reject,
or dispute a job at all. A stuck job stays stuck.

**Fix:** decide per state — promote into `types/jobs.mo` with transition rules
and audit semantics, or delete. `CANCELLED` and `DISPUTED` almost certainly need
promoting; the lifecycle is unusable in production without terminal exits.

---

## F-10 — `DESIGN.md` describes a system that was not built · **LOW** · OPEN

`DESIGN.md` specifies an eleven-state lifecycle (`pending`, `work_ongoing`,
`sign_off`, `escalated`, `no_show`, …) matching neither the backend nor the UI,
and a strict OKLCH-only palette. `StatusBadge.tsx` renders Tailwind
`sky/violet/lime/cyan` utility colours instead.

Harmless today, expensive later: it is the document a new contributor reads
first, and it will send them in the wrong direction on both the state machine
and the colour system.

**Fix:** reconcile it to what exists, or mark the divergent sections as intent
with a pointer to [domain-invariants.md](domain-invariants.md).

---

## Suggested order

1. **F-02** and **F-03** — money and authorisation. Both are small, contained
   backend edits.
2. **F-04**, **F-08** — the two claims that make this a compliance product.
3. **F-01** — the adapter. Largest, and it unlocks trustworthy dashboards.
4. **F-05**, **F-07**, **F-06** — correctness cleanup.
5. **F-09**, **F-10** — product decisions; needs a human, not a patch.
