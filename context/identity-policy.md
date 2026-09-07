# Identity Policy — the ID system

**Law 1: nothing exists without an ID.** **[SOURCE — PRD §28]**

## Format

```
STATE - CITY - ZONE - ENTITY - SERIAL - CHECK
 MH  -  PUN  -  KOT  -  LIFT  -  0089  -   K

STATE   2 letters, ISO 3166-2:IN
CITY    3 letters
ZONE    3 letters, from the GIS ward polygon at the creation location
ENTITY  4 letters, one of the 19 codes below
SERIAL  4 digits, unique per zone AND per entity type
CHECK   Damm check character — catches typos and verbal transcription errors
```

## The 19 entity codes

`LEAD` raw site lead · `CUST` customer account · `LIFT` the physical lift unit ·
`QUOT` quotation version · `AGMT` digital agreement · `CONT` smart IoT container
· `KITB` barcoded material pouch · `RIDR` field rider · `TECH` technician ·
`QCIN` QC inspector · `SUPP` supplier · `PART` city partner / franchise · `PAYT`
any payment · `WLET` wallet ledger entry · `CMPL` complaint · `CHAT` conversation
thread · `SOPX` SOP step execution · `EVID` photo/video evidence · `AMCX` AMC
contract. **[SOURCE — PRD §28.1]**

Do not invent a twentieth code.

## Rules

1. **Server-issued only.** ID generation is never client-triggerable and never
   accepts a client-chosen serial. **[SOURCE + AIEC-001]**
2. **Immutable.** Once issued, an ID is never reused, reassigned, or regenerated
   for a different entity — even if the original record is later cancelled or
   voided. Voided records are marked voided, never deleted, and their ID is never
   recycled. This preserves the forensic-reconstruction guarantee.
   **[RECOMMENDED IMPLEMENTATION — PRD §28.3]**
3. **Damm check character validates the full ID.** A deliberately corrupted check
   character must fail validation. Known-vector tests required.
4. **Serial allocation is atomic** per zone and entity type. Ten thousand
   concurrent creations in the same zone produce no duplicate serial.
5. **Zone code is derived from a GIS ward-polygon lookup** at the creation
   location, or the declared address for non-field entities.
6. **Every child record is stamped with its parent ID at creation, not attached
   manually.** There is no "attach to job" step anywhere in this product. The app
   infers context from location and session. **[SOURCE — §28.2]**
7. **A malformed or duplicate generation attempt is rejected server-side, never
   silently corrected.** **[SOURCE — Law 1]**
8. **Every issuance is an immutable audit event** with the issuing service's
   timestamp.
9. **Offline-originated entities never mint their own ID.** The client holds a
   temporary local reference until the server issues the real one — mechanics in
   `offline-policy.md` rule 5. **[RECOMMENDED IMPLEMENTATION — PRD §46 AIEC-001]**

## The three consequences the ID system buys

**[SOURCE — PRD §28.2]**

1. **Search.** Typing any fragment anywhere in the app opens that record. Partial
   match resolves — `LIFT-0089` without the state/city prefix must work.
2. **Auto-tagging.** Every photo, chat, GPS ping, rupee and SOP step is stamped
   with its parent ID at creation.
3. **Forensic reconstruction.** Any dispute is settled by pulling one ID and
   replaying its complete timeline — who stood where, at what minute, with what
   photo, and which rupee moved. **This is what makes the liability model
   defensible**, and it is the reason rules 2, 6 and 8 above are not negotiable.

## QR everywhere

Every ID renders as a QR sticker: containers, material pouches, the lift
machine-room plate, the technician's badge, the customer's welcome card.
**Scanning a QR is search** — it resolves to the record and opens the Entity
Card. **[SOURCE — PRD §28.2, UX Arch §3.22]**

## Display

Full dashed format for official documents and search. QR for the physical world.
Tabular lining figures wherever an ID is shown, so IDs align in a list.
**[SOURCE — PRD §28.3, DS §1.4]**

## Open gap

`«TBD / PRODUCT DECISION REQUIRED»` — serial exhaustion. What happens when a
zone-plus-entity-type combination exceeds 9999. The source does not specify. Do
not invent a rollover, a fifth digit, or a zone split. Log it and stop.
**[PRD §28.3, §48.3]**
