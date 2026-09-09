# 34 — Owner Dashboard and the SEI

## Goal
Four questions answered in ten seconds — am I making money, where should I grow,
is the system running itself, what is about to break — and nothing that can be
acted on today.

## Source
PRD §32, §5.1 Owner, §39 · UX Arch §2.9 · DS §2.2 Executive · backlog
**AIEC-017**. Provenance: **[SOURCE]**.

## Scope
Panel 1 Cash Live · Panel 2 Growth Heatmap · Panel 3 **System Efficiency Index**
· Panel 4 Strategic Alerts. Plus the SEI computation itself and the false-
positive-rate KPI.

## Out of scope
Admin console (spec 33). Analytics plumbing (spec 35) — this slice consumes it.
Any operational control.

## Actors and authorization
Owner. **Full visibility — able to drill from a national number to a single bolt
on a single site.** Sole authority to override the 20% margin floor.

**By design the Owner UI does not expose day-to-day operational controls.** This
is a UX and scope constraint, not a technical permission constraint — the backend
RBAC for Owner is a superset. Do not conflate the two.

## Dependencies
01-33.

## Design decisions
Theme `Executive` — almost no colour, two semantic values for direction of
travel, very large type, charts over tables. **No motion at all: the Owner's
numbers never count up.** A counting animation on a cash figure makes it read as
a game rather than a fact.

**The SEI is rendered larger than revenue. Typography as strategy** — and it is
one of the six commitments the UX architecture flags as expensive to reverse.

**The one thing that breaks this role: anything operational.** *"If it can be
acted on today, it does not belong here."*

## States and transitions
Read-only, except the margin-floor override.

## Business rules and invariants
- **SEI is the primary metric.** *"Revenue can be bought with spending.
  Efficiency cannot... If SEI falls while revenue rises, the company is quietly
  turning into a labour-heavy operation. Watch this number before watching
  revenue."*
- **SEI components:** automated state transitions % · human interventions/day ·
  admin hours/day · AI evidence accuracy % · SLA adherence % · rework rate % ·
  plus a computed **biggest-drag diagnostic with a suggested action**.
- **Target: at least 95% automated state transitions.**
- **SEI computes from the audit events every prior phase already logs** — it is
  not a separate instrumentation effort, and it must not be estimated.
- **False-positive AI rejection rate is a first-class KPI on this dashboard**,
  per the risk register. It is the loop that keeps the appeal path honest.
- **Gamification spend as a percentage of margin, against the cap,** appears
  here — Law 4's audit requirement.
- Panel 4 is **weekly, not daily** — *"things that change decisions, not days."*
- Lakh and crore formatting in Owner summaries, in all three languages.

## Requirements by surface
- **UI:** four panels; the growth heatmap drills state to city to ward
- **Mobile:** **readable on a phone in 10 seconds and on a desktop in 10
  minutes**
- **Offline:** not required
- **API:** `GET /sei`, `GET /owner/panels` — computed server-side
- **Data:** SEI derived from `AuditEvent` counts of automated versus
  human-touched transitions
- **Audit:** every margin override with its written reason
- **Idempotency:** not applicable to reads
- **Localization:** Indian grouping, lakh and crore, in three languages
- **Error handling:** a metric that cannot be computed says so; **it is never
  estimated or interpolated**

## Time budget
**Owner screen to comprehension: 10 seconds.**

## Verification checklist
- [ ] SEI computes correctly from real audit-event counts, verified against a
      hand-calculated fixture
- [ ] All six SEI components plus the biggest-drag diagnostic render
- [ ] False-positive rate and gamification-versus-cap both appear
- [ ] Comprehension in 10 seconds, tested with someone who has not seen it
- [ ] Panel 4 refreshes weekly, not daily
- [ ] **NEGATIVE: no animation counts up any number on this dashboard**
- [ ] **NEGATIVE:** no operational control is present on any Owner surface
- [ ] **NEGATIVE:** an uncomputable metric is shown as uncomputable, never
      estimated
- [ ] **NEGATIVE:** the SEI is not derived from a separate counter that could
      drift from the audit log
- [ ] DoD §44: observability complete, audit complete, localization complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
REQ-SEI → at least 95% automated transitions → SEI computed from audit events →
`services/analytics/sei.ts` → SEI-computation correctness test.
