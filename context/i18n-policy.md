# i18n Policy

**Law 6. Three languages: English · मराठी Marathi · हिंदी Hindi.**
**[SOURCE — PRD §34]**

## What must be localized — the exhaustive list

All UI labels, buttons and menus · all SOP step text and **safety warnings** ·
all AI voice prompts and the outbound sales voice bot · all WhatsApp message
templates, pre-approved per language · all push notifications · the Help button's
explanations · training video subtitles **and audio tracks** · generated PDFs:
quotations, agreements, NOC, AMC certificates · number and date formatting.
**[SOURCE — PRD §34.1]**

The i18n layer therefore covers **strings, document templates, and TTS scripts**.
A string-only i18n library is not sufficient for this product.

## The safety rule — a release blocker

> *"Safety instructions are never English-only."*

**A missing translation for any safety-critical string or checklist item is a
release blocker, not a fallback-to-English silent default.** Ship all three
variants or do not ship that content. **[SOURCE — PRD §34.4, Law 6]**

Translation completeness is a Definition-of-Done item (§44) and a **CI check**,
not a manual review step.

## Legal documents

Every generated legal or compliance document — agreement, NOC, AMC certificate,
quotation — must render in the customer's or worker's chosen language. The source
treats this as a **legal-clarity requirement, not a cosmetic one**.
**[SOURCE — PRD §34.5]**

## Switching behaviour

Globe icon in the top bar of **every** screen, and in Settings. Switching is
**instant, total, and non-destructive** — it does not restart the app and **does
not lose in-progress form state**. **[SOURCE — PRD §34.2, UX Arch §3.23]**

Mandatory test: switch language mid-form; every entered value survives.

## Defaults

Rider and Technician default to **Marathi**. Customer, Admin and Owner default to
English. All overridable. **[SOURCE — PRD §34.3]**

Marathi being the default for the two roles that touch the app most is why the
typographic constraints below are structural rather than cosmetic.

## Devanagari constraints — these decide the type system

**[SOURCE — UX Arch Part 0.5, DS §0, §1]**

- **No uppercase.** Devanagari is unicameral. ALL-CAPS labels do not exist.
- **No true italic.**
- **Letter-spacing breaks conjunct forms.** Tracked eyebrows are unavailable.
- **No small-caps.**

Therefore **hierarchy is built from weight, size, colour and space only.** Caps
are permitted in exactly two places and are treated as glyphs rather than words:
gate names and priority codes P0–P4.

- **Devanagari runs 15–30% longer than English.** *Capture Lead* becomes
  *लीड कॅप्चर करा*. **No layout may depend on string length.** This is why the
  system family has a **width axis** — the type narrows to hold the label rather
  than the layout breaking to accommodate it.
- **Devanagari line-height is +2px above the Latin value at every step.**

## Numbers

**Indian grouping in all three languages** — ₹1,50,000, never ₹150,000. Lakh and
crore in Owner and Admin summaries. Money and IDs use tabular lining figures.
**[SOURCE — PRD §34.1, DS §1.4, UX Arch §3.23]**

## Voice and audio

Every push in a field role carries a **voice option in the user's language** —
a rider with a helmet on cannot read. Audio is never the sole channel: every
sound has a haptic and a visual twin. **[SOURCE — UX Arch §3.21, DS §8]**

## Screen reader

Labels in all three languages. `aria-live` on money, verification results and
queue depth. **[SOURCE — DS §8]**

## Implementation rules

1. No user-facing string is written inline. Every string is a key.
2. A key without all three values fails the CI completeness check.
3. Safety-critical keys are tagged as such; a missing one fails the build, not
   just the check.
4. Document templates and voice scripts are keyed the same way as UI strings and
   are covered by the same check.
5. Pluralisation and number formatting go through the locale formatter, never
   through string concatenation.
6. The forbidden lexicon in `ui-context.md` applies to **all three languages** —
   it is a semantic ban, not an English word list.
