# 3 — UI Context

Derived from `01_AIEC_UX_Architecture.md` and `02_AIEC_Design_System.md`. Nothing here is invented. Values live in tokens; this file names them.

## The reserved spectrum — the rule that constrains every theme

> **Pins own the lifecycle hues. Controls own the role accent. Neither borrows.** On any map surface, primary controls render as maximum-contrast ink or inverse-ink, zero hue — so every coloured pixel on a map means *state*, never *affordance*. **[SOURCE — UX Arch Part 0.2, DS §2]**

## Lifecycle ramp — theme-independent, global (Law 2)

Eight states. **Each carries a mandatory shape**, so state survives colour-blindness, glare and a 200-nit screen. `--aiec-lifecycle-*` resolves against surface polarity, not against role. **[SOURCE — DS §2.1]**

| State | Shape | Token |
|---|---|---|
| New lead | hollow circle | `--aiec-lifecycle-new-{light\|dark}` |
| In sales | half-filled circle | `--aiec-lifecycle-sales-*` |
| Won, awaiting shaft | circle, centre dot | `--aiec-lifecycle-won-*` |
| Container in transit | chevron | `--aiec-lifecycle-transit-*` |
| Installing | segmented ring, % filled | `--aiec-lifecycle-installing-*` |
| Complete | check | `--aiec-lifecycle-complete-*` |
| **Blocked** | **square with bang** — the only one | `--aiec-lifecycle-blocked-*` |
| Lost / cancelled | slashed square | `--aiec-lifecycle-lost-*` |

Only red pins animate. **[SOURCE — UX Arch §3.14]**

## Five themes, four named variants

`Sunlight` (Rider, Candidate-aspirational) · `Slate` (Technician, QC-judicial) · `Premium` (Customer) · `Command` (Admin dark, Sales-light, Supplier-warehouse) · `Executive` (Owner). Each ships a high-contrast variant and a night variant. **[SOURCE — PRD §7 Law 7; variants named in UX Arch Part 2]**

`Slate` is architected **offline-first**; `Sunlight` and `Premium` are online-first with graceful degradation. A genuine architectural fork, not a preference. **[SOURCE — UX Arch Part 0.6]**

`Command` has **no accent fill at all** — primary actions are ink-inverse; only `focus` carries hue. `Slate` reserves one value for SOS (`--aiec-slate-safety`); no other element may use it. **[SOURCE — DS §2.2]**

## Token naming

```
--aiec-{theme}-{category}-{role}-{state}

--aiec-slate-surface-2          --aiec-lifecycle-blocked-dark
--aiec-sunlight-accent-pressed  --aiec-space-16
--aiec-motion-progress-duration --aiec-target-field-primary
```

**No hard-coded hex, px, dp, ms or rupee literal anywhere in the codebase.** **[DS §10, enforced by `code-standards.md`]**

## Type — Devanagari-aware constraints

Family: **Anek** (Latin + Devanagari, variable **weight and width** axes). The width axis is the structural answer to Devanagari running 15–30% longer — buttons narrow the type rather than reflowing the layout. Customer display: **Tiro Devanagari Marathi/Hindi**. Fallback `Anek Latin, Anek Devanagari, Noto Sans Devanagari, system-ui`. **[SOURCE — DS §1.1]**

Scale is modular 1.25 in **rem** so 200% scaling works natively. Field themes shift the whole scale up: `body 20/30`, `body-l 22/32`, `caption 17/24`. **`micro` is banned in field themes.** Devanagari line-height is **+2px above the Latin value at every step**. **[SOURCE — DS §1.2]**

Four weights: 400 · 500 · 600 · 800. **Hierarchy is weight, then size, then colour, then space. No caps. No italics. No tracking.** Two exceptions, both treated as glyphs: gate names (`CONTAINER LOCKED`) and priority codes `P0`–`P4`. The Devanagari constraints that force this — unicameral script, no true italic, tracking breaking conjuncts, 15–30% length expansion — are stated in `i18n-policy.md`; do not restate them, and do not design against them. **[SOURCE — DS §1.3, UX Arch Part 0.5]**

Money and IDs use **tabular lining figures**, Indian grouping (1,50,000) **in all three languages**, and locked line-height so a credit animation never shifts its row. **[SOURCE — DS §1.4]**

## Space, targets, breakpoints

Base unit **4px**; scale `4·8·12·16·24·32·48·64`. Safe band: PRD Law 9 requires no critical control within **8px** of any edge; the design system sets **16px**, and **24px at the bottom**. Use the stricter value. **[SOURCE — PRD §7 / DS §3.2; conflict logged in `current-issues.md`]**

Targets: 48dp floor · **Sunlight primary 72dp** · **any Slate control in the evidence path 64dp** · **Slate shutter 72dp** · SOS 64dp permanent · Command desktop 32dp with keyboard equivalent. 12dp minimum between adjacent field targets — gloved fingers land wide. **[SOURCE — DS §3.3]**

Thumb zones, field themes: top third = status, never a control · middle = content/camera · bottom = every control that matters. Nothing destructive in the bottom third. **[SOURCE — DS §3.4]**

Five breakpoints: `<360` · `360–480` · `481–834` · `835–1440` · `>1440`. Portrait **and** landscape everywhere — landscape matters specifically for a phone propped on a shaft ledge. These are transformations, not reflows: map|list|detail → map → `ContextSheet` → full-screen workflow; data table → `EntityCard` stack sorted by urgency. **[SOURCE — DS §9, PRD §7]**

Radius `4` inputs · `8` cards · `16` sheets · `full` pills and shutter. Elevation `flat`/`raised`/`float`; Slate and Command use a 1px lighter border instead of shadow. **[SOURCE — DS §3.5]**

## Motion — seven categories, each with a reduced-motion twin

`micro 90ms` · `transition 240ms` · `progress 420ms` · `reward 700ms` · `alert 160ms in, 2 pulses, then still` · `spatial 600ms` · `confirmation 900–1400ms`. **[SOURCE — DS §4]**

Rules: confirmation motion fires **once per event, ever** (triple-key unlock, NOC seal, container seal) · reward motion **never blocks** the next action · alert motion **stops** after two pulses · **no entrance animations on load**, and the Owner's numbers never count up · one signature moment per theme. Reduced motion is a **parallel** experience, not a degraded one — every category has a defined static equivalent and the haptic still fires. **[SOURCE — DS §4.1, §4.2]**

Haptics carry information: light tick = shutter · double tick = evidence passed, credit landed · long buzz 400ms = evidence needs action · rising triple = step unlocked · escalating pulse 3s = SOS acknowledged. **[SOURCE — DS §4.3]**

## Thirteen component states — all defined, or the component is not complete

`default · hover · pressed · focus · loading · success · warning · error · disabled · offline · syncing · blocked · empty`. **[SOURCE — DS §5]**

Two that change the most code:

- **`disabled` is forbidden as a bare state.** A control the user cannot use renders as a `KeyringGate` naming the requirement and who can satisfy it. Forty-plus locks exist in this product; a greyed-out button is a lock with no key printed on it.
- **`loading` never blocks an already-captured photo.**

`waiting` and `blocked` are **separate workflow states and must never be collapsed**. Waiting = the system is correctly holding for a named party; it is healthy. Blocked = something is wrong. Merging them makes a customer's normal 14-day shaft window look like a failure. **[SOURCE — DS §6]**

## The component inventory (25)

`NextAction` · `CustodyLine` · `KeyringGate` · `TripleKeyPanel` · `EvidenceCapture` · `VerificationResult` · `AppealPath` · `MoneyFeedback` · `MoneyMeter` · `EntityCard` · `EntityTimeline` · `WorkflowStep` · `WorkflowProgress` · `MapEntity` · `MapFilter` · `ContextSheet` · `OfflineQueue` · `AlertCard` · `DecisionCard` · `SLAIndicator` · `StatusIndicator` · `ScreenHelp` · `NotificationCenter` · `GlobalSearch` · `LanguageSwitch` · `SafetyOverride` · `DemoRibbon` · `RoleSwitcher`.

Role matrix: UX Arch "Component → role matrix". Build order: DS §11 — tokens, theme provider, `StatusIndicator`, `CustodyLine`, `KeyringGate`, the 13 states, `ContextSheet`, motion primitives, haptic map, trilingual string infrastructure. **Nothing above stage 3 in that list may be skipped to reach a screen faster.**

## Status grammar — five slots, every status in the app

`STATE · REASON · CUSTODY · CLOCK · CONSEQUENCE`. **Stacked** rendering is the default for all field and customer surfaces; **inline** is permitted only in Command and Executive, because dot-joined strings collapse at 200% scale, run long in Devanagari, and read as one unbroken run to a screen reader. Density is a desktop privilege. **[SOURCE — UX Arch §3.1]**

## Voice and forbidden lexicon

**Never anywhere in the product:** Pending · Processing · In progress · Awaiting approval · Something went wrong · Error occurred · Invalid · Failed · No data · N/A · Oops · Please try again later · Contact support. **[SOURCE — DS §7.2]**

> *Conflict:* PRD §13.3 makes `Pending`/`Cleared` the canonical wallet states, and UX Law VI **requires** a rupee figure to state its money state. The same word is banned and required. See `current-issues.md` — do not resolve this silently.

**Never in worker-facing strings:** verified · validated · detected · flagged · suspicious · confirmed your identity · location check passed. Verification protects the worker's money; it never accuses them. Binding chips read `On site · Live · In-app · Yours alone` — the same four checks, the opposite feeling. **[SOURCE — UX Arch Law IV, DS §7.2]**

**Never in customer-facing strings:** any worker's earnings, penalties, rating or level. **[SOURCE — Law IX]**

Verb consistency: an action keeps its name from control to confirmation. *Capture Lead* produces *Lead captured*. **[SOURCE — DS §7.4]**

## The eleven time budgets — pass conditions, not aspirations

Install → in-app 90s · rider capture **11s target / 15s failure** · camera cold start ≤800ms · lead → first WhatsApp 60s · lead → quotation 9min · admin alert → decision **90s median** · owner screen → comprehension 10s · candidate → first job accepted 48h · rejection → human appeal resolved 4h · P0 unacknowledged → Owner's phone 15min · triple-key: all three keys in the **same 5-minute window**. Measured on a ₹8,000-class Android at 360px on a throttled connection — not a developer's phone. **[SOURCE — UX Arch Part 0.9, Law X]**

## The falsification test — six checks before any screen is approved

1. Cover the header — is the current lock and its key still obvious?
2. Read every status aloud — does each name a party and a clock?
3. Translate to Marathi — does hierarchy survive with no caps, no italics, 25% more text?
4. Kill the network — does anything turn red that should not?
5. Scale text to 200% at 360px — does the primary action stay reachable and whole?
6. Hand it to someone in work gloves in a dark room — can they complete the primary job?

One failure is a redesign, not a backlog ticket. **[SOURCE — UX Arch Part 1]**
