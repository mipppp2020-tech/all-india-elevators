# Provider Adapters

**All vendors are `«TBD / PRODUCT DECISION REQUIRED»` per PRD §48.2.** The
adapter exists so that selection is a later, cheap decision. **Do not
over-build.** **[SOURCE — PRD §48.2, §48.5]**

## The categories

| Category | Needed for | Vendor |
|---|---|---|
| Payment | token, 90%, final 10%, supplier settlement, payouts | `«TBD»` |
| eSign / DSC | Aadhaar-eSign-compliant agreement signing | `«TBD»` |
| KYC | Aadhaar eKYC, PAN, bank penny-drop | `«TBD»` |
| Biometric / liveness | Key 2 fingerprint, signature-moment selfies | `«TBD»` |
| Maps / GPS | live map, geofence, routing, ward polygons | `«TBD»` |
| Messaging | WhatsApp Business API, SMS, voice/IVR, RCS fallback | `«TBD»` |
| Storage | evidence media | `«TBD»` |
| IoT | container sensor array, lock command, CCTV | `«TBD»` |
| AI / vision | evidence verification, scoring, fraud detection | `«TBD»` |

## Rules

1. **A thin interface, nothing more.** The adapter exposes only what the domain
   needs. It does not model the vendor's full API, and it does not become a
   framework.
2. **The domain never imports a vendor SDK.** Only the adapter does.
3. **No vendor concept leaks into the domain type.** A `PAYT` does not carry a
   provider-specific status enum; the adapter maps to the domain's own states.
4. **Every adapter has a mock implementation used only by the demo tenant and by
   tests.** Production code paths contain no mock — Law 11, §44.
5. **Introducing a provider is never an autonomous decision.** Suggest, do not
   do. Record the choice in `decision-log.md` with the requirement it satisfies.
6. **Idempotency is the adapter's responsibility at the boundary** and the
   domain's responsibility at the write. Both.
7. **Egress is per-tenant.** The demo tenant's adapter configuration cannot
   resolve a live endpoint. See `demo-mode.md`.
8. **Payment and messaging adapters must not be selected before the legal
   structure resolves.** Sandbox integration may proceed. Production money
   movement may not. **[LEGAL/COMPLIANCE DEPENDENCY — PRD §13.6]**

## Category-specific notes from the sources

- **Messaging needs live, tested fallbacks, not theoretical ones.** Meta can
  reject a template or restrict the number — a core sales channel sits outside
  the company's control. The chain is WhatsApp then SMS then voice, with RCS
  available. On rejection, the fallback fires automatically and Admin is alerted
  to fix the template. **[SOURCE — PRD §33.3, Part 14 Risk #12]**
- **IoT cannot be fully validated in software-only simulation.** Physical
  hardware is needed for real-device testing, and the sensor array (GPS, motion,
  door, CCTV, lock, battery/solar, siren) has its own procurement lead time that
  should start in parallel with earlier phases. **[SOURCE — PRD §45 Phase 3]**
- **Biometric and CCTV carry a DPDP dependency.** See `security-policy.md`.
- **eSign must be Aadhaar-eSign/DSC compliant** per the source's stated
  requirement, though no vendor is named. **[SOURCE — PRD §9.5]**
- **Maps must serve live geo-queries per role** — bounding box, radius, lasso
  polygon — performantly enough for a map-first home screen on a ₹8,000 Android.
  **[SOURCE — Law 2]**

## What not to build

No provider abstraction framework. No plugin registry. No runtime provider
switching. No adapter for a category the current spec does not need. Nine thin
interfaces, added one at a time as a spec requires them.
