# AIEC Business Rules — 12 Laws, 5 Gates, 5 Non-Negotiables

Full force. Source: PRD §4. **A violation is a bug, not a design choice — stated verbatim in the source.** All **[SOURCE]** unless marked otherwise.

## The 12 Laws

**Law 1 — Every entity has a location-aware unique ID `STATE-CITY-ZONE-ENTITY-SERIAL-CHECK`; nothing exists without one.**
Enforcement: `services/id-generator`; Damm check digit; immutable once issued; every child record stamped with its parent ID **at creation**, not attached later. Frontend: global search accepts any ID fragment or QR scan and opens the Entity Card. Failure: a malformed or duplicate generation attempt is rejected server-side, **never silently corrected**. Audit: every issuance is an immutable audit event. Test: Damm known-vectors; 10,000 concurrent same-zone IDs produce no duplicate serial.

**Law 2 — The map is the app; every role's home screen is a live GIS map, never a list-first view.**
Enforcement: performant geo-queries (bounding box, radius, lasso) per role. Frontend: home = map + role pin layer + the universal legend; `List` is a secondary toggle only. Failure: map-data failure degrades to cached last-known state with an explicit **stale** banner — never a silent empty list as home. Audit: map-view analytics feed the Law 8 signal. Test: home route renders a map for all nine roles; offline home shows the stale banner, not an empty list.

**Law 3 — The AI is the supervisor, not an assistant.**
Enforcement: scheduler pushes tasks with countdowns; the escalation ladder is a state machine — nudge 15min, warning 30min, penalty 60min, reassign 90min, flag at 3x in 30 days. Frontend: Task Card surfaces the next task with a visible countdown. Failure: the ladder fires automatically on missed SLA; **no manual snooze that resets the clock**. Audit: every escalation transition logged with trigger, timestamp and resulting action. Test: ladder timings fire with no human input; a snooze endpoint does not exist.

**Law 4 — Micro-money credits instantly on verified task completion, subject to a hard Gamification Budget Cap.**
Enforcement: wallet ledger; credits land in `Pending` and move to `Cleared` on QC/AI verification; the cap is computed at deal-won time as a percentage of that job's gross margin; the system **refuses** to issue credits beyond the cap and substitutes non-cash rewards. Frontend: coin-drop and running counter on every credit; Pending vs Cleared balance and payout countdown always visible. Failure: at the cap, discretionary rewards convert to badges/rank/priority access and this is **surfaced to the worker**, never silently blocked. Audit: full ledger per worker, every line traceable to the evidence that earned it; cap-vs-actual on the Owner dashboard. Test: cap enforcement, plus the ledger-classification test — conversion commissions and completion bonuses are **direct cost of sale**, not discretionary gamification spend.

**Law 5 — Every task is shown as a 4-line Task Card before acceptance; declining is free and unpenalised.**
Enforcement: one shared Task Card component consumed by rider, technician, QC and helper flows. Frontend: identical four-field layout across roles; ACCEPT and SKIP always both available, with no penalty flag on SKIP. Audit: decline events are logged for supply-planning analytics and **never used to penalise the worker**. Test: a decline produces no wallet, rating or ranking effect.

**Law 6 — Three languages everywhere.**
UI, SOP text, safety warnings, AI voice, WhatsApp templates, notifications, Help content, training subtitles and audio, all generated legal PDFs, and Indian number formatting. Enforcement: the i18n layer covers strings **and** document templates **and** TTS/voice-bot scripts. Frontend: globe icon in the top bar of every screen; switching is instant and does not restart the app or lose in-progress form state. Failure: **a missing safety-critical string is a release blocker, never a silent English fallback.** Audit: translation completeness is a Definition-of-Done item (§44). Test: CI translation-completeness check; mid-form language switch preserves state.

**Law 7 — Each role gets a distinct, purpose-built theme sized and contrasted for its physical working conditions, plus high-contrast and night variants.**
Enforcement: a design-token system per role/theme. Frontend: enforced at the design-system level, not by per-screen improvisation. Test: every theme renders all thirteen component states.

**Law 8 — A floating, draggable `?` Help button on every screen, four tabs, every open logged by `screen_id`; 15+ opens on one screen in a week raises a Confusing Screen alert.**
Enforcement: help-open event stream aggregated by `screen_id`; threshold alert into the Admin Alert Queue. Frontend: never covers a primary action; always reachable. Audit: screen-id Help analytics is a first-class dataset, not a support metric. Test: the threshold fires a P4 alert.

**Law 9 — Adaptive across five breakpoints, portrait and landscape, 200% font scaling, one-handed use, cracked-screen dead zones, works offline.**
Enforcement: responsive layout system tested at every breakpoint. Frontend: **no critical control within 8px of any edge** — the design system sets 16px, and 24px at the bottom; use the stricter value. Failure: degraded network or device degrades image quality and GPS ping interval, **never the core capture/verification flow**. Audit: the device/breakpoint matrix is a DoD item (§42, §44). Test: the full §42 matrix.

**Law 10 — Two login doors only, real and demo, and they are never mixed.**
Enforcement: separate schema/tenant; payment SDK swapped for a mock provider with **no live gateway keys reachable**; outbound messaging network-disabled for the demo tenant; 24-hour auto-reset; one-way conversion. Frontend: persistent orange DEMO MODE ribbon that cannot be dismissed; role grid; a seeded sandbox that is visually alive on second one. Failure: any attempt to reach a live payment or messaging endpoint from a demo-flagged session **hard-fails**, never silently succeeds. Audit: boundary-crossing attempts are themselves P0 security events. Test: cross-tenant leak test; network egress test.

**Law 11 — Real map, real GPS, real camera from day one; no mock data in production paths, ever.**
Enforcement: `isFromMockProvider` (or equivalent) checked on every GPS ping; the evidence-capture UI has **no gallery-import code path at all**; EXIF and device time ignored, server receipt time canonical; perceptual hashing of every uploaded photo against prior uploads. Frontend: a permission reason-screen before every OS dialog — Location, Camera, Storage, Notifications, Microphone — each stating the consequence if denied. Failure: mock-location detection triggers **immediate account suspension**, not a warning. Audit: every anti-spoofing rejection logs the specific check that failed. Test: a static code-path audit proving no gallery import exists anywhere in the component.

**Law 12 — Enterprise-grade, asset-light, aggregator, automated, zero-risk doctrine — with an explicit honest limit.**
This reduces financial, material and disputational risk to near zero but **cannot eliminate statutory lift-safety liability in Maharashtra; a platform cannot contract out of a statutory safety duty.** Enforcement: doctrine-level, carried by §§30/31/35 and the Risk Register. Frontend: marketing and legal copy must **never** claim zero liability without the statutory-safety caveat. Audit: the Risk Register is reviewed before go-live. Test: copy audit — no string asserts unqualified zero liability.

## The Five Payment Gates

*The manual calls these "memorise these five."*

**Gate 1 — No token, no agreement, no project.**
Enforced in the agreement/eSign service; `CUST`, `LIFT` and `AGMT` creation is transactionally dependent on token-payment success. Blocks: no `CUST`, `LIFT` or `AGMT` record is created and no Shaft Readiness SOP is dispatched. Override: **none — no override exists in source.**

**Gate 2 — No QC clearance, no drawings, no material.**
Enforced in both the drawing-release service and the material-allocation service; both require a `QCIN` record with status Cleared. Blocks: drawings stay locked; supplier allocation does not fire. Override: none documented — treat as a hard gate. `«TBD / PRODUCT DECISION REQUIRED: is there ANY override path for QC clearance, e.g. Owner-forced release?»`

**Gate 3 — No 90% payment, container never unlocks.**
Enforced in the container unlock service: payment-confirmed state is required before Key 3 can even be attempted. Blocks: container stays sealed; after 48 hours the truck is recalled and material returns to the supplier. Override: **none — explicitly "no override exists at any level."**

**Gate 4 — No verified SOP evidence, no worker credit.**
Enforced in the wallet-credit service, which fires only on `SOPX` step status = Verified after the multi-signal AI check. Blocks: no `WLET` credit is created for that step, and the step stays locked for the next technician action. Override: an Admin review queue exists for a second AI-check failure (human judgement), but **a step can never be marked verified by declaration alone.**

**Gate 5 — No final 10%, no NOC.**
Enforced in the NOC-generation service, which requires final-payment-confirmed state. Blocks: NOC, warranty and operating-manual documents remain unissued; the technician's held payout does not release. Override: escalates to a payment plan, then legal, per the signed agreement — value already delivered stays protected by the agreement, **not by a workaround**.

## The Five Non-Negotiables

**NN1 — Camera-only evidence; gallery upload does not exist on any evidence screen.**
This is a UI-code-path requirement, not a validation-only requirement: the "choose from gallery" affordance **must not be built at all** for evidence capture. Not disabled. Not hidden. Not built.

**NN2 — The margin floor is code, not policy. 20% cannot be typed by any bot or any human below Owner.**
A server-side numeric floor on the pricing/negotiation service, never a UI-level warning. Owner-level override requires a written, permanently logged reason.

**NN3 — The person who does the work never approves the work.**
QC Inspectors are a structurally separate role — Level-5 promoted technicians who no longer install. RBAC must make it impossible for a technician to self-certify their own installation or audit their own prior work, not merely disallowed by convention.

**NN4 — Safety steps are never time-bonused.**
The SOP/rewards engine tags safety-critical steps and excludes them from every on-time and early-completion bonus calculation.

**NN5 — Offline must work; concrete shafts have no signal.**
Offline-first is an architectural requirement (§27), not a nice-to-have degraded mode.

## Cross-cutting

**[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT, PRD §4]** All of the above are implemented once, in a shared versioned policy library consumed by every service — see `policy-engine.md`. A change to the geofence tolerance or an escalation-ladder timing must be a single audited configuration change, not a multi-service code change.
