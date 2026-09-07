# Pricing Policy

Every figure below is illustrative configuration from the manual's worked
example. Implement as versioned rate-card data. **[SOURCE — PRD §10, §10.5]**

## The cost ladder

```
BASE COST     rider photos (AI-estimated shaft width/depth)
            + voice-bot answers (floors, capacity, type, finish)
            + zone logistics cost
            + live supplier rate card
            + current steel/copper index
   |
   +-- + list markup (worked example 60%)  -> LIST PRICE, what the customer sees
   |
   +-- bot may discount to its floor (worked example 30% off list)
   |                                      -> ~20-23% margin retained
   |
   +-- below the bot floor, at or above 20% margin -> HUMAN SALES DESK ONLY
   |
   +-- below 20% margin -> OWNER ONLY, written reason, permanently logged
```

**[SOURCE — PRD §10.2]**

The list markup is deliberately inflated so the customer experiences winning a
negotiation. **Market sanity check [SOURCE]:** if list price exceeds the zone's
90th-percentile competitor quote for the same configuration, the engine
automatically reduces the starting markup — *"fake discounts on a fake price only
work once."*

## The 20% floor — Non-Negotiable 2

**The margin floor is code, not policy.** A **server-side numeric constraint** on
the pricing and negotiation services, never a client-side or UI-level validation.
**[SOURCE — PRD §4.3 NN2, §10.5]**

- The bot may never emit a number below its discount ceiling. Hard stop.
- The Sales Desk operator may work the 20-30% band and no lower.
- Admin **cannot** approve below 20% unilaterally; it routes to Owner.
- **Owner is the only actor who can cross it**, and only with a written reason
  that is permanently logged.
- The floor value is configuration; the floor's **existence** is not.

Mandatory negative test: a sub-20% price is rejected server-side even when the
client is fully compromised.

## Approval thresholds

| Band | Approver |
|---|---|
| 0 to the bot's discount ceiling | Sales bot, automatically |
| Below bot floor, at or above 20% | human Sales Desk operator |
| Below 20% margin | **Owner only**, written reason, logged |

**[SOURCE — PRD §10.3]**

## Customer-side incentives

Shaft ready under 10 days · full payment upfront · verified referral that
converts · 5-star review with photo. All illustrative amounts, all rate-card
configuration. **[SOURCE — PRD §10.3, illustrative]**

## Price versioning and audit history

Every quotation revision increments a version and is retained; the `QUOT` ID
carries a versioned suffix. **[SOURCE — PRD §10.4]**

**[RECOMMENDED IMPLEMENTATION]** Every price change — list price, discount
applied, resulting margin — is an **immutable, append-only ledger entry** tied to
the `QUOT` ID and the actor who made it (bot, human desk, Owner), so the "margin
floor is code, not policy" claim is **independently auditable after the fact**,
not only enforced at write time.

Superseded quote versions are immutable. A negotiation is a sequence of versions,
never an edit.

## Rules

1. Do not hard-code any example figure. All of it is rate-card data, versioned
   and non-retroactive per PRD §31.6.
2. Currency precision is preserved on every change; money is integer minor units.
3. The floor is checked by `assertMarginFloor` in the policy engine, called from
   every path that writes a price — quote creation, negotiation counter, and the
   Owner override write itself.
4. An Owner override without a written reason is rejected. The reason field is
   not optional and not consequence-free: it is permanently logged.
5. Cost inputs (supplier rate card, steel/copper index) are versioned too. A
   quote records the input versions it was priced against.
