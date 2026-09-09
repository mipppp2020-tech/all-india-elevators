# 02 — Status Grammar and Keyring

## Goal
Build the four primitives every workflow in this product is assembled from, so
that no screen can ever show a state without naming its lock, its key, its owner
and its consequence.

## Source
UX Arch Laws I, II, VII; §§3.1, 3.2, 3.3, 3.4, 3.19 · DS §5, §6, §7.3, §11
stages 3-5. These primitives render business truth they do not define: the
lifecycle states of PRD §29, the five gates of §4.2, and the blocked and
escalated states of §30. Provenance: **[SOURCE]**.

## Scope
`StatusIndicator` (the five-slot atom) · `CustodyLine` · `KeyringGate` ·
`NextAction`. Plus button, input, chip and card across all thirteen states.

## Out of scope
Any role screen. Any data. Any map. `TripleKeyPanel` (spec 22) and
`VerificationResult` (spec 10) consume these but are not built here.

## Actors and authorization
None yet — these are presentational primitives driven by props. The
`visibility` mask that governs what may be passed to them arrives in spec 04.

## Dependencies
01.

## Design decisions
Five slots: `STATE · REASON · CUSTODY · CLOCK · CONSEQUENCE`. **Stacked** is the
default for all field and customer surfaces; **inline** only in Command and
Executive. `CustodyLine` is four lines, no button, no colour; amber at 75% of the
SLA window, red only at breach, still four lines. `KeyringGate` contract:
`lock_name · key: money|proof · requirement · progress · unlocks · deadline ·
on_expiry · who_can_open`. `NextAction` states: `available · blocked` (renders
`KeyringGate`) · `waiting` (renders `CustodyLine`, no button) · `none`.

**Blocked on Q1 in `decision-log.md`** — whether "Pending" may appear as a money
state.

## States and transitions
None owned here. These components render state; they never mutate it.

## Business rules and invariants
- **Law I:** no disabled button with no explanation; **the word "Pending" is not
  an acceptable status**; no greyed control whose requirement is not stated
  adjacent to it; no locked state that does not name who can unlock it.
- **Law II:** no status without custody, requirement, clock and consequence.
- **DS §5:** `disabled` is **forbidden as a bare state** — a control the user
  cannot use renders as a `KeyringGate`.
- **DS §6:** `waiting` and `blocked` are separate and must never be collapsed.
- **Law VII:** one dominant action, with two named exceptions (QC PASS/FAIL
  symmetry, SOS).

## Requirements by surface
- **UI:** all thirteen states for every primitive, in all five themes
- **Mobile:** target sizes from spec 01; stacked rendering at 360px, 200% scale
- **Offline / syncing / stale:** neutral, never red; queue depth, not failure
- **Permission-denied / blocked:** renders `KeyringGate` naming who can open it
- **Localization:** every slot is a keyed string in three languages; no layout
  depends on string length
- **Error handling:** the forbidden lexicon is enforced by a lint rule over
  string files, not by review

## Implementation
`components/workflow/status-indicator.tsx`, `custody-line.tsx`,
`keyring-gate.tsx`, `next-action.tsx`; `components/ui/` button, input, chip,
card. A `forbidden-lexicon` lint rule over `locales/**`.

## Time budget
Nothing in these primitives may block first paint on a ₹8,000 Android at 360px.

## Verification checklist
- [ ] `KeyringGate` renders correctly for all six variants: payment, evidence,
      kit pouch, sequence lock, margin floor, triple-key
- [ ] `NextAction.none` renders a complete, reassuring answer, not an empty state
- [ ] Every primitive defines all thirteen states, or states explicitly that a
      state does not apply
- [ ] **NEGATIVE:** a bare `disabled` prop on any control fails the type check —
      the prop does not exist
- [ ] **NEGATIVE:** a string containing a forbidden-lexicon term fails lint in
      all three languages
- [ ] **NEGATIVE:** a status rendered without custody, clock and consequence
      fails the type check — they are required fields, not optional
- [ ] Falsification test 1 and 2 pass: cover the header, read every status aloud
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law I → keyring grammar → `KeyringGate` → `components/workflow/` → variant and
negative tests. Law II → custody grammar → `CustodyLine` → required-field test.
PRD §29 lifecycle states → the twelve workflow states → `StatusIndicator`
rendering → state-coverage test. PRD §4.2 gates → the five money locks →
`KeyringGate` payment variant → gate-completeness test.
