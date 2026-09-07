# AI Policy

**AI advises. Deterministic policy decides.** **[SOURCE — PRD §36.2]**

## What AI does here

| Component | Job |
|---|---|
| Lead scoring | rank and route leads |
| Sales bot | WhatsApp sequencing, voice qualification, quote drafting, negotiation within the configured ladder |
| Vision verification | the nine evidence checks (`sop-policy.md`) |
| Content classification | does the photo depict what it claims |
| BOM verification | AI count against BOM at unlock and at reconciliation |
| Supplier allocation | weighted ranking |
| Anomaly / fraud detection | cross-job pattern flags |
| Forecasting and diagnostics | SEI drag analysis, growth heatmap, strategic alerts |
| Support and Help | context-aware answers that return a tappable action |

**[SOURCE — PRD §36.1]**

## What AI may never override

**[SOURCE — PRD §36.2, explicit design philosophy stated throughout]**

- payment gates
- authorization, role or object level
- safety rules
- the margin floor
- evidence requirements
- unlock conditions
- the self-approval ban
- demo isolation
- audit
- lifecycle protections

An AI signal may be an **input** to a policy-engine assertion. It is never the
assertion, and it never writes state directly. Every mutation an AI decision
leads to goes through the same transition function, the same guards, and the same
audit path as a human-originated one.

## Automation boundary — where the bot hands off

Handoff to a human is required when: a deal is pushed below the discount ceiling
or the 20% margin floor · the customer explicitly asks for a person · sentiment
turns negative in any bot conversation · an out-of-script technical, safety or
legal question is asked · price is challenged more than twice.
**[SOURCE — PRD §9.6, §9.4]**

Below-20%-margin approval is **Owner only**, never bot, never desk.

## Model and ruleset versioning

**[RECOMMENDED IMPLEMENTATION — NOT SOURCE REQUIREMENT, PRD §36.3]**

**Every AI decision logs the model or ruleset version that produced it** — score,
verification pass/fail, fraud flag. A later dispute or false-positive-rate audit
must be traceable to the exact decision logic in effect at the time. This is what
satisfies the source's own forensic-reconstruction requirement (Law 1, layer 3)
for AI-originated decisions specifically.

The source specifies **behavioural** requirements — what must be caught, what
appeal handling must exist — and does **not** name model architectures or
vendors. Vendor selection is `«TBD»` per §48.2 and §48.5.

## The false-positive obligation

A wrong rejection costs an honest worker their pay, and that is *"the fastest
possible way to destroy trust in the platform."* Therefore:

- Every negative machine verdict carries `AppealPath` — one tap, four-hour
  human resolution, **credit paid while pending**.
- **False-positive rate is a first-class KPI on the Owner dashboard**, not an
  engineering metric.
- **No confidence score is ever shown to a worker.** Admin surfaces may show it.
- The worker-facing lexicon ban applies: no *verified*, *validated*, *detected*,
  *flagged*, *suspicious*.

**[SOURCE — PRD §26.3, Part 14 Risk #6; UX Arch Laws IV and V]**

## AI in the Admin surface

`AlertCard` has a fixed four-block order: what happened · **what the AI already
did** · the evidence · the decision. The AI's prior action is shown so the human
is deciding, not re-investigating — that is what makes a 90-second median
possible. **[SOURCE — UX Arch §3.17, PRD §31.2]**

## Prohibitions

- Do not let an AI output satisfy a gate.
- Do not let an AI suggestion write configuration.
- Do not use AI to generate SOP content, safety text, legal text, or any
  translation of safety-critical content.
- Do not add an AI path that bypasses the retry ladder or the appeal.
- Do not log an AI decision without its version.
