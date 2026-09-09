/**
 * Realistic seeded fixtures for the AIEC entities the 3 flagship role apps
 * touch (PRD §37: LEAD/CUST/LIFT/AGMT/QCIN/CONT/SOPX/EVID/PAYT/WLET/CMPL).
 * Mirrors the same numbers established in the Claude Design canvas
 * (LIFT-0089, ₹2,800/step, etc.) so the coded app and the approved
 * prototype agree. This is demo/mock data only — no canister calls.
 */
import type { LifecycleState, TimelineNode } from "@/components/aiec";

export const MOCK_LIFT_ID = "MH-PUN-KOT-LIFT-0089-K";
export const MOCK_SITE = "Kothrud";

export interface CustomerJourney {
  liftId: string;
  site: string;
  progressPct: number;
  stageLabel: string;
  custodyLine: string;
  timeline: TimelineNode[];
}

export const mockCustomerJourney: CustomerJourney = {
  liftId: MOCK_LIFT_ID,
  site: MOCK_SITE,
  progressPct: 50,
  stageLabel: "Installing",
  custodyLine: "Guide rail alignment done 11:04",
  timeline: [
    {
      id: "gate1",
      title: "Agreement + Token",
      state: "complete",
      timestamp: "12 Aug",
      gateNote: "₹10,000 paid · Gate 1 opened the project",
    },
    {
      id: "gate2",
      title: "Shaft Readiness + QC Clearance",
      state: "complete",
      timestamp: "18 Aug",
      gateNote: "Inspector Rekha S. · 18-item checklist, all pass",
    },
    {
      id: "gate3",
      title: "90% Payment + Triple-Key Unlock",
      state: "complete",
      timestamp: "22 Aug",
      gateNote: "₹5,53,500 settled · all 3 keys, same 5-min window",
    },
    {
      id: "current",
      title: "Installing — Step 6 of 24",
      state: "current",
      custody: {
        owner: "your technician",
        requirement: "Guide rail alignment done 11:04",
        clock: "8 days left of 14",
        consequence: "On track — no action needed",
      },
    },
    {
      id: "gate4",
      title: "SOP evidence, 24 steps",
      state: "upcoming",
      gateNote:
        "Every step evidence-verified before your technician is paid — Gate 4",
    },
    {
      id: "gate5",
      title: "Handover + Final 10%",
      state: "upcoming",
      gateNote:
        "10 trial runs, triple signature · NOC releases once ₹51,500 clears — Gate 5",
    },
    {
      id: "noc",
      title: "NOC → AMC Year 1",
      state: "upcoming",
      gateNote: "Included from NOC date",
    },
  ],
};

export interface ShaftReadinessItem {
  id: string;
  name: string;
  sub: string;
  done: boolean;
}

export const mockShaftReadiness: {
  items: ShaftReadinessItem[];
  dueDate: string;
  daysLeft: number;
} = {
  dueDate: "25 Aug",
  daysLeft: 4,
  items: [
    {
      id: "1",
      name: "Shaft width & depth, 3 heights",
      sub: "Camera + laser tape",
      done: true,
    },
    { id: "2", name: "Plumb & diagonal check", sub: "Camera", done: true },
    { id: "3", name: "Pit depth & waterproofing", sub: "Camera", done: true },
    { id: "4", name: "Pit drainage", sub: "Camera", done: true },
    { id: "5", name: "Headroom clear height", sub: "Camera", done: true },
    {
      id: "6",
      name: "Machine room space & ventilation",
      sub: "Camera",
      done: true,
    },
    { id: "7", name: "3-phase supply & earthing", sub: "Camera", done: false },
    {
      id: "8",
      name: "Landing door openings, all floors",
      sub: "Camera, per floor",
      done: false,
    },
    { id: "9", name: "Site access for container", sub: "Camera", done: false },
    { id: "10", name: "Water & light on site", sub: "Camera", done: false },
  ],
};

export interface HandoverData {
  trialRunsDone: number;
  trialRunsTotal: number;
  signatures: { party: string; signed: boolean }[];
  finalAmount: string;
}

export const mockHandover: HandoverData = {
  trialRunsDone: 7,
  trialRunsTotal: 10,
  signatures: [
    { party: "Customer", signed: true },
    { party: "Technician", signed: true },
    { party: "QC Inspector", signed: false },
  ],
  finalAmount: "₹51,500",
};

export interface TechnicianStep {
  stepNumber: number;
  stepTotal: number;
  stepName: string;
  unlockedAt: string;
  requirementIndex: number;
  requirementTotal: number;
  guideText: string;
  amount: string;
}

export const mockTechnicianStep: TechnicianStep = {
  stepNumber: 6,
  stepTotal: 24,
  stepName: "Guide rail alignment",
  unlockedAt: "11:04",
  requirementIndex: 2,
  requirementTotal: 4,
  guideText: "torque wrench reading on clip",
  amount: "₹2,800",
};

export const mockEvidenceRejection = {
  instruction:
    "The torque reading isn't legible — too much glare on the display. Move closer and angle the phone away from the light.",
  reason: "Photo 2 · Step 6 · Guide rail alignment",
  retriesLeft: 2,
  heldAmount: "₹2,800",
  appealClockLabel: "3h 41m left",
};

export interface AdminAlert {
  id: string;
  priority: "P0" | "P1" | "P2" | "P3" | "P4";
  title: string;
  locationLabel: string;
  whatHappened: string;
  whatAiDid: string;
  evidenceThumbs: number;
}

export const mockAdminAlerts: AdminAlert[] = [
  {
    id: "a1",
    priority: "P1",
    title: "Evidence rejected twice",
    locationLabel: `${MOCK_LIFT_ID} · ${MOCK_SITE}`,
    whatHappened: "Photo 3 matched an image from job 0074",
    whatAiDid:
      "Step frozen · technician notified · credit held in Pending · appeal opened, 3h 12m remaining",
    evidenceThumbs: 2,
  },
  {
    id: "a2",
    priority: "P0",
    title: "Container tamper — off-hours motion",
    locationLabel: "MH-PUN-CONT-0231 · NH48",
    whatHappened: "Motion detected 02:14, outside transit hours",
    whatAiDid:
      "Siren active · CCTV clip attached · route locked · police contact ready",
    evidenceThumbs: 0,
  },
];

export const mockMapPins: { id: string; lifecycle: LifecycleState }[] = [
  { id: "p1", lifecycle: "sales" },
  { id: "p2", lifecycle: "complete" },
  { id: "p3", lifecycle: "installing" },
  { id: "p4", lifecycle: "won" },
  { id: "p5", lifecycle: "new" },
];

export interface RiderSummary {
  todayEarnings: string;
  leadsToday: number;
  distanceKm: string;
  zoneLabel: string;
  perLeadAmount: string;
  targetSeconds: number;
}

export const mockRiderSummary: RiderSummary = {
  todayEarnings: "₹280",
  leadsToday: 7,
  distanceKm: "18.4 km",
  zoneLabel: "Kothrud–Warje zone",
  perLeadAmount: "₹40",
  targetSeconds: 11,
};

/** Coordinates are percentages of the map viewport, ported 1:1 from the
 * canvas's 390x560 viewBox (x/390, y/560) so the layout matches the
 * approved prototype. */
export interface RiderMapPin {
  id: string;
  xPct: number;
  yPct: number;
  lifecycle: LifecycleState;
}

export const mockRiderMapPins: RiderMapPin[] = [
  { id: "r1", xPct: 35.9, yPct: 46.4, lifecycle: "new" },
  { id: "r2", xPct: 60.3, yPct: 58.9, lifecycle: "sales" },
  { id: "r3", xPct: 82.1, yPct: 48.6, lifecycle: "transit" },
];

export const mockRiderLivePosition = { xPct: 50, yPct: 73.2 };

export const mockRiderHeatZones = [
  { id: "h1", xPct: 74.4, yPct: 21.4, rPct: 11.8 },
  { id: "h2", xPct: 23.1, yPct: 78.6, rPct: 15.4 },
];

export interface SalesDeskQuoteVersion {
  id: string;
  amount: number;
}

export interface SalesDeskDeal {
  leadId: string;
  customerName: string;
  escalatedNote: string;
  customerMessage: string;
  /** All amounts in whole rupees. The 20% margin wall (NN2) is sourced
   * (feature-specs/13-pricing-and-margin-floor.md); `marginWallPrice` is the
   * price floor it implies for this deal's cost basis. Everything below it
   * is UI-only demo interactivity — spec 13 is explicit that the real
   * enforcement is server-side (`assertMarginFloor`), never the client. */
  listPrice: number;
  botFloor: number;
  marginWallPrice: number;
  currentOffer: number;
  aiRecommendation: string;
  winProbabilityPct: number;
  transcriptSummary: string;
  quoteHistory: SalesDeskQuoteVersion[];
}

export type QcVerdict = "PASS" | "CONDITIONAL" | "FAIL";

export interface QcChecklistItem {
  id: string;
  group: string;
  name: string;
}

/**
 * PRD §14.1's checklist table names 8 groups with sourced sub-topics
 * (e.g. Dimensions: "Width, depth, plumb, diagonal, at 3 heights") but
 * states the total as "an 18-item checklist" — a literal split of every
 * sub-topic yields ~26, not 18. The group names and every item's
 * vocabulary below are sourced verbatim from that table; only which
 * sub-topics combine into a single item is an inference made to reconcile
 * the stated count (current-issues.md G26 — [SOURCE/INFERENCE]).
 */
export const mockQcChecklist: QcChecklistItem[] = [
  { id: "d1", group: "Dimensions", name: "Width & depth, 3 heights" },
  { id: "d2", group: "Dimensions", name: "Plumb check, 3 heights" },
  { id: "d3", group: "Dimensions", name: "Diagonal check, 3 heights" },
  { id: "p1", group: "Pit", name: "Depth & waterproofing" },
  { id: "p2", group: "Pit", name: "Drainage & cleanliness" },
  { id: "h1", group: "Headroom", name: "Clear height" },
  { id: "h2", group: "Headroom", name: "Obstructions" },
  { id: "m1", group: "Machine room", name: "Space & ventilation" },
  { id: "m2", group: "Machine room", name: "Access" },
  { id: "m3", group: "Machine room", name: "Floor strength" },
  { id: "e1", group: "Electrical", name: "3-phase supply" },
  { id: "e2", group: "Electrical", name: "Earthing" },
  { id: "e3", group: "Electrical", name: "DB rating & cable route" },
  { id: "o1", group: "Openings", name: "Landing door sizes, every floor" },
  { id: "s1", group: "Safety", name: "Barricading & access" },
  { id: "s2", group: "Safety", name: "Scaffold" },
  { id: "st1", group: "Site", name: "Container approach & storage" },
  { id: "st2", group: "Site", name: "Water & light on site" },
];

/** ₹450 report fee, +₹150 confirmed-defect bonus — both sourced verbatim
 * from PRD §14.1. */
export const QC_REPORT_FEE = "₹450";
export const QC_DEFECT_BONUS = "₹150";

export const mockSalesDeskDeal: SalesDeskDeal = {
  leadId: "LEAD-2231",
  customerName: "Aparna Deshmukh",
  escalatedNote: "Escalated · bot floor reached",
  customerMessage: "Can you do ₹5,80,000? Competitor quoted lower.",
  listPrice: 800_000,
  botFloor: 615_000,
  marginWallPrice: 600_000,
  currentOffer: 615_000,
  aiRecommendation:
    "Hold at ₹6,15,000, offer one AMC quarter free. Predicted win probability 68%.",
  winProbabilityPct: 68,
  transcriptSummary:
    'Bot: "Warranty is 5 years, install-time guaranteed at 14 days." Customer: "Still too high." Bot offered an 8%→5%→3% discount ladder, floor reached, escalated.',
  quoteHistory: [
    { id: "QUOT-0447-01", amount: 800_000 },
    { id: "QUOT-0447-04", amount: 615_000 },
  ],
};
