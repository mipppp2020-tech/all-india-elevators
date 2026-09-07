# Offline Policy

**Non-Negotiable 5. Not a degraded mode — architecture.** *"Concrete shafts and
basements have no signal. If the app requires connectivity, it fails at the exact
moment it matters most."* **[SOURCE — PRD §27, §4.3]**

`Slate` (Technician, QC) is architected **offline-first**. `Sunlight` and
`Premium` are online-first with graceful degradation. A genuine architectural
fork, not a preference. **[SOURCE — UX Arch Part 0.6]**

## The pipeline

```
local persist -> queue -> reconnect -> idempotent replay -> reconcile
```

## States

`saved · queued · syncing · synced · failed · retry-required`

A **permanently failed** item must surface distinctly from *syncing*. A corrupted
or unsendable capture must never sit invisibly in a queue forever.
**[RECOMMENDED IMPLEMENTATION — PRD §27.2]**

## Rules

1. **Nothing captured is ever silently lost.** Under any circumstance. This is
   the one absolute in this file. **[SOURCE — UX Arch Law VIII]**
2. **No capture is ever blocked on connectivity.** Photos, GPS pings, checklist
   state and step-completion attempts all write to a durable local queue.
3. **Every offline-originated action carries a client-generated idempotency key**
   assigned at creation, so a retried sync after a partial failure cannot
   double-submit or double-credit. Keys must be unguessable and unforgeable —
   a guessable key is a replay-based duplicate-credit fraud.
   **[RECOMMENDED IMPLEMENTATION — PRD §27.2, AIEC-004]**
4. **Sync preserves original capture sequence.** The server enforces the sequence
   lock against *true server state*, and rejects an out-of-order item with a
   clear reason. It never silently reorders. **[SOURCE — PRD §27.2, §41]**
5. **Offline-originated entities use a temporary local reference until the server
   issues the real ID.** IDs are never client-generated.
   **[SOURCE — PRD §28.3, AIEC-001]**
6. **Server timestamp remains canonical.** Offline capture time is informational
   only. A skewed device clock must not be able to game sequencing — ordering is
   validated by upload sequence and internal consistency. **[SOURCE — Law 11]**
7. **The queue survives app kill and restart.**
8. **Perceptual-hash and idempotency checks apply equally** to synced-offline
   evidence and live evidence. **[INFERENCE — consistency requirement]**
9. **Partial sync leaves the remainder queued and clearly flagged**, never
   silently dropped. **[RECOMMENDED IMPLEMENTATION]**
10. **Sync gap over 12 hours flags the job for spot QC.** An explicit fraud and
    quality safeguard against a full day of undocumented work batch-uploaded
    later. **[SOURCE — PRD §27.3, §30 #11]**

## What must work offline, by role

| Role | Capability |
|---|---|
| Rider | Full offline lead capture; photos and GPS queue; wallet shows syncing |
| Technician | Full offline: cached schedule and SOP tree, steps, photos, checklists; syncs on exit |
| QC | Same cache-and-queue pattern **[INFERENCE — PRD §27.1]** |

`«TBD / PRODUCT DECISION REQUIRED»`: whether QC has its own sync-gap threshold or
inherits the technician's 12-hour rule. **[PRD §27.4]**

## Interface behaviour — Law VIII

Offline is **quiet and expected**. Standard offline UX is an apology — a red bar,
a warning triangle, a retry. Shown to a technician forty times a day, that reads
as a broken app.

- Neutral, **never red**. No warning styling for a known-offline environment.
- The user sees a **queue depth**, not a failure. The word *error* never appears
  for a shaft with no signal. The word *failed* never appears for a queued item.
- **Reconnection is the event worth animating** — the sync sweep, the count to
  zero, then the money settling. *"3 of 3 sent · ₹4,200 moved to Pending."* This
  is the one expressive animation `Slate` allows.
- Copy template: *"{n} actions saved on this phone. Your evidence, location and
  credits are safe here. They'll send themselves when you're back in signal."*

**[SOURCE — UX Arch Law VIII, §3.16; DS §7.3]**

## Test matrix

PRD §41 in full: no internet · intermittent · reconnect · app restart · low
storage · duplicate sync · conflicting state · failed upload · delayed GPS ·
clock mismatch · 12-hour gap flag. Plus the airplane-mode end-to-end test from
AIEC-004. **The app is tested in a real basement shaft before launch.**
**[SOURCE — PRD §27, Part 14 Risk #11]**
