# Evidence Policy

`EVID` is a single geo- and time-stamped photo or video. It is the trust root for
every evidence-gated payment in the system; bugs here have direct financial-fraud
impact. **[SOURCE — PRD §26]**

## Camera-only — Non-Negotiable 1

**Gallery upload does not exist on any evidence screen.** Not a disabled button.
Not a hidden menu item. Not a validation that rejects gallery files. **There is
no gallery-import code path anywhere in the evidence component.**
**[SOURCE — PRD §4.3 NN1, §26.2]**

The verification is a **static code-path audit**, not a UI test.

## Required attributes on every capture

| Attribute | Rule |
|---|---|
| Source | in-app camera only |
| GPS | attached at shutter-press; must satisfy the geofence |
| Timestamp | **server-assigned on receipt**; device/EXIF stored, never trusted |
| Actor | authenticated user; face-match spot checks for SOP evidence |
| Device | fingerprint logged for forensics **[RECOMMENDED IMPLEMENTATION]** |
| Perceptual hash | computed, checked against the full historical index |
| Liveness | front-camera capture at **every** signature moment |
| Parent ID | stamped at creation — there is no "attach to job" step |

**[SOURCE — PRD §26.1, §28.2]**

## Anti-spoofing — the nine checks

Mock-location detection on every GPS ping · camera-only capture ·
server-timestamp binding · geofence tolerance · sequence lock (step N+1 evidence
cannot exist before step N is verified) · perceptual-hash duplicate detection ·
liveness at signature moments · screen-of-a-screen detection · content
classification. **[SOURCE — PRD §26.2, §20.2]**

**Mock-location detection triggers immediate account suspension, not a warning.**
Every rejection logs the specific check that failed.

## Verification and the retry ladder

```
ALL PASS  -> verified -> credit lands in Pending -> next step unlocks
1 FAIL    -> "Retake photo N - [specific reason]", 2 retries allowed
2 FAILS   -> Admin review queue; step frozen pending a human decision
3 FAILS   -> access revoked; job rebroadcast with a surge bonus
```

**[SOURCE — PRD §20.3]** Apply the same shape to other evidence types unless a
different explicit rule is given. **[INFERENCE — PRD §26.3]**

A rejection reason is **specific and actionable**, never generic.

## The 4-hour appeal that pays while pending — Law V

**[SOURCE — PRD §26.3, Part 14 Risk #6; UX Arch Law V]**

> *"If the vision model wrongly rejects a legitimate photo, an honest technician
> goes unpaid. This is the fastest possible way to destroy trust in the platform."*

`AppealPath` is a **required child of every negative machine verdict, in every
role**. One tap, no form. Context captured automatically — job, step, evidence,
AI reason. A four-hour clock is visible to the worker. **The credit stays in
Pending, labelled held and under review, and is never removed from the wallet.**
On success it clears and the worker gets a message naming the person who reviewed
it.

False-positive rate is a first-class KPI on the Owner dashboard. That loop is
what keeps this honest.

**Forbidden:** a rejection whose only actions are Retake and Dismiss · an appeal
buried in support · a confidence score shown to a worker · the word "rejected" in
worker-facing copy · a fail with no reference image.

## Immutability

Once verified or sealed, an `EVID` record and any bundled package (unlock,
handover) **cannot be altered — only appended to**, via a dispute or appeal
record. Sealed packages carry a hash. Every `EVID` is queryable by its parent
chain: lead to sale to project to SOP step. That is Law 1's forensic
reconstruction. **[SOURCE — PRD §26.1]**

## Offline

Capture **always succeeds offline**, with the queue marker. Full metadata queues
locally. The server timestamp is assigned only on actual receipt and is never
backfilled from queued local time. See `offline-policy.md`. **[SOURCE — §27.2]**

## Framing — Law IV

Anti-fraud machinery is surfaced as protection of the worker's money, never as
detection of their dishonesty. Binding chips read `On site · Live · In-app ·
Yours alone` — not "GPS verified / timestamp valid / camera confirmed / hash
checked". Same four checks. Opposite feeling. Forbidden worker-facing words are
listed in `ui-context.md`.
