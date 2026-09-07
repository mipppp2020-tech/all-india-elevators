# 05 — Trilingual Infrastructure

## Goal
English, Marathi and Hindi across every string, every generated document and
every voice script, switchable instantly without losing in-progress work, with a
missing safety string treated as a release blocker.

## Source
PRD §34, §4.1 Law 6, §44 · UX Arch §3.23, Part 0.5 · DS §1, §8. Provenance:
**[SOURCE]**.

## Scope
The string layer; **document-template localization**; **TTS/voice-script
localization**; `LanguageSwitch`; Indian number and date formatting; the
translation-completeness CI check with a hard-fail class for safety-critical
keys; role default languages.

## Out of scope
Actual translation content beyond the keys this slice needs. Any specific
document's content (owned by the spec that generates it).

## Actors and authorization
Every role. Language is a user preference; defaults are Marathi for Rider and
Technician, English for Customer, Admin and Owner, **all overridable**.

## Dependencies
01, 02.

## Design decisions
`i18n-policy.md` is authoritative. **No layout may depend on string length** —
Devanagari runs 15-30% longer, which is why the type system has a width axis.
Numbers reformat to Indian grouping in **all three** languages, not only in
Marathi and Hindi. Globe icon in the top bar of every screen.

## States and transitions
None.

## Business rules and invariants
- **Law 6:** the switch is **instant, total and non-destructive** — it does not
  restart the app and does not lose in-progress form state.
- **PRD §34.4:** *"Safety instructions are never English-only."* A missing
  safety-critical translation is a **release blocker**, never a silent English
  fallback.
- **PRD §34.5:** every generated legal document renders in the recipient's chosen
  language — a legal-clarity requirement, not a cosmetic one.
- **DS §7.2:** the forbidden lexicon is a **semantic** ban and applies in all
  three languages, not as an English word list.

## Requirements by surface
- **UI:** `LanguageSwitch` on every screen; hierarchy survives with no caps, no
  italics, no tracking
- **Mobile:** voice option on every field-role push, because a rider with a
  helmet on cannot read
- **Offline:** all three locales are cached; switching works with no network
- **API / Data:** user language preference persisted; documents generated in the
  recipient's language
- **Audit:** translation completeness is a DoD item (§44)
- **Localization:** this is the localization slice
- **Error handling:** a key missing any of the three values fails the CI check; a
  **safety-tagged** key missing any value fails the **build**

## Implementation
`locales/{en,mr,hi}/*.json`; `lib/i18n/` (provider, formatter, safety-key
registry); `components/workflow/language-switch.tsx`;
`scripts/check-translations.ts` wired into CI; document templates and voice
scripts keyed through the same registry.

## Time budget
Switching is instant — no visible loading state, no remount of the form tree.

## Verification checklist
- [ ] Switching mid-form preserves **every** entered value, in every form
- [ ] Indian grouping renders in all three languages, everywhere money appears
- [ ] A generated PDF renders correctly in Marathi and Hindi, including
      conjuncts and the Marathi eyelash-ra
- [ ] Devanagari line-height is +2px above Latin at every scale step
- [ ] **NEGATIVE:** a key with a missing translation fails the CI check
- [ ] **NEGATIVE:** a **safety-tagged** key with a missing translation fails the
      build, and does not fall back to English
- [ ] **NEGATIVE:** no ALL-CAPS, italic or letter-spaced hierarchy device exists
      outside gate names and P0-P4 codes
- [ ] Falsification test 3 passes: translate to Marathi, hierarchy survives
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
Law 6 / REQ-L6 → three-language parity incl. legal docs and safety →
`lib/i18n/` + document templates → translation-completeness CI check and the
safety-key build failure.
