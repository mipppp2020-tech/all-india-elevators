# 09 — Offline Queue and Sync

## Goal
A technician in a concrete shaft loses nothing, ever, and the app never tells
them anything is wrong.

## Source
PRD §27, §41, §4.3 NN5 · UX Arch Law VIII, §3.16 · DS §7.3 · backlog
**AIEC-004**. Provenance: **[SOURCE]** for the requirement and the 12h flag;
**[RECOMMENDED IMPLEMENTATION]** for idempotency keys, conflict handling and
failure surfacing.

## Scope
Durable local queue; client-generated idempotency keys; sequence-preserving sync;
background sync on network recovery; the six queue states; `OfflineQueue`
component and the reconnection sweep; 12-hour sync-gap detection.

## Out of scope
Any role's screens. The server-side sequence lock (spec 24 owns the SOP one;
this slice must **call** it, not re-implement it).

## Actors and authorization
Rider, Technician, QC. Queue contents are private to the device and the actor.

## Dependencies
01-08.

## Design decisions
`offline-policy.md` is authoritative. **Offline is quiet and expected; the
reconnection is the event worth animating** — the sweep, the count to zero, then
the money settling: *"3 of 3 sent · ₹4,200 moved to Pending."* This is the one
expressive animation Slate allows.

Copy: *"{n} actions saved on this phone. Your evidence, location and credits are
safe here. They'll send themselves when you're back in signal."*

## States and transitions
`saved → queued → syncing → synced`, or `→ failed → retry-required`. A
permanently failed item surfaces **distinctly from syncing**.

## Business rules and invariants
- **NN5:** offline-first is architecture, not a degraded mode. **No capture is
  ever blocked on connectivity.**
- **Nothing captured is ever silently lost, under any circumstance.**
- **Sync preserves original capture order.** The server enforces the sequence
  lock against **true server state** and rejects an out-of-order item with a
  clear reason. It never silently reorders.
- **Idempotency keys must be unguessable and unforgeable** — a guessable key is a
  replay-based duplicate-credit fraud.
- **Server timestamp stays canonical.** A skewed device clock cannot game
  sequencing.
- **Sync gap over 12 hours flags the job for spot QC.**

## Requirements by surface
- **UI:** `OfflineQueue` — neutral, never red; queue depth, never a failure
  count; **the word "error" never appears for a shaft with no signal, and
  "failed" never appears for a queued item**
- **Mobile:** queue survives app kill and restart
- **Offline:** this is the offline slice
- **API:** `POST /sync` — batch, ordered, idempotent
- **Data:** IndexedDB durable store; server-side idempotency-key ledger
- **Audit:** sync-gap events; every rejected out-of-order item with its reason
- **Idempotency:** the core of this slice
- **Localization:** all queue copy in three languages, with a voice option
- **Error handling:** a permanently unsendable item is surfaced and actionable,
  never invisible

## Implementation
`services/offline-sync/` — `queue-store.ts`, `sync-worker.ts`,
`idempotency.ts`, `gap-detector.ts`; `components/workflow/offline-queue.tsx`.

## Time budget
Reconnection sweep is the one place Slate may be expressive; it must not block
the next capture.

## Verification checklist
- [ ] Full airplane-mode session: capture, kill the app, restart, reconnect —
      every item syncs **exactly once, in original order**
- [ ] A sync gap over 12 hours produces a QC spot-check flag automatically
- [ ] **NEGATIVE:** a duplicate sync of the same queued item is rejected by the
      server idempotency check
- [ ] **NEGATIVE:** an out-of-order item is **held or rejected with a clear
      reason**, never silently reordered
- [ ] **NEGATIVE:** a skewed device clock cannot reorder submissions
- [ ] **NEGATIVE:** no red styling, no "error", no "failed" string appears in any
      known-offline state
- [ ] Low-storage case warns before capture fails; no queued photo is silently
      dropped
- [ ] The full PRD §41 offline matrix passes
- [ ] DoD §44: offline complete, idempotency complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
NN5 / REQ-NN5 → offline must work → local-first queue + idempotent replay →
`services/offline-sync/` → PRD §41 matrix, duplicate-sync and out-of-order tests.
