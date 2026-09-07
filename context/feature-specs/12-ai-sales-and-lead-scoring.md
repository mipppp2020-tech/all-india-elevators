# 12 — AI Sales and Lead Scoring

## Goal
A scored lead becomes a qualified, contacted prospect without a human touching
it — and reaches a human the moment the source says it must.

## Source
PRD §9.1, §9.2, §9.6, §33, §36.1, §36.2 · UX Arch §2.2 · backlog **AIEC-006**.
Provenance: **[SOURCE]**.

## Scope
Lead scoring; WhatsApp sequencing with site photos; the voice-bot qualification
call collecting six data points, scripted and logged; the follow-up sequence;
the handoff triggers; the Sales Desk `Bot Console` and `Manual Desk`; Pipeline
Map home.

## Out of scope
Pricing and the margin floor (spec 13). Quote documents and negotiation (spec
14). Agreement and token (spec 15).

## Actors and authorization
Sales AI (bot) and the human **Sales Desk operator**. Sales sees all leads.
**No wallet.** Neither may bypass the token gate to create an `AGMT`, `CUST` or
`LIFT`.

## Dependencies
01-11.

## Design decisions
Theme `Command, light`. Home is the **pipeline map**. The margin bar is the
primary object. **The one thing that breaks this role: the objection not being on
the first screen.**

## States and transitions
`LEAD`: Scored → Contacted → Qualified. `CHAT` created on first message.
Non-responder: three follow-ups, then marked lost with a reason, re-engagement
later. **[PRD §29.1, §30 #3]**

## Business rules and invariants
- **Handoff to a human is mandatory when:** the customer explicitly asks for a
  person · sentiment turns negative in any bot conversation · an out-of-script
  technical, safety or legal question is asked · price is challenged more than
  twice · the deal is pushed below the discount ceiling or the 20% floor.
  **[SOURCE — PRD §9.4, §9.6]**
- **AI never overrides** a gate, authorization, a safety rule, the margin floor,
  evidence requirements, unlock conditions, the self-approval ban, demo
  isolation, audit, or a lifecycle protection. **[SOURCE — §36.2]**
- **Every AI decision logs its model or ruleset version.**
  **[RECOMMENDED IMPLEMENTATION — §36.3]**
- **WhatsApp template rejection falls back to SMS plus voice automatically**, and
  Admin is alerted to fix the template. Fallbacks must be **live and tested, not
  theoretical**. **[SOURCE — §33.3, §30 #21]**

## Requirements by surface
- **UI:** pipeline map, lead card, bot console, manual desk, conversion analytics
- **Mobile:** Sales Desk is desktop-first; a cut-down mobile view is acceptable
- **Offline:** not required for this role
- **API:** `POST /leads/:id/score`, `POST /chats`, voice-bot webhook
- **Data:** `CHAT` transcript is itself the audit record; scoring inputs and the
  model version stored on the decision
- **Audit:** every bot decision, every handoff trigger firing, every template
  rejection and fallback
- **Idempotency:** a re-delivered inbound message does not restart a sequence
- **Localization:** all templates pre-approved **per language**; the voice bot
  runs in the customer's language
- **Error handling:** a bot that cannot answer hands off; it never improvises on
  a technical, safety or legal question

## Implementation
`app/(sales)/`, `services/sales/` — `scoring.ts`, `bot.ts`, `handoff.ts`;
messaging via the adapter (`provider-adapters.md`).

## Time budget
**Lead to first WhatsApp: 60 seconds.** Lead to quotation: 9 minutes (spec 14
completes the second one).

## Verification checklist
- [ ] Lead to first WhatsApp under 60 seconds, end to end
- [ ] All six qualification data points are captured and logged
- [ ] Follow-up sequence fires and marks lost with a reason
- [ ] **NEGATIVE:** each of the five handoff triggers routes to a human — one
      test per trigger
- [ ] **NEGATIVE:** the bot cannot create an `AGMT`, `CUST` or `LIFT` without a
      token payment
- [ ] **NEGATIVE:** an AI decision written without a model/ruleset version fails
- [ ] Template rejection falls back to SMS and voice **and** alerts Admin
- [ ] DoD §44: audit complete, localization complete, observability complete
- [ ] No TypeScript errors, no lint errors, build passes

## Traceability
PRD §9.6 → automation boundary → handoff triggers → `services/sales/handoff.ts` →
one negative test per trigger. §36.2 → AI may not override → policy engine calls
→ gate-bypass negative test.
