# SOP Policy

**Build the engine. Do not author the procedures.**

## Scope

A 24-step installation sequence, evidence-gated at every step, roughly 90
evidence photos per job. **[SOURCE — PRD §20]**

## The authoritative gap

`«TBD — AUTHORITATIVE SOP CONFIGURATION REQUIRED»`

The source fully works **Step 6 (Guide Rail Alignment)** and names Step 24
(10 trial runs / commissioning). It references Steps 4, 5, 6, 7, 8, 9, 12, 15,
18, 21 and 23 in passing. **The complete list of all 24 step names, exact
evidence requirements, durations, and per-step payment values is not in the
source and must not be invented by engineering or by an agent.** It must be
authored from AIEC's own installation SOP documentation and loaded as
configuration data. **[SOURCE — PRD §20.5, §48.4]**

The **8 kit gates are fixed** and are not TBD: KIT-A…KIT-H unlock at Steps
**4 / 6 / 9 / 12 / 15 / 18 / 21 / 23**. **[SOURCE — PRD §15.3, §20.5]**

## Per-step configuration schema

Every step is configuration, never code:

```
step_number · name (3 languages) · prerequisite (prior step verified)
instructions (localized, numbered) · video reference
evidence_requirements[] (each a named shot with a guide sentence + reference image)
camera_requirement (in-app only) · gps/geofence requirement
ai_verification_checks[] · duration_estimate · payment_value
is_safety_critical  <- excluded from every time bonus, NN4
gating_kitb_phase · failure_handling · next_step
```

**[SOURCE — PRD §20.1 field template, §37 SOP Step entity]**

Configuration is versioned, requires a written reason, and **applies only to jobs
created after the change** — never retroactively. *"Changing the deal after work
has started is the fastest way to destroy trust in a gig workforce."*
**[SOURCE — PRD §31.6]**

## The nine AI verification checks

Geofence · server timestamp · content classification · alignment/plumb detection
· torque-marking detection · perceptual hash · screen-of-a-screen detection ·
sequence integrity · face match (spot checks). **[SOURCE — PRD §20.2]**

These produce **signals**. The pass/fail decision is a policy-engine assertion,
not the model's opinion. See `ai-policy.md`.

## Retry ladder

```
ALL PASS  -> verified -> credit in Pending -> next step unlocks
1 FAIL    -> retake photo N with a specific reason, 2 retries
2 FAILS   -> Admin review queue, step frozen
3 FAILS   -> access revoked, job rebroadcast with surge bonus
```

**[SOURCE — PRD §20.3]** Every negative verdict carries `AppealPath`. See
`evidence-policy.md`.

## Step-skip prevention — structural, not policy-level

Two independent mechanisms, both required:

1. **Kit pouches are physically and digitally gated** to open only at their
   assigned step, by the assigned technician, at the site, with a mandatory
   open-photo.
2. **Sequence integrity:** step N+1 evidence is rejected if submitted before step
   N is verified — enforced **server-side against true server state**, including
   on offline replay, not client-side and not by UI ordering.

Mandatory negative test: a step cannot be skipped even via a direct API call with
a valid session. **[SOURCE — PRD §20.4, §45 Phase 4]**

## Safety — Non-Negotiable 4

Steps flagged `is_safety_critical` are **excluded from every on-time and
early-completion bonus calculation**. Enforced by
`assertSafetyStepNotBonused` in the wallet service, not by configuration
discipline.

Interface consequence: the **safety line sits above the primary action and cannot
be collapsed**. The safety content can never be scrolled past on the way to the
shutter. *"Safety must visually dominate speed."*
**[SOURCE — PRD §4.3 NN4; UX Arch §3.12, Law VII]**

Safety strings are never English-only, in any build, under any circumstance. A
missing safety translation is a release blocker. **[SOURCE — PRD §34.4]**

## `WorkflowStep` render order — fixed

lock state -> instructions in the active language -> video -> **safety line** ->
materials/kit -> evidence requirements -> value -> primary action.
**[SOURCE — UX Arch §3.12]**

The reward is shown **before** the step starts. The lock state names what
unlocked it and when.

## Prohibition

**An agent may never modify the SOP catalogue autonomously.** Suggest, do not do.
If a step's content is needed and absent, classify it `CONFIGURATION REQUIRED`,
log it in `current-issues.md`, and stop.
