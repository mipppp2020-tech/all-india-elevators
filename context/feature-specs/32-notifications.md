# 32 — Notifications

## Goal
Every notification names what is needed from whom, reaches a rider who cannot
read the screen, and survives Meta rejecting a template.

## Source
PRD §33, §4.1 Law 3 · UX Arch §3.21 · backlog **AIEC-018**. Provenance:
**[SOURCE]** for the catalogue and the fallback requirement; the per-notification
template is **[RECOMMENDED IMPLEMENTATION — §33.2]**.

## Scope
The notification catalogue from PRD §33.1; channel adapters (WhatsApp, SMS,
voice/IVR, push, in-app); **live, tested fallback chains**; deduplication;
priority; `NotificationCenter`; the escalation-ladder pushes.

## Out of scope
Provider selection (`«TBD»`, §48.2). Email — **not named in source as a channel;
treat as `«TBD»`, optional, and do not build it by default.** The alert queue
(spec 33).

## Actors and authorization
All roles receive. Object-level authorization applies to content: a notification
never carries a field its recipient's role may not see.

## Dependencies
01-31.

## Design decisions
**`NotificationCenter` has three sections, never one stream: needs you · for
information · done. Sorted by required action, not by time.** Time sorting is how
a notification list becomes a place people stop looking.

**Every push in a field role carries a voice option in the user's language,
because a rider with a helmet on cannot read.**

## States and transitions
`Notification`: Queued → Sent → Delivered / Failed, with the fallback chain
firing on failure. **[PRD §37]**

## Business rules and invariants
- **The fallback chain must be live and tested, not theoretical:** WhatsApp then
  SMS then voice, with RCS available. *"Meta can reject templates or restrict the
  number. A core sales channel sits outside your control."*
- **On template rejection: automatic fallback to SMS plus voice, and Admin is
  alerted to fix the template.** **[§30 #21]**
- **WhatsApp templates are pre-approved per language.**
- **Deduplication by idempotency key per triggering event**, so a retried backend
  job does not double-send.
- Push follows the Law 3 escalation ladder — nudge, warning, penalty, reassign —
  at configured timings.
- **On track produces no notification at all.** *"No noise when things are fine."*
- P0 notifications ring the Admin's phone directly.
- Every notification states what is needed and from whom — Law II applies to
  notifications as much as to screens.

## Requirements by surface
- **UI:** `NotificationCenter` with its three sections; in-app alerts never cover
  a primary action
- **Mobile:** voice option on every field-role push; audio is never the sole
  channel — every sound has a haptic and a visual twin
- **Offline:** queued notifications deliver on reconnect; nothing is dropped
- **API:** `POST /notify` — internal only, keyed by triggering event
- **Data:** `Notification` with `dedup_key`, channel, priority, delivery and
  fallback history
- **Audit:** every send, every failure, every fallback, every template rejection
- **Idempotency:** the `dedup_key` is the core of this slice
- **Localization:** every template, push and voice script in three languages
- **Error handling:** an exhausted fallback chain is itself an alert to Admin,
  never silence

## Time budget
P0 to the Admin's phone: immediate. **P0 unacknowledged to the Owner's phone: 15
minutes** — exact target is gap G14.

## Verification checklist
- [ ] Every catalogue entry in PRD §33.1 has a trigger, recipient, priority,
      purpose, channel, retry, fallback and dedup key
- [ ] The full fallback chain is exercised end to end in a test, not mocked at
      the first hop
- [ ] Template rejection falls back automatically **and** alerts Admin
- [ ] The voice option works in Marathi and Hindi
- [ ] **NEGATIVE:** a retried backend job does not double-send
- [ ] **NEGATIVE:** a notification never carries a field outside the recipient's
      role mask
- [ ] **NEGATIVE:** an on-track job produces no notification
- [ ] **NEGATIVE:** an exhausted fallback chain never fails silently
- [ ] **NEGATIVE:** no email channel is built by default
- [ ] DoD §44: localization complete, audit complete, idempotency complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §33.3 → WhatsApp rejection handling → live fallback chain →
`services/notify/` → end-to-end fallback test. Law 3 → escalation ladder pushes →
scheduled sends → ladder-timing test.
