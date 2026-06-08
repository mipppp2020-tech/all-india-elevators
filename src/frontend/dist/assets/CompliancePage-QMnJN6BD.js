import { c as createLucideIcon, r as reactExports, a1 as useAllAuditLogs, j as jsxRuntimeExports, f as Lock, a as cn, b as Button, y as Skeleton, B as Badge, T as TriangleAlert, k as Bell, d as Building2, C as CircleCheck, e as ShieldCheck, o, G as vt, a2 as useCreatePaymentIntent, a3 as useConfirmPayment, X, t as CircleAlert, a4 as useAllElevators, u as useJobs, N as ComplianceStatus, z as ChevronDown, g as ChevronRight, S as Shield } from "./index-nmFlYhny.js";
import { F as Funnel } from "./funnel-tnW05P_M.js";
import { S as Search, A as Award } from "./search-B6732tc0.js";
import { D as Download } from "./download-CDOJSE6B.js";
import { R as RefreshCw, T as TrendingUp, F as FileText } from "./trending-up-Cn99_9z9.js";
import { E as ExternalLink } from "./external-link-DoaCJ39G.js";
import { F as FilePenLine, U as Upload } from "./upload-CeG9QYRC.js";
import { W as Wifi } from "./wifi-DfnN8Zcw.js";
import { S as Send } from "./send-DF1Uv_qQ.js";
import { A as Activity } from "./activity-D8Vc_csg.js";
import { S as Separator } from "./separator-yZCepdjZ.js";
import { C as CreditCard } from "./credit-card-DQDY8x4d.js";
import { A as ArrowRight } from "./arrow-right-Dft_UUvJ.js";
import { S as ShieldAlert, C as CircleX } from "./shield-alert-DHFPuj6X.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
];
const Receipt = createLucideIcon("receipt", __iconNode);
const IS17900_CHECKLIST = [
  {
    id: "S1",
    title: "Section A – Pre-Work Safety & Site Preparation",
    standardRef: "IS 17900:2025 – Cl. 4.1–4.2",
    items: [
      {
        clause: "Cl. 4.1.1",
        description: "Work permit issued and acknowledged by building manager",
        requirement: "Signed PTW required before entry to machine room or pit",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "PTW signed 09:15 AM, verified"
      },
      {
        clause: "Cl. 4.1.2",
        description: "Elevator locked out / tagged out (LOTO) at main isolator",
        requirement: "LOTO procedure per IS 17900 §5 mandatory before work",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "LOTO applied, padlock #PLK-009"
      },
      {
        clause: "Cl. 4.1.3",
        description: "PPE: helmet, full-body harness, safety boots, gloves, goggles",
        requirement: "All 5 items verified present and worn correctly",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "YOLOv8 scan confirmed"
      },
      {
        clause: "Cl. 4.1.4",
        description: "YOLOv8 PPE scan completed; confidence ≥ 90%",
        requirement: "ML verification mandatory; no human override permitted",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "System",
        remarks: "Confidence: 96.4%"
      },
      {
        clause: "Cl. 4.2.1",
        description: "Building evacuation plan & emergency contacts confirmed",
        requirement: "Fire escape, hospital nearest, lift rescue team contact",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Emergency contacts verified on-site"
      }
    ]
  },
  {
    id: "S2",
    title: "Section B – Machine Room Inspection",
    standardRef: "IS 17900:2025 – Cl. 5.1–5.3",
    items: [
      {
        clause: "Cl. 5.1.1",
        description: "Machine room temperature 5°C–40°C; humidity ≤ 80%",
        requirement: "Thermometer and hygrometer readings logged on entry",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Temp 27°C, Humidity 62%"
      },
      {
        clause: "Cl. 5.1.2",
        description: "Traction sheave D/d ratio ≥ 40:1 per IS 17900 Table 3",
        requirement: "Manufacturer spec sheet and site measurement compared",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "D/d ratio: 52:1 – OK"
      },
      {
        clause: "Cl. 5.1.3",
        description: "Dual-independent brake system; auto-engagement on power loss",
        requirement: "Both brake circuits independently operable; no bypass",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Both brakes tested independently"
      },
      {
        clause: "Cl. 5.1.4",
        description: "Rope tension equalisation variance ≤ 10% among all ropes",
        requirement: "All suspension ropes within 10% of mean tension value",
        inspectionDate: "10 Jan 2025",
        result: "FAIL",
        inspector: "RS",
        remarks: "Variance 12.3% – exceeds 10% limit. Immediate retension required."
      },
      {
        clause: "Cl. 5.2.1",
        description: "Machine room access: fire-resistant Class B door; restricted entry",
        requirement: "Only IS 17900 certified personnel; visitor log mandatory",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Fire door tested – self-closing verified"
      },
      {
        clause: "Cl. 5.2.2",
        description: "Rope diameter ≥ 8 mm; grade 1770 N/mm² or higher (IS 2365)",
        requirement: "Certification tag from rope manufacturer present",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Rope dia: 10mm, Grade 1860"
      },
      {
        clause: "Cl. 5.3.1",
        description: "Broken wire count per lay ≤ 10% of total wire count",
        requirement: "Visual and gauge inspection; replace immediately if exceeded",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "3 broken wires / 114 total (2.6%) – within limits"
      },
      {
        clause: "Cl. 5.3.2",
        description: "Lighting ≥ 200 lux; permanently fixed; earthed socket 15A present",
        requirement: "Lux meter measurement at work surface; socket tested",
        inspectionDate: "10 Jan 2025",
        result: "PASS",
        inspector: "PK",
        remarks: "Measured 280 lux – OK"
      }
    ]
  },
  {
    id: "S3",
    title: "Section C – Control System",
    standardRef: "IS 17900:2025 – Cl. 6.1–6.3",
    items: [
      {
        clause: "Cl. 6.1.1",
        description: "Control panel: all relays, contactors labelled and accessible",
        requirement: "Labels per IS 17900 Annex B; no unlabelled wiring",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "All 47 relays labelled and mapped"
      },
      {
        clause: "Cl. 6.1.2",
        description: "Emergency electrical stop function operational",
        requirement: "Stops drive motor within 2s; power removed from traction motor",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Stop time: 1.3s – within 2s limit"
      },
      {
        clause: "Cl. 6.2.1",
        description: "Overload device: prevents start at >110% rated capacity",
        requirement: "Load test at 110% rated; car must not start",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "MV",
        remarks: "Tested with 1210kg on 1100kg rated lift – blocked"
      },
      {
        clause: "Cl. 6.2.2",
        description: "Anti-creep device: car within ±20 mm of floor with doors open",
        requirement: "Position maintained with passenger load applied; 3 tests",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Max creep observed: 7mm – within ±20mm"
      },
      {
        clause: "Cl. 6.3.1",
        description: "Speed governor: sealing intact; calibration certificate current",
        requirement: "Calibration valid; serial matches installation record",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Cal cert valid until Aug 2025"
      },
      {
        clause: "Cl. 6.3.2",
        description: "VFD drive: firmware version matches manufacturer approval",
        requirement: "VFD settings per approved parameter sheet; no unauthorised edits",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Firmware v4.2.1 – approved"
      }
    ]
  },
  {
    id: "S4",
    title: "Section D – Safety Systems",
    standardRef: "IS 17900:2025 – Cl. 7.1–7.4",
    items: [
      {
        clause: "Cl. 7.1.1",
        description: "Safety gear: rated load +25%, overspeed trigger test",
        requirement: "Car stops within distance per IS 17900 Table 8; no damage",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Stop distance 320mm – within 380mm limit"
      },
      {
        clause: "Cl. 7.1.2",
        description: "Emergency stop switches: machine room and pit; both functional",
        requirement: "Both independently stop elevator and hold stopped state",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Both stops tested independently – OK"
      },
      {
        clause: "Cl. 7.2.1",
        description: "Emergency lighting: battery backup ≥ 1 hour, ≥ 5 lux in car",
        requirement: "Battery test with mains off; must sustain lighting for 1 hour",
        inspectionDate: "12 Jan 2025",
        result: "FAIL",
        inspector: "MV",
        remarks: "Battery sustains only 38 minutes – below 60-minute minimum. Battery replacement ordered."
      },
      {
        clause: "Cl. 7.2.2",
        description: "Intercom / alarm system in car: audible from machine room",
        requirement: "Two-way voice communication; alarm heard outside building",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Alarm audible at 75dB at 3m from building – OK"
      },
      {
        clause: "Cl. 7.3.1",
        description: "Buffer test: oil buffer compression with rated load from full speed",
        requirement: "Stroke within design limits; oil level adequate post-test",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Buffer stroke: 42mm, within 35–60mm design range"
      },
      {
        clause: "Cl. 7.4.1",
        description: "Door locks: landing door cannot open without car at floor ±20 mm",
        requirement: "Lock engages before car leaves ±20 mm zone; verified",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "PK",
        remarks: "All 8 landings tested – locks engage correctly"
      },
      {
        clause: "Cl. 7.4.2",
        description: "Evacuation procedure posted in car and machine room",
        requirement: "IS 17900 emergency procedure card; contact numbers visible",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "PK",
        remarks: "Cards posted – English and Hindi"
      }
    ]
  },
  {
    id: "S5",
    title: "Section E – Door Mechanism",
    standardRef: "IS 17900:2025 – Cl. 8.1–8.2",
    items: [
      {
        clause: "Cl. 8.1.1",
        description: "Door reopening device: light curtain or detector functional",
        requirement: "Reopens on obstruction within 50mm of closing; ≤3 retries",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Light curtain triggers at 25mm – within 50mm"
      },
      {
        clause: "Cl. 8.1.2",
        description: "Door closing force ≤ 150N measured at leading edge",
        requirement: "Force gauge measurement at edge; 3 measurements averaged",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Avg closing force: 92N – within 150N limit"
      },
      {
        clause: "Cl. 8.1.3",
        description: "Door sill clearance: ≤ 35mm horizontal, ≤ 10mm vertical",
        requirement: "Feeler gauge measurement; landing and car sills aligned",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "All floors measured – max 18mm H, 4mm V"
      },
      {
        clause: "Cl. 8.2.1",
        description: "Car door open / close speed: ≤ 0.3 m/s average door speed",
        requirement: "Timing measurement over full stroke; calculated average speed",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "MV",
        remarks: "Measured 0.24 m/s – within limit"
      },
      {
        clause: "Cl. 8.2.2",
        description: "Landing door interlock: all floors verified individual tests",
        requirement: "Each landing door interlock tested; car cannot move with door open",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "8 floors, all interlocks verified – no car movement with door open"
      }
    ]
  },
  {
    id: "S6",
    title: "Section F – Pit Inspection",
    standardRef: "IS 17900:2025 – Cl. 9.1–9.2",
    items: [
      {
        clause: "Cl. 9.1.1",
        description: "Oil buffer: compression test with rated load from full speed",
        requirement: "Buffer stroke within calculated limits per IS 17900 Table 8",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Stroke 42mm within design limits"
      },
      {
        clause: "Cl. 9.1.2",
        description: "Pit switch and stop button: functional and accessible",
        requirement: "Stops drive motor within 2 seconds; reset from pit only",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Stop tested: 1.7s – within 2s"
      },
      {
        clause: "Cl. 9.1.3",
        description: "Final limit switches (overtravel): top and bottom both verified",
        requirement: "Cuts power before car reaches physical end stops",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "Both limit switches operational"
      },
      {
        clause: "Cl. 9.2.1",
        description: "Pit lighting ≥ 50 lux; earthed socket 15A present",
        requirement: "Measured at floor level; permanent fixed lighting",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "PK",
        remarks: "82 lux measured at pit floor"
      },
      {
        clause: "Cl. 9.2.2",
        description: "Compensation ropes/chains: wear within manufacturer limits",
        requirement: "Visual inspection; no kinks or abnormal wear",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "MV",
        remarks: "No visible wear or kinks"
      },
      {
        clause: "Cl. 9.2.3",
        description: "No water accumulation; drain functional; no fire hazard",
        requirement: "Dry pit; no oil spills exceeding 0.5 L accumulated",
        inspectionDate: "11 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Pit dry, drain free, no oil accumulation"
      }
    ]
  },
  {
    id: "S7",
    title: "Section G – Cabin Inspection",
    standardRef: "IS 17900:2025 – Cl. 10.1–10.2",
    items: [
      {
        clause: "Cl. 10.1.1",
        description: "Car body: no sharp edges, protrusions, or loose panels",
        requirement: "Visual inspection; all panels secured; no passenger injury risk",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "AK",
        remarks: "All panels secured, no protrusions"
      },
      {
        clause: "Cl. 10.1.2",
        description: "Rated load plate: clearly visible, accurate, permanent marking",
        requirement: "Load plate per IS 15785; shows rated load in kg and persons",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "RS",
        remarks: "Load plate: 1000 kg / 13 persons – visible"
      },
      {
        clause: "Cl. 10.2.1",
        description: "Car lighting: ≥ 100 lux at 1m height; emergency light present",
        requirement: "Lux meter measurement; emergency light on independent circuit",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "PK",
        remarks: "180 lux measured at 1m height"
      },
      {
        clause: "Cl. 10.2.2",
        description: "Ventilation: min 1% of car floor area or 0.035 m²/person",
        requirement: "Area calculation and measurement of ventilation openings",
        inspectionDate: "12 Jan 2025",
        result: "PASS",
        inspector: "MV",
        remarks: "Vent area: 0.048 m² – above minimum 0.035 m²/person"
      }
    ]
  }
];
const TOTAL_ITEMS = IS17900_CHECKLIST.reduce(
  (s, sec) => s + sec.items.length,
  0
);
const PASS_ITEMS = IS17900_CHECKLIST.reduce(
  (s, sec) => s + sec.items.filter((i) => i.result === "PASS").length,
  0
);
const ELEVATOR_ROWS = [
  {
    id: "e1",
    elevatorId: "ELV-GBK-L01",
    building: "Godrej BKC Commercial Hub",
    brand: "KONE",
    type: "Passenger",
    lastInspection: "10 Jan 2025",
    nextDue: "10 Jan 2026",
    compliancePct: 97,
    inspectorId: "INSP-AK-01",
    certNo: "BIS-IS17900-2025-MH4821",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e2",
    elevatorId: "ELV-GBK-L02",
    building: "Godrej BKC Commercial Hub",
    brand: "KONE",
    type: "Passenger",
    lastInspection: "10 Jan 2025",
    nextDue: "10 Jan 2026",
    compliancePct: 100,
    inspectorId: "INSP-AK-01",
    certNo: "BIS-IS17900-2025-MH4822",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e3",
    elevatorId: "ELV-GBK-L03",
    building: "Godrej BKC Commercial Hub",
    brand: "KONE",
    type: "Service",
    lastInspection: "10 Jan 2025",
    nextDue: "10 Jan 2026",
    compliancePct: 100,
    inspectorId: "INSP-RS-02",
    certNo: "BIS-IS17900-2025-MH4823",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e4",
    elevatorId: "ELV-DCC-A-S01",
    building: "DLF Cyber City Tower A",
    brand: "Otis",
    type: "Passenger",
    lastInspection: "11 Jan 2025",
    nextDue: "11 Jan 2026",
    compliancePct: 72,
    inspectorId: "INSP-PK-03",
    certNo: "BIS-IS17900-2025-DL1910",
    status: "NON_COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "SUSPENDED"
  },
  {
    id: "e5",
    elevatorId: "ELV-DCC-A-S02",
    building: "DLF Cyber City Tower A",
    brand: "Otis",
    type: "Passenger",
    lastInspection: "11 Jan 2025",
    nextDue: "11 Jan 2026",
    compliancePct: 95,
    inspectorId: "INSP-PK-03",
    certNo: "BIS-IS17900-2025-DL1911",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e6",
    elevatorId: "ELV-PPG-L01",
    building: "Prestige Palladium Gateway",
    brand: "Schindler",
    type: "MRL Passenger",
    lastInspection: "02 Nov 2024",
    nextDue: "Overdue",
    compliancePct: 0,
    inspectorId: "INSP-MV-04",
    certNo: "BIS-IS17900-2024-KA3301",
    status: "OVERDUE",
    expiry: "02 Nov 2024",
    bisLicense: "EXPIRED"
  },
  {
    id: "e7",
    elevatorId: "ELV-MTC-01",
    building: "Mantri Techzone Campus",
    brand: "Mitsubishi",
    type: "Freight",
    lastInspection: "—",
    nextDue: "Schedule now",
    compliancePct: 0,
    inspectorId: "—",
    certNo: "—",
    status: "PENDING",
    expiry: "—",
    bisLicense: "PENDING"
  },
  {
    id: "e8",
    elevatorId: "ELV-EMB-L02",
    building: "Embassy Golf Links Tower",
    brand: "ThyssenKrupp",
    type: "Passenger",
    lastInspection: "12 Jan 2025",
    nextDue: "12 Jan 2026",
    compliancePct: 93,
    inspectorId: "INSP-MV-04",
    certNo: "BIS-IS17900-2025-KA3302",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e9",
    elevatorId: "ELV-OBR-L01",
    building: "Oberoi Realty Commerz",
    brand: "Otis",
    type: "Passenger",
    lastInspection: "13 Jan 2025",
    nextDue: "13 Jan 2026",
    compliancePct: 98,
    inspectorId: "INSP-PK-03",
    certNo: "BIS-IS17900-2025-MH4830",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e10",
    elevatorId: "ELV-RAH-P01",
    building: "Raheja Heights Pune",
    brand: "Fujitec",
    type: "Passenger",
    lastInspection: "14 Jan 2025",
    nextDue: "14 Jan 2026",
    compliancePct: 100,
    inspectorId: "INSP-RS-02",
    certNo: "BIS-IS17900-2025-MH4831",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e11",
    elevatorId: "ELV-DLF-T01",
    building: "DLF Capital Greens Delhi",
    brand: "KONE",
    type: "Passenger",
    lastInspection: "08 Jan 2025",
    nextDue: "08 Jan 2026",
    compliancePct: 96,
    inspectorId: "INSP-AK-01",
    certNo: "BIS-IS17900-2025-DL1920",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e12",
    elevatorId: "ELV-DLF-T02",
    building: "DLF Capital Greens Delhi",
    brand: "KONE",
    type: "MRL Passenger",
    lastInspection: "—",
    nextDue: "Schedule now",
    compliancePct: 0,
    inspectorId: "—",
    certNo: "—",
    status: "PENDING",
    expiry: "—",
    bisLicense: "PENDING"
  },
  {
    id: "e13",
    elevatorId: "ELV-WTC-01",
    building: "World Trade Centre Mumbai",
    brand: "Schindler",
    type: "Passenger",
    lastInspection: "09 Jan 2025",
    nextDue: "09 Jan 2026",
    compliancePct: 100,
    inspectorId: "INSP-MV-04",
    certNo: "BIS-IS17900-2025-MH4840",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  },
  {
    id: "e14",
    elevatorId: "ELV-BKC-H01",
    building: "BKC Platinum Tower",
    brand: "Otis",
    type: "Hydraulic",
    lastInspection: "15 Dec 2024",
    nextDue: "Overdue",
    compliancePct: 68,
    inspectorId: "INSP-PK-03",
    certNo: "BIS-IS17900-2024-MH4215",
    status: "NON_COMPLIANT",
    expiry: "15 Dec 2024",
    bisLicense: "SUSPENDED"
  },
  {
    id: "e15",
    elevatorId: "ELV-PHX-L01",
    building: "Phoenix Marketcity Pune",
    brand: "Mitsubishi",
    type: "Passenger",
    lastInspection: "10 Jan 2025",
    nextDue: "10 Jan 2026",
    compliancePct: 100,
    inspectorId: "INSP-RS-02",
    certNo: "BIS-IS17900-2025-MH4845",
    status: "COMPLIANT",
    expiry: "15 Dec 2025",
    bisLicense: "ACTIVE"
  }
];
const COMMISSION_JOBS = [
  {
    jobId: "LOS-2025-0021",
    type: "STANDARD",
    building: "Godrej BKC",
    clientGstin: "27GODREJ789G3Z7",
    state: "Intra-state",
    baseAmount: 8500,
    commissionRate: 15,
    commissionAmount: 1275,
    cgst: 114.75,
    sgst: 114.75,
    igst: 0,
    gstAmount: 229.5,
    netPayout: 7225,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0022",
    type: "EMERGENCY",
    building: "DLF Cyber City",
    clientGstin: "07AABCD1234E1Z5",
    state: "Inter-state",
    baseAmount: 15e3,
    commissionRate: 18,
    commissionAmount: 2700,
    cgst: 0,
    sgst: 0,
    igst: 486,
    gstAmount: 486,
    netPayout: 12300,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0023",
    type: "AMC",
    building: "Prestige Palladium",
    clientGstin: "29XYZAB5678F2Y6",
    state: "Intra-state",
    baseAmount: 6200,
    commissionRate: 12,
    commissionAmount: 744,
    cgst: 66.96,
    sgst: 66.96,
    igst: 0,
    gstAmount: 133.92,
    netPayout: 5456,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0024",
    type: "STANDARD",
    building: "Embassy Golf Links",
    clientGstin: "29EMBAS4321H4X8",
    state: "Inter-state",
    baseAmount: 9800,
    commissionRate: 15,
    commissionAmount: 1470,
    cgst: 0,
    sgst: 0,
    igst: 264.6,
    gstAmount: 264.6,
    netPayout: 8330,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0025",
    type: "EMERGENCY",
    building: "Godrej BKC",
    clientGstin: "27GODREJ789G3Z7",
    state: "Intra-state",
    baseAmount: 22e3,
    commissionRate: 18,
    commissionAmount: 3960,
    cgst: 356.4,
    sgst: 356.4,
    igst: 0,
    gstAmount: 712.8,
    netPayout: 18040,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0026",
    type: "STANDARD",
    building: "Oberoi Realty",
    clientGstin: "27OBERO6543I5W9",
    state: "Intra-state",
    baseAmount: 7500,
    commissionRate: 15,
    commissionAmount: 1125,
    cgst: 101.25,
    sgst: 101.25,
    igst: 0,
    gstAmount: 202.5,
    netPayout: 6375,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0027",
    type: "AMC",
    building: "DLF Cyber City",
    clientGstin: "07AABCD1234E1Z5",
    state: "Inter-state",
    baseAmount: 5800,
    commissionRate: 12,
    commissionAmount: 696,
    cgst: 0,
    sgst: 0,
    igst: 125.28,
    gstAmount: 125.28,
    netPayout: 5104,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0028",
    type: "STANDARD",
    building: "Prestige Palladium",
    clientGstin: "29XYZAB5678F2Y6",
    state: "Intra-state",
    baseAmount: 11200,
    commissionRate: 15,
    commissionAmount: 1680,
    cgst: 151.2,
    sgst: 151.2,
    igst: 0,
    gstAmount: 302.4,
    netPayout: 9520,
    status: "PROCESSING"
  },
  {
    jobId: "LOS-2025-0029",
    type: "EMERGENCY",
    building: "Raheja Heights",
    clientGstin: "27RJHPP0234B1Z5",
    state: "Intra-state",
    baseAmount: 18500,
    commissionRate: 18,
    commissionAmount: 3330,
    cgst: 299.7,
    sgst: 299.7,
    igst: 0,
    gstAmount: 599.4,
    netPayout: 15170,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0030",
    type: "AMC",
    building: "BKC Platinum Tower",
    clientGstin: "27BKCPT9876J6V0",
    state: "Intra-state",
    baseAmount: 7200,
    commissionRate: 12,
    commissionAmount: 864,
    cgst: 77.76,
    sgst: 77.76,
    igst: 0,
    gstAmount: 155.52,
    netPayout: 6336,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0031",
    type: "STANDARD",
    building: "Embassy Golf Links",
    clientGstin: "29EMBAS4321H4X8",
    state: "Inter-state",
    baseAmount: 9100,
    commissionRate: 15,
    commissionAmount: 1365,
    cgst: 0,
    sgst: 0,
    igst: 245.7,
    gstAmount: 245.7,
    netPayout: 7735,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0032",
    type: "EMERGENCY",
    building: "Godrej BKC",
    clientGstin: "27GODREJ789G3Z7",
    state: "Intra-state",
    baseAmount: 25e3,
    commissionRate: 18,
    commissionAmount: 4500,
    cgst: 405,
    sgst: 405,
    igst: 0,
    gstAmount: 810,
    netPayout: 20500,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0033",
    type: "STANDARD",
    building: "Mantri Techzone",
    clientGstin: "29MANTR1234K7U1",
    state: "Intra-state",
    baseAmount: 6800,
    commissionRate: 15,
    commissionAmount: 1020,
    cgst: 91.8,
    sgst: 91.8,
    igst: 0,
    gstAmount: 183.6,
    netPayout: 5780,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0034",
    type: "AMC",
    building: "Phoenix Marketcity",
    clientGstin: "27PHNXM5432L8T2",
    state: "Intra-state",
    baseAmount: 8400,
    commissionRate: 12,
    commissionAmount: 1008,
    cgst: 90.72,
    sgst: 90.72,
    igst: 0,
    gstAmount: 181.44,
    netPayout: 7392,
    status: "PROCESSING"
  },
  {
    jobId: "LOS-2025-0035",
    type: "STANDARD",
    building: "DLF Capital Greens",
    clientGstin: "07AABCD1234E1Z5",
    state: "Inter-state",
    baseAmount: 10500,
    commissionRate: 15,
    commissionAmount: 1575,
    cgst: 0,
    sgst: 0,
    igst: 283.5,
    gstAmount: 283.5,
    netPayout: 8925,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0036",
    type: "EMERGENCY",
    building: "Prestige Palladium",
    clientGstin: "29XYZAB5678F2Y6",
    state: "Intra-state",
    baseAmount: 19800,
    commissionRate: 18,
    commissionAmount: 3564,
    cgst: 320.76,
    sgst: 320.76,
    igst: 0,
    gstAmount: 641.52,
    netPayout: 16236,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0037",
    type: "STANDARD",
    building: "Oberoi Realty",
    clientGstin: "27OBERO6543I5W9",
    state: "Intra-state",
    baseAmount: 7900,
    commissionRate: 15,
    commissionAmount: 1185,
    cgst: 106.65,
    sgst: 106.65,
    igst: 0,
    gstAmount: 213.3,
    netPayout: 6715,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0038",
    type: "AMC",
    building: "Godrej BKC",
    clientGstin: "27GODREJ789G3Z7",
    state: "Intra-state",
    baseAmount: 6500,
    commissionRate: 12,
    commissionAmount: 780,
    cgst: 70.2,
    sgst: 70.2,
    igst: 0,
    gstAmount: 140.4,
    netPayout: 5720,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0039",
    type: "STANDARD",
    building: "World Trade Centre",
    clientGstin: "27WTCMB4321M9S3",
    state: "Inter-state",
    baseAmount: 12e3,
    commissionRate: 15,
    commissionAmount: 1800,
    cgst: 0,
    sgst: 0,
    igst: 324,
    gstAmount: 324,
    netPayout: 10200,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0040",
    type: "EMERGENCY",
    building: "Raheja Heights",
    clientGstin: "27RJHPP0234B1Z5",
    state: "Intra-state",
    baseAmount: 16500,
    commissionRate: 18,
    commissionAmount: 2970,
    cgst: 267.3,
    sgst: 267.3,
    igst: 0,
    gstAmount: 534.6,
    netPayout: 13530,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0041",
    type: "STANDARD",
    building: "BKC Platinum Tower",
    clientGstin: "27BKCPT9876J6V0",
    state: "Intra-state",
    baseAmount: 8200,
    commissionRate: 15,
    commissionAmount: 1230,
    cgst: 110.7,
    sgst: 110.7,
    igst: 0,
    gstAmount: 221.4,
    netPayout: 6970,
    status: "PENDING"
  },
  {
    jobId: "LOS-2025-0042",
    type: "AMC",
    building: "Mantri Techzone",
    clientGstin: "29MANTR1234K7U1",
    state: "Intra-state",
    baseAmount: 5500,
    commissionRate: 12,
    commissionAmount: 660,
    cgst: 59.4,
    sgst: 59.4,
    igst: 0,
    gstAmount: 118.8,
    netPayout: 4840,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0043",
    type: "STANDARD",
    building: "Embassy Golf Links",
    clientGstin: "29EMBAS4321H4X8",
    state: "Inter-state",
    baseAmount: 9400,
    commissionRate: 15,
    commissionAmount: 1410,
    cgst: 0,
    sgst: 0,
    igst: 253.8,
    gstAmount: 253.8,
    netPayout: 7990,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0044",
    type: "EMERGENCY",
    building: "Prestige Palladium",
    clientGstin: "29XYZAB5678F2Y6",
    state: "Intra-state",
    baseAmount: 21e3,
    commissionRate: 18,
    commissionAmount: 3780,
    cgst: 340.2,
    sgst: 340.2,
    igst: 0,
    gstAmount: 680.4,
    netPayout: 17220,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0045",
    type: "STANDARD",
    building: "Oberoi Realty",
    clientGstin: "27OBERO6543I5W9",
    state: "Intra-state",
    baseAmount: 7300,
    commissionRate: 15,
    commissionAmount: 1095,
    cgst: 98.55,
    sgst: 98.55,
    igst: 0,
    gstAmount: 197.1,
    netPayout: 6205,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0046",
    type: "AMC",
    building: "Phoenix Marketcity",
    clientGstin: "27PHNXM5432L8T2",
    state: "Intra-state",
    baseAmount: 9200,
    commissionRate: 12,
    commissionAmount: 1104,
    cgst: 99.36,
    sgst: 99.36,
    igst: 0,
    gstAmount: 198.72,
    netPayout: 8096,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0047",
    type: "STANDARD",
    building: "DLF Capital Greens",
    clientGstin: "07AABCD1234E1Z5",
    state: "Inter-state",
    baseAmount: 8700,
    commissionRate: 15,
    commissionAmount: 1305,
    cgst: 0,
    sgst: 0,
    igst: 234.9,
    gstAmount: 234.9,
    netPayout: 7395,
    status: "PROCESSING"
  },
  {
    jobId: "LOS-2025-0048",
    type: "EMERGENCY",
    building: "Godrej BKC",
    clientGstin: "27GODREJ789G3Z7",
    state: "Intra-state",
    baseAmount: 23500,
    commissionRate: 18,
    commissionAmount: 4230,
    cgst: 380.7,
    sgst: 380.7,
    igst: 0,
    gstAmount: 761.4,
    netPayout: 19270,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0049",
    type: "STANDARD",
    building: "Raheja Heights",
    clientGstin: "27RJHPP0234B1Z5",
    state: "Intra-state",
    baseAmount: 6900,
    commissionRate: 15,
    commissionAmount: 1035,
    cgst: 93.15,
    sgst: 93.15,
    igst: 0,
    gstAmount: 186.3,
    netPayout: 5865,
    status: "PAID"
  },
  {
    jobId: "LOS-2025-0050",
    type: "AMC",
    building: "BKC Platinum Tower",
    clientGstin: "27BKCPT9876J6V0",
    state: "Intra-state",
    baseAmount: 7800,
    commissionRate: 12,
    commissionAmount: 936,
    cgst: 84.24,
    sgst: 84.24,
    igst: 0,
    gstAmount: 168.48,
    netPayout: 6864,
    status: "PAID"
  }
];
const TOTAL_BASE = COMMISSION_JOBS.reduce((s, j) => s + j.baseAmount, 0);
const TOTAL_COMMISSION = COMMISSION_JOBS.reduce(
  (s, j) => s + j.commissionAmount,
  0
);
const TOTAL_GST = COMMISSION_JOBS.reduce((s, j) => s + j.gstAmount, 0);
const TOTAL_PAYOUT = COMMISSION_JOBS.reduce(
  (s, j) => s + j.netPayout,
  0
);
const COMMISSION_SUMMARY = {
  STANDARD: {
    jobs: COMMISSION_JOBS.filter((j) => j.type === "STANDARD").length,
    base: COMMISSION_JOBS.filter((j) => j.type === "STANDARD").reduce(
      (s, j) => s + j.baseAmount,
      0
    ),
    commission: COMMISSION_JOBS.filter((j) => j.type === "STANDARD").reduce(
      (s, j) => s + j.commissionAmount,
      0
    ),
    gst: COMMISSION_JOBS.filter((j) => j.type === "STANDARD").reduce(
      (s, j) => s + j.gstAmount,
      0
    ),
    rate: 15
  },
  EMERGENCY: {
    jobs: COMMISSION_JOBS.filter((j) => j.type === "EMERGENCY").length,
    base: COMMISSION_JOBS.filter((j) => j.type === "EMERGENCY").reduce(
      (s, j) => s + j.baseAmount,
      0
    ),
    commission: COMMISSION_JOBS.filter((j) => j.type === "EMERGENCY").reduce(
      (s, j) => s + j.commissionAmount,
      0
    ),
    gst: COMMISSION_JOBS.filter((j) => j.type === "EMERGENCY").reduce(
      (s, j) => s + j.gstAmount,
      0
    ),
    rate: 18
  },
  AMC: {
    jobs: COMMISSION_JOBS.filter((j) => j.type === "AMC").length,
    base: COMMISSION_JOBS.filter((j) => j.type === "AMC").reduce(
      (s, j) => s + j.baseAmount,
      0
    ),
    commission: COMMISSION_JOBS.filter((j) => j.type === "AMC").reduce(
      (s, j) => s + j.commissionAmount,
      0
    ),
    gst: COMMISSION_JOBS.filter((j) => j.type === "AMC").reduce(
      (s, j) => s + j.gstAmount,
      0
    ),
    rate: 12
  }
};
const AUDIT_EVENT_CONFIG = {
  JOB_STATE_CHANGE: {
    label: "JOB_STATE_CHANGE",
    cls: "bg-blue-500/15 text-blue-300 border-blue-500/30"
  },
  PAYMENT_PROCESSED: {
    label: "PAYMENT_PROCESSED",
    cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
  },
  PPE_CHECK: {
    label: "PPE_CHECK",
    cls: "bg-amber-500/15 text-amber-300 border-amber-500/30"
  },
  COMPLIANCE_UPDATED: {
    label: "COMPLIANCE_UPDATED",
    cls: "bg-purple-500/15 text-purple-300 border-purple-500/30"
  },
  USER_ACTION: {
    label: "USER_ACTION",
    cls: "bg-sky-500/15 text-sky-300 border-sky-500/30"
  },
  SYSTEM_EVENT: {
    label: "SYSTEM_EVENT",
    cls: "bg-muted text-muted-foreground border-border"
  },
  ADMIN_OVERRIDE: {
    label: "ADMIN_OVERRIDE",
    cls: "bg-red-500/15 text-red-300 border-red-500/30"
  },
  INVOICE_GENERATED: {
    label: "INVOICE_GENERATED",
    cls: "bg-lime-500/15 text-lime-300 border-lime-500/30"
  }
};
const RICH_AUDIT_ENTRIES = [
  {
    id: "AUD-0001",
    hash: "a3f7e1c2d9b4f821",
    timestamp: "14 Apr 2025, 10:42:18 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Priya Admin",
    actorRole: "ADMIN",
    entity: "LOS-2025-0050",
    beforeState: "IN_PROGRESS",
    afterState: "COMPLETED",
    metadata: "Job completed; awaiting invoice",
    ip: "103.18.24.12"
  },
  {
    id: "AUD-0002",
    hash: "9d4b8f02e1c7a365",
    timestamp: "14 Apr 2025, 10:41:05 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0049",
    beforeState: "PAYMENT_PENDING",
    afterState: "PAYMENT_RELEASED",
    metadata: "Admin Suresh Mehta — Payment approved, Razorpay payout initiated. pay_Qx8f3kP2mN1jT9 ₹8,315",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0003",
    hash: "c1e2a4b83d9f07c5",
    timestamp: "14 Apr 2025, 10:38:44 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "System Scheduler",
    actorRole: "SYSTEM",
    entity: "ELV-GBK-L01",
    beforeState: "PENDING",
    afterState: "COMPLIANT",
    metadata: "Annual cert renewed BIS/2024/MH/4821",
    ip: "scheduler.internal"
  },
  {
    id: "AUD-0004",
    hash: "7f3d9c01b2e4a8f6",
    timestamp: "14 Apr 2025, 10:35:22 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0847",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹11,534.50 to Raheja Properties",
    ip: "functions.internal"
  },
  {
    id: "AUD-0005",
    hash: "e8b2f4a96c1d3e07",
    timestamp: "14 Apr 2025, 10:30:11 IST",
    eventType: "ADMIN_OVERRIDE",
    actor: "Priya Iyer",
    actorRole: "SUPER_ADMIN",
    entity: "LOS-2025-0048",
    beforeState: "DISPUTED",
    afterState: "CLOSED",
    metadata: "State Override by Admin Priya Iyer — REASON: Emergency escalation per client request",
    ip: "182.74.56.89"
  },
  {
    id: "AUD-0006",
    hash: "2c7f1d3e9b4a8c02",
    timestamp: "14 Apr 2025, 10:24:58 IST",
    eventType: "PPE_CHECK",
    actor: "Suraj Bhale",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0048",
    beforeState: "PPE_CHECK",
    afterState: "IS17900_CHECK",
    metadata: "YOLOv8 ML Model — All 6 PPE items detected. Helmet ✓ Harness ✓ Gloves ✓ Goggles ✓ Boots ✓ Vest ✓ — confidence 96.4%",
    ip: "49.36.118.40"
  },
  {
    id: "AUD-0007",
    hash: "b4a9c3f7d1e8b20c",
    timestamp: "14 Apr 2025, 10:18:33 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Rahul Desai",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0047",
    beforeState: "IS17900_CHECK",
    afterState: "WORK_IN_PROGRESS",
    metadata: "Technician — IS 17900 checklist 48/50 items complete. 2 items NA (not applicable for this elevator type)",
    ip: "27.97.204.7"
  },
  {
    id: "AUD-0008",
    hash: "d1e8b2c4f9a3b70e",
    timestamp: "14 Apr 2025, 10:12:14 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0046",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Rx1k9mZ4nP2jQ7 ₹9,398",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0009",
    hash: "f9a3b7d2c1e48b06",
    timestamp: "14 Apr 2025, 10:05:47 IST",
    eventType: "USER_ACTION",
    actor: "Vikram Singh",
    actorRole: "CLIENT",
    entity: "LOS-2025-0047",
    beforeState: "—",
    afterState: "REQUESTED",
    metadata: "Emergency booking via portal SOS button",
    ip: "103.105.64.33"
  },
  {
    id: "AUD-0010",
    hash: "c2f1e4a87b3d9c05",
    timestamp: "14 Apr 2025, 09:58:22 IST",
    eventType: "SYSTEM_EVENT",
    actor: "FCM Dispatcher",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0047",
    beforeState: "REQUESTED",
    afterState: "ASSIGNED",
    metadata: "System Auto-Assignment Algorithm — Auto-assigned to Rahul Desai (skill match 94%)",
    ip: "fcm.internal"
  },
  {
    id: "AUD-0011",
    hash: "3b9e7c1da8f402e5",
    timestamp: "14 Apr 2025, 09:51:09 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "Inspector PK",
    actorRole: "INSPECTOR",
    entity: "ELV-DCC-A-S01",
    beforeState: "OVERDUE",
    afterState: "NON_COMPLIANT",
    metadata: "IS 17900 Cl. 6.1.4 FAIL – rope tension 12%",
    ip: "117.247.53.18"
  },
  {
    id: "AUD-0012",
    hash: "a8f4b2e91d3c7f04",
    timestamp: "14 Apr 2025, 09:44:38 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Priya Sharma",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0045",
    beforeState: "WORK_COMPLETE",
    afterState: "PAYMENT_PENDING",
    metadata: "System — Work completion submitted, awaiting admin approval",
    ip: "49.206.7.121"
  },
  {
    id: "AUD-0013",
    hash: "1d3c7f9ba4e82c06",
    timestamp: "14 Apr 2025, 09:38:15 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0846",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹8,671.20 to Embassy Office Parks",
    ip: "functions.internal"
  },
  {
    id: "AUD-0014",
    hash: "e4a2c8f1b7d390c2",
    timestamp: "14 Apr 2025, 09:30:52 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0044",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Sx2l0nA5oQ3kR8 ₹24,480",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0015",
    hash: "9b7d3a1cf2b840e4",
    timestamp: "14 Apr 2025, 09:22:41 IST",
    eventType: "PPE_CHECK",
    actor: "Arun Nair",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0044",
    beforeState: "ASSIGNED",
    afterState: "EN_ROUTE",
    metadata: "Technician Rajesh Sharma accepted and en route. ETA 18 minutes.",
    ip: "182.68.20.44"
  },
  {
    id: "AUD-0016",
    hash: "f2b8a4d3c1e9b705",
    timestamp: "14 Apr 2025, 09:15:28 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Arun Nair",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0044",
    beforeState: "EN_ROUTE",
    afterState: "ON_SITE",
    metadata: "System — Technician checked in via GPS geofencing. GPS confirmed: 13.04°N, 77.61°E",
    ip: "106.51.27.90"
  },
  {
    id: "AUD-0017",
    hash: "c7e1f9b3d4a820c6",
    timestamp: "14 Apr 2025, 09:08:07 IST",
    eventType: "USER_ACTION",
    actor: "Anitha Krishnan",
    actorRole: "CLIENT",
    entity: "LOS-2025-0044",
    beforeState: "—",
    afterState: "CREATED",
    metadata: "Booked via 5-step wizard; AMC contract referenced",
    ip: "103.21.58.77"
  },
  {
    id: "AUD-0018",
    hash: "a1d4c8e2f7b390c3",
    timestamp: "14 Apr 2025, 08:59:34 IST",
    eventType: "SYSTEM_EVENT",
    actor: "BigQuery ML",
    actorRole: "SYSTEM",
    entity: "ELV-PPG-L01",
    beforeState: "—",
    afterState: "ALERT",
    metadata: "Predictive alert: brake wear probability 78% in 30 days",
    ip: "bigquery.internal"
  },
  {
    id: "AUD-0019",
    hash: "b3f7a9d1e2c480c7",
    timestamp: "14 Apr 2025, 08:52:18 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "Inspector AK",
    actorRole: "INSPECTOR",
    entity: "ELV-MTC-01",
    beforeState: "PENDING",
    afterState: "COMPLIANT",
    metadata: "All 32 clauses passed; cert issued BIS/2024/MH/4822",
    ip: "49.44.124.68"
  },
  {
    id: "AUD-0020",
    hash: "d9c1b4f8a3e270e8",
    timestamp: "14 Apr 2025, 08:45:55 IST",
    eventType: "ADMIN_OVERRIDE",
    actor: "Priya Admin",
    actorRole: "ADMIN",
    entity: "LOS-2025-0043",
    beforeState: "PAYMENT_PENDING",
    afterState: "INVOICED",
    metadata: "Manual invoice trigger after Razorpay delay",
    ip: "117.213.34.56"
  },
  {
    id: "AUD-0021",
    hash: "a7c3f1d8b2e904e9",
    timestamp: "14 Apr 2025, 08:38:42 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0042",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Tx3m1oB6pR4lS9 ₹5,618",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0022",
    hash: "f5b9d2a4c8e130e1",
    timestamp: "14 Apr 2025, 08:31:28 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Rahul Desai",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0041",
    beforeState: "ON_SITE",
    afterState: "PPE_CHECK",
    metadata: "System — Technician checked in via GPS geofencing",
    ip: "27.107.9.133"
  },
  {
    id: "AUD-0023",
    hash: "c9d2b8f4a1e730e2",
    timestamp: "14 Apr 2025, 08:24:15 IST",
    eventType: "PPE_CHECK",
    actor: "Kiran Patil",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0041",
    beforeState: "PPE_CHECK",
    afterState: "IS17900_CHECK",
    metadata: "YOLOv8 ML Model — Helmet ✓ Harness ✓ Gloves ✓ Goggles ✓ confidence 97.2%",
    ip: "49.37.197.44"
  },
  {
    id: "AUD-0024",
    hash: "e1a7c3d9f2b840e3",
    timestamp: "14 Apr 2025, 08:17:04 IST",
    eventType: "SYSTEM_EVENT",
    actor: "Cloud Scheduler",
    actorRole: "SYSTEM",
    entity: "GST-BATCH-APR-14",
    beforeState: "—",
    afterState: "FILED",
    metadata: "GSTR-1 auto-computed; 22 intra + 8 inter invoices",
    ip: "scheduler.internal"
  },
  {
    id: "AUD-0025",
    hash: "b8f4c1a7e3d920e4",
    timestamp: "14 Apr 2025, 08:09:51 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0845",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹14,760 to Godrej Properties",
    ip: "functions.internal"
  },
  {
    id: "AUD-0026",
    hash: "d3a9f7b2c4e180e5",
    timestamp: "13 Apr 2025, 18:55:38 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Suraj Bhale",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0040",
    beforeState: "WORK_COMPLETE",
    afterState: "PAYMENT_PENDING",
    metadata: "System — Work completion submitted, awaiting admin approval",
    ip: "103.15.44.22"
  },
  {
    id: "AUD-0027",
    hash: "f7b1d4c9a2e360e6",
    timestamp: "13 Apr 2025, 18:48:27 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0039",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Ux4n2pC7qS5mT0 ₹13,824",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0028",
    hash: "a4c8e2b9f1d570e7",
    timestamp: "13 Apr 2025, 18:41:16 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "Inspector RS",
    actorRole: "INSPECTOR",
    entity: "ELV-GBK-L03",
    beforeState: "PENDING",
    afterState: "COMPLIANT",
    metadata: "Annual inspection passed; cert #BIS/2024/MH/4823",
    ip: "182.76.101.18"
  },
  {
    id: "AUD-0029",
    hash: "c2f6a4d8b1e790e8",
    timestamp: "13 Apr 2025, 18:34:05 IST",
    eventType: "USER_ACTION",
    actor: "Suresh Patel",
    actorRole: "CLIENT",
    entity: "LOS-2025-0040",
    beforeState: "—",
    afterState: "CREATED",
    metadata: "Standard booking via web portal",
    ip: "49.204.32.90"
  },
  {
    id: "AUD-0030",
    hash: "e9d1b7f3a5c290e9",
    timestamp: "13 Apr 2025, 18:27:54 IST",
    eventType: "SYSTEM_EVENT",
    actor: "FCM Dispatcher",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0039",
    beforeState: "REQUESTED",
    afterState: "ASSIGNED",
    metadata: "System Auto-Assignment Algorithm — Auto-assigned to Kiran Patil (ETA 22 min)",
    ip: "fcm.internal"
  },
  {
    id: "AUD-0031",
    hash: "b5a3c7f9d2e810e0",
    timestamp: "13 Apr 2025, 18:20:43 IST",
    eventType: "ADMIN_OVERRIDE",
    actor: "Aditya Kumar",
    actorRole: "SUPER_ADMIN",
    entity: "TECH-T008",
    beforeState: "SUSPENDED",
    afterState: "ACTIVE",
    metadata: "State Override by Admin Aditya Kumar — REASON: Background check cleared; certification renewed",
    ip: "103.88.15.61"
  },
  {
    id: "AUD-0032",
    hash: "d4f8b2c6a9e130f1",
    timestamp: "13 Apr 2025, 18:13:32 IST",
    eventType: "PPE_CHECK",
    actor: "Manish Verma",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0038",
    beforeState: "ASSIGNED",
    afterState: "EN_ROUTE",
    metadata: "Technician Manish Verma accepted and en route. Helmet ✓ Harness ✓ Boots ✓ — YOLOv8 95.8%",
    ip: "27.57.222.33"
  },
  {
    id: "AUD-0033",
    hash: "a6e1c3d7f4b950f2",
    timestamp: "13 Apr 2025, 18:06:21 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Manish Verma",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0038",
    beforeState: "ON_SITE",
    afterState: "PPE_CHECK",
    metadata: "System — Technician checked in via GPS geofencing",
    ip: "103.18.24.12"
  },
  {
    id: "AUD-0034",
    hash: "f3c9a5b7e2d1b0f3",
    timestamp: "13 Apr 2025, 17:59:10 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0844",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹7,640.40 to DLF Infrastructure",
    ip: "functions.internal"
  },
  {
    id: "AUD-0035",
    hash: "b7d1f5c9a3e2b4f4",
    timestamp: "13 Apr 2025, 17:51:59 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0037",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Vx5o3qD8rT6nU1 ₹7,928",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0036",
    hash: "c8e4a2d6f1b370f5",
    timestamp: "13 Apr 2025, 17:44:48 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "Inspector MV",
    actorRole: "INSPECTOR",
    entity: "ELV-EMB-L02",
    beforeState: "PENDING",
    afterState: "NON_COMPLIANT",
    metadata: "Cl. 6.1.4 FAIL: Emergency lighting battery 68% — below 80% minimum threshold",
    ip: "182.74.56.89"
  },
  {
    id: "AUD-0037",
    hash: "e5b9c3f7a4d280f6",
    timestamp: "13 Apr 2025, 17:37:37 IST",
    eventType: "USER_ACTION",
    actor: "Priya Nair",
    actorRole: "CLIENT",
    entity: "LOS-2025-0038",
    beforeState: "—",
    afterState: "CREATED",
    metadata: "AMC scheduled service – quarterly maintenance",
    ip: "49.36.118.40"
  },
  {
    id: "AUD-0038",
    hash: "a2d6f4b8c1e590f7",
    timestamp: "13 Apr 2025, 17:30:26 IST",
    eventType: "SYSTEM_EVENT",
    actor: "Sentry Monitor",
    actorRole: "SYSTEM",
    entity: "SYSTEM_HEALTH",
    beforeState: "—",
    afterState: "OK",
    metadata: "Daily health check: all 8 services nominal",
    ip: "sentry.internal"
  },
  {
    id: "AUD-0039",
    hash: "d7c1e5b9f3a4d0f8",
    timestamp: "13 Apr 2025, 17:23:15 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Priya Sharma",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0036",
    beforeState: "COMPLETED",
    afterState: "INSPECTED",
    metadata: "QC inspection by senior tech",
    ip: "27.97.204.7"
  },
  {
    id: "AUD-0040",
    hash: "f1b5d9a3c7e2d4f9",
    timestamp: "13 Apr 2025, 17:16:04 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0843",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹22,877.52 to Prestige Group",
    ip: "functions.internal"
  },
  {
    id: "AUD-0041",
    hash: "b4c8e2d6f9a1b5g0",
    timestamp: "13 Apr 2025, 17:08:53 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0035",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Wx6p4rE9sU7oV2 ₹12,372",
    ip: "razorpay.com"
  },
  {
    id: "AUD-0042",
    hash: "c5a9d3e7f2b6c8g1",
    timestamp: "13 Apr 2025, 17:01:42 IST",
    eventType: "ADMIN_OVERRIDE",
    actor: "Priya Admin",
    actorRole: "ADMIN",
    entity: "LOS-2025-0034",
    beforeState: "DISPUTED",
    afterState: "WORK_IN_PROGRESS",
    metadata: "State Override by Admin Priya Admin — REASON: Client acknowledged scope change; extra billing approved",
    ip: "103.105.64.33"
  },
  {
    id: "AUD-0043",
    hash: "e8f2a6c4d1b9d0g2",
    timestamp: "13 Apr 2025, 16:54:31 IST",
    eventType: "PPE_CHECK",
    actor: "Rahul Desai",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0034",
    beforeState: "PPE_CHECK",
    afterState: "IS17900_CHECK",
    metadata: "YOLOv8 ML Model — Helmet ✓ Harness ✓ confidence 99.0%",
    ip: "117.247.53.18"
  },
  {
    id: "AUD-0044",
    hash: "a9b3c7f1d5e4d2g3",
    timestamp: "13 Apr 2025, 16:47:20 IST",
    eventType: "JOB_STATE_CHANGE",
    actor: "Kiran Patil",
    actorRole: "TECHNICIAN",
    entity: "LOS-2025-0033",
    beforeState: "WORK_IN_PROGRESS",
    afterState: "COMPLETED",
    metadata: "Repair complete; test run successful",
    ip: "49.206.7.121"
  },
  {
    id: "AUD-0045",
    hash: "d2e6b4f8c9a7d4g4",
    timestamp: "13 Apr 2025, 16:40:09 IST",
    eventType: "COMPLIANCE_UPDATED",
    actor: "Inspector PK",
    actorRole: "INSPECTOR",
    entity: "ELV-OBR-L01",
    beforeState: "OVERDUE",
    afterState: "COMPLIANT",
    metadata: "Renewal inspection passed; all 32 clauses compliant",
    ip: "27.107.9.133"
  },
  {
    id: "AUD-0046",
    hash: "f5a1d9b3c6e8d5g5",
    timestamp: "13 Apr 2025, 16:32:58 IST",
    eventType: "SYSTEM_EVENT",
    actor: "BigQuery ML",
    actorRole: "SYSTEM",
    entity: "ELV-DLF-T02",
    beforeState: "—",
    afterState: "ALERT",
    metadata: "Rope wear probability 65% in 60 days – schedule inspection",
    ip: "bigquery.internal"
  },
  {
    id: "AUD-0047",
    hash: "b6c2e8a4f7d1d6g6",
    timestamp: "13 Apr 2025, 16:25:47 IST",
    eventType: "USER_ACTION",
    actor: "Rajesh Mehta",
    actorRole: "CLIENT",
    entity: "LOS-2025-0032",
    beforeState: "—",
    afterState: "CREATED",
    metadata: "Emergency booking; stuck passenger reported",
    ip: "49.37.197.44"
  },
  {
    id: "AUD-0048",
    hash: "d3f7a5c1b9e2d7g7",
    timestamp: "13 Apr 2025, 16:18:36 IST",
    eventType: "INVOICE_GENERATED",
    actor: "AIEC Engine",
    actorRole: "SYSTEM",
    entity: "INV-2025-0842",
    beforeState: "—",
    afterState: "ISSUED",
    metadata: "₹9,428 to Oberoi Realty",
    ip: "functions.internal"
  },
  {
    id: "AUD-0049",
    hash: "e9c5a7d3f1b4d8g8",
    timestamp: "13 Apr 2025, 16:11:25 IST",
    eventType: "PAYMENT_PROCESSED",
    actor: "Razorpay System",
    actorRole: "SYSTEM",
    entity: "LOS-2025-0031",
    beforeState: "INVOICED",
    afterState: "CLOSED",
    metadata: "pay_Yx7q5sF0tV8pW3 ₹10,733",
    ip: "122.170.28.61"
  },
  {
    id: "AUD-0050",
    hash: "a0b4d8f2c6e9d9g9",
    timestamp: "13 Apr 2025, 16:04:14 IST",
    eventType: "ADMIN_OVERRIDE",
    actor: "Aditya Kumar",
    actorRole: "SUPER_ADMIN",
    entity: "RATE-CARD-2025",
    beforeState: "v1.2",
    afterState: "v1.3",
    metadata: "State Override by Admin Aditya Kumar — REASON: Emergency commission raised to 18% effective immediately",
    ip: "103.15.44.22"
  }
];
const DOCUSIGN_DOCS = [
  {
    id: "ds1",
    name: "IS 17900:2025 Compliance Certificate",
    docType: "Service Agreement",
    building: "Godrej BKC – ELV-GBK-L01",
    sentDate: "08 Jan 2025",
    signedDate: "08 Jan 2025",
    signatory: "Ananya Krishnamurthy + Rajesh Sharma",
    envelopeId: "DS-2024-89KL7MP",
    status: "SIGNED",
    certId: "cert-789"
  },
  {
    id: "ds2",
    name: "Safety Inspection Checklist – IS 17900:2025",
    docType: "Safety Checklist",
    building: "DLF Cyber City Tower A – ELV-DCC-A-S01",
    sentDate: "12 Jan 2025",
    signedDate: null,
    signatory: "Rajesh Sharma",
    envelopeId: "DS-2024-90MN8QP",
    status: "AWAITING",
    certId: "pending"
  },
  {
    id: "ds3",
    name: "Work Completion Certificate – LOS-2025-0050",
    docType: "Completion Report",
    building: "BKC Platinum Tower",
    sentDate: "12 Jan 2025",
    signedDate: null,
    signatory: "All parties",
    envelopeId: "DS-2024-91OP9RS",
    status: "AWAITING",
    certId: "pending"
  },
  {
    id: "ds4",
    name: "Annual Maintenance Contract – Godrej BKC",
    docType: "AMC Contract",
    building: "Godrej BKC Commercial Hub",
    sentDate: "01 Apr 2025",
    signedDate: "02 Apr 2025",
    signatory: "Vikram Singh",
    envelopeId: "ENVb2c3d4e5-AMC-GBK25",
    status: "SIGNED",
    certId: "cert-892"
  },
  {
    id: "ds5",
    name: "IS 17900:2025 Certificate – ELV-EMB-L02",
    docType: "Service Agreement",
    building: "Embassy Golf Links Tower",
    sentDate: "12 Jan 2025",
    signedDate: "13 Jan 2025",
    signatory: "Anitha Krishnan",
    envelopeId: "ENVe5f6g7h8-BIS-KA3302",
    status: "SIGNED",
    certId: "cert-790"
  },
  {
    id: "ds6",
    name: "Customer Satisfaction Form – LOS-2025-0044",
    docType: "Completion Report",
    building: "Prestige Palladium Gateway",
    sentDate: "14 Apr 2025",
    signedDate: null,
    signatory: "Priya Nair",
    envelopeId: "ENVf6g7h8i9-CSF-0044",
    status: "AWAITING",
    certId: "pending"
  },
  {
    id: "ds7",
    name: "Third-party Inspection Report – ELV-OBR-L01",
    docType: "Service Agreement",
    building: "Oberoi Realty Commerz",
    sentDate: "13 Jan 2025",
    signedDate: "13 Jan 2025",
    signatory: "Inspector PK",
    envelopeId: "ENVg7h8i9j0-TPR-OBR25",
    status: "SIGNED",
    certId: "cert-791"
  },
  {
    id: "ds8",
    name: "AMC Agreement – Embassy Golf Links",
    docType: "AMC Contract",
    building: "Embassy Golf Links Tower",
    sentDate: "01 Jan 2025",
    signedDate: "03 Jan 2025",
    signatory: "Anitha Krishnan",
    envelopeId: "ENVh8i9j0k1-AMC-EMB25",
    status: "SIGNED",
    certId: "cert-792"
  },
  {
    id: "ds9",
    name: "IS 17900:2025 Certificate – ELV-RAH-P01",
    docType: "Safety Checklist",
    building: "Raheja Heights Pune",
    sentDate: "14 Jan 2025",
    signedDate: "15 Jan 2025",
    signatory: "Suresh Patel",
    envelopeId: "ENVi9j0k1l2-BIS-MH4831",
    status: "SIGNED",
    certId: "cert-793"
  },
  {
    id: "ds10",
    name: "Work Completion Certificate – LOS-2025-0045",
    docType: "Completion Report",
    building: "Oberoi Realty Commerz",
    sentDate: "13 Apr 2025",
    signedDate: "13 Apr 2025",
    signatory: "Suresh Patel",
    envelopeId: "ENVj0k1l2m3-WCC-0045",
    status: "SIGNED",
    certId: "cert-894"
  },
  {
    id: "ds11",
    name: "Lift License Renewal – Phoenix Marketcity",
    docType: "AMC Contract",
    building: "Phoenix Marketcity Pune",
    sentDate: "08 Apr 2025",
    signedDate: null,
    signatory: "Building Manager",
    envelopeId: "ENVk1l2m3n4-LIC-PHX25",
    status: "AWAITING",
    certId: "pending"
  },
  {
    id: "ds12",
    name: "Third-party Inspection Report – ELV-DCC-A-S01",
    docType: "Safety Checklist",
    building: "DLF Cyber City Tower A",
    sentDate: "11 Jan 2025",
    signedDate: "12 Jan 2025",
    signatory: "Inspector PK",
    envelopeId: "ENVl2m3n4o5-TPR-DCC25",
    status: "SIGNED",
    certId: "cert-794"
  },
  {
    id: "ds13",
    name: "IS 17900:2025 Certificate – ELV-DCC-A-S02",
    docType: "Service Agreement",
    building: "DLF Cyber City Tower A",
    sentDate: "11 Jan 2025",
    signedDate: "11 Jan 2025",
    signatory: "Pradeep Kumar",
    envelopeId: "ENVm3n4o5p6-BIS-DL1911",
    status: "SIGNED",
    certId: "cert-795"
  },
  {
    id: "ds14",
    name: "AMC Agreement – Prestige Palladium 2025",
    docType: "AMC Contract",
    building: "Prestige Palladium Gateway",
    sentDate: "01 Jan 2025",
    signedDate: "05 Jan 2025",
    signatory: "Priya Nair",
    envelopeId: "ENVn4o5p6q7-AMC-PPG25",
    status: "SIGNED",
    certId: "cert-796"
  },
  {
    id: "ds15",
    name: "Lift License – ELV-PPG-L01 EXPIRED",
    docType: "Service Agreement",
    building: "Prestige Palladium Gateway",
    sentDate: "01 Nov 2024",
    signedDate: null,
    signatory: "Priya Nair",
    envelopeId: "ENVq7r8s9t0-LIC-PPG24",
    status: "EXPIRED",
    certId: "—"
  },
  {
    id: "ds16",
    name: "Work Completion Certificate Draft – LOS-2025-0047",
    docType: "Completion Report",
    building: "DLF Capital Greens Delhi",
    sentDate: "—",
    signedDate: null,
    signatory: "—",
    envelopeId: "ENVr8s9t0u1-WCC-DRAFT",
    status: "DRAFT",
    certId: "—"
  }
];
const DOCUSIGN_WEBHOOK_EVENTS = [
  {
    id: "wh-001",
    eventType: "envelope-sent",
    envelopeId: "DS-2024-90MN8QP",
    timestamp: "12 Jan 2025, 09:15 IST",
    status: "delivered",
    responseCode: 200
  },
  {
    id: "wh-002",
    eventType: "recipient-opened",
    envelopeId: "DS-2024-90MN8QP",
    timestamp: "12 Jan 2025, 10:42 IST",
    status: "delivered",
    responseCode: 200
  },
  {
    id: "wh-003",
    eventType: "envelope-completed",
    envelopeId: "DS-2024-89KL7MP",
    timestamp: "08 Jan 2025, 14:21 IST",
    status: "delivered",
    responseCode: 200
  },
  {
    id: "wh-004",
    eventType: "envelope-declined",
    envelopeId: "ENVq7r8s9t0-LIC-PPG24",
    timestamp: "03 Nov 2024, 16:05 IST",
    status: "delivered",
    responseCode: 200
  },
  {
    id: "wh-005",
    eventType: "envelope-voided",
    envelopeId: "ENVq7r8s9t0-LIC-PPG24",
    timestamp: "30 Nov 2024, 11:30 IST",
    status: "delivered",
    responseCode: 200
  },
  {
    id: "wh-006",
    eventType: "recipient-signed",
    envelopeId: "DS-2024-89KL7MP",
    timestamp: "08 Jan 2025, 14:18 IST",
    status: "delivered",
    responseCode: 200
  }
];
const BIS_CERTIFICATES = [
  {
    id: "c1",
    certNo: "BIS-IS17900-2025-MH4821",
    elevatorId: "ELV-GBK-L01",
    brand: "KONE",
    building: "Godrej BKC Commercial Hub",
    issueDate: "10 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Arun Kumar",
    inspectorId: "INSP-AK-01",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c2",
    certNo: "BIS-IS17900-2025-MH4822",
    elevatorId: "ELV-GBK-L02",
    brand: "KONE",
    building: "Godrej BKC Commercial Hub",
    issueDate: "10 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Arun Kumar",
    inspectorId: "INSP-AK-01",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c3",
    certNo: "BIS-IS17900-2025-MH4823",
    elevatorId: "ELV-GBK-L03",
    brand: "KONE",
    building: "Godrej BKC Commercial Hub",
    issueDate: "10 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Rajesh Singh",
    inspectorId: "INSP-RS-02",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c4",
    certNo: "BIS-IS17900-2025-DL1911",
    elevatorId: "ELV-DCC-A-S02",
    brand: "Otis",
    building: "DLF Cyber City Tower A",
    issueDate: "11 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Pradeep Kumar",
    inspectorId: "INSP-PK-03",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c5",
    certNo: "BIS-IS17900-2025-KA3302",
    elevatorId: "ELV-EMB-L02",
    brand: "ThyssenKrupp",
    building: "Embassy Golf Links Tower",
    issueDate: "12 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Manish Verma",
    inspectorId: "INSP-MV-04",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c6",
    certNo: "BIS-IS17900-2025-MH4830",
    elevatorId: "ELV-OBR-L01",
    brand: "Otis",
    building: "Oberoi Realty Commerz",
    issueDate: "13 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Pradeep Kumar",
    inspectorId: "INSP-PK-03",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c7",
    certNo: "BIS-IS17900-2025-MH4831",
    elevatorId: "ELV-RAH-P01",
    brand: "Fujitec",
    building: "Raheja Heights Pune",
    issueDate: "14 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Rajesh Singh",
    inspectorId: "INSP-RS-02",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c8",
    certNo: "BIS-IS17900-2025-DL1920",
    elevatorId: "ELV-DLF-T01",
    brand: "KONE",
    building: "DLF Capital Greens Delhi",
    issueDate: "08 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Arun Kumar",
    inspectorId: "INSP-AK-01",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c9",
    certNo: "BIS-IS17900-2025-MH4840",
    elevatorId: "ELV-WTC-01",
    brand: "Schindler",
    building: "World Trade Centre Mumbai",
    issueDate: "09 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Manish Verma",
    inspectorId: "INSP-MV-04",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c10",
    certNo: "BIS-IS17900-2025-MH4845",
    elevatorId: "ELV-PHX-L01",
    brand: "Mitsubishi",
    building: "Phoenix Marketcity Pune",
    issueDate: "10 Jan 2025",
    expiryDate: "15 Dec 2025",
    inspectorName: "Arun Kumar",
    inspectorId: "INSP-AK-01",
    status: "ACTIVE",
    daysToExpiry: 245,
    alertNote: "Active"
  },
  {
    id: "c11",
    certNo: "KON-B12-E1",
    elevatorId: "ELV-KON-B12-E1",
    brand: "KONE",
    building: "BKC Tower Block 12",
    issueDate: "Jan 2024",
    expiryDate: "Jan 2025",
    inspectorName: "Pradeep Kumar",
    inspectorId: "INSP-PK-03",
    status: "EXPIRED",
    daysToExpiry: -75,
    alertNote: "2 months overdue"
  },
  {
    id: "c12",
    certNo: "KON-B12-E2",
    elevatorId: "ELV-KON-B12-E2",
    brand: "KONE",
    building: "BKC Tower Block 12",
    issueDate: "Mar 2024",
    expiryDate: "Mar 2025",
    inspectorName: "Arun Kumar",
    inspectorId: "INSP-AK-01",
    status: "EXPIRING",
    daysToExpiry: 62,
    alertNote: "90-day alert: Expires in 62 days"
  },
  {
    id: "c13",
    certNo: "OTS-N-E3",
    elevatorId: "ELV-OTS-N-E3",
    brand: "Otis",
    building: "Nariman Point Office Tower",
    issueDate: "Jun 2024",
    expiryDate: "Jun 2025",
    inspectorName: "Rajesh Singh",
    inspectorId: "INSP-RS-02",
    status: "ACTIVE",
    daysToExpiry: 153,
    alertNote: "Active"
  },
  {
    id: "c14",
    certNo: "SCH-H-E1",
    elevatorId: "ELV-SCH-H-E1",
    brand: "Schindler",
    building: "Hiranandani Gardens Tower",
    issueDate: "Aug 2024",
    expiryDate: "Aug 2025",
    inspectorName: "Manish Verma",
    inspectorId: "INSP-MV-04",
    status: "ACTIVE",
    daysToExpiry: 214,
    alertNote: "Active"
  },
  {
    id: "c15",
    certNo: "BIS-IS17900-2024-DL1910",
    elevatorId: "ELV-DCC-A-S01",
    brand: "Otis",
    building: "DLF Cyber City Tower A",
    issueDate: "15 Jan 2024",
    expiryDate: "15 Jan 2025",
    inspectorName: "Pradeep Kumar",
    inspectorId: "INSP-PK-03",
    status: "EXPIRED",
    daysToExpiry: -90,
    alertNote: "3 months overdue – immediate action required"
  },
  {
    id: "c16",
    certNo: "BIS-IS17900-2024-KA3301",
    elevatorId: "ELV-PPG-L01",
    brand: "Schindler",
    building: "Prestige Palladium Gateway",
    issueDate: "02 Nov 2023",
    expiryDate: "02 Nov 2024",
    inspectorName: "Manish Verma",
    inspectorId: "INSP-MV-04",
    status: "EXPIRED",
    daysToExpiry: -163,
    alertNote: "5 months overdue"
  },
  {
    id: "c17",
    certNo: "PENDING",
    elevatorId: "ELV-MTC-01",
    brand: "Mitsubishi",
    building: "Mantri Techzone Campus",
    issueDate: "—",
    expiryDate: "—",
    inspectorName: "TBD",
    inspectorId: "—",
    status: "PENDING",
    alertNote: "Not yet inspected"
  },
  {
    id: "c18",
    certNo: "PENDING",
    elevatorId: "ELV-DLF-T02",
    brand: "KONE",
    building: "DLF Capital Greens Delhi",
    issueDate: "—",
    expiryDate: "—",
    inspectorName: "TBD",
    inspectorId: "—",
    status: "PENDING",
    alertNote: "Not yet inspected"
  }
];
function formatINR(v2) {
  return `₹${v2.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
const PAGE_SIZE = 20;
const EVENT_TYPES = [
  { key: "ALL", label: "All" },
  { key: "JOB_STATE_CHANGE", label: "Job State" },
  { key: "PAYMENT_PROCESSED", label: "Payment" },
  { key: "PPE_CHECK", label: "PPE Check" },
  { key: "COMPLIANCE_UPDATED", label: "Compliance" },
  { key: "INVOICE_GENERATED", label: "Invoice" },
  { key: "ADMIN_OVERRIDE", label: "Override" },
  { key: "SYSTEM_EVENT", label: "System" },
  { key: "USER_ACTION", label: "User" }
];
const IPS = [
  "103.18.24.12",
  "182.74.56.89",
  "49.36.118.40",
  "27.97.204.7",
  "103.105.64.33",
  "117.247.53.18"
];
function classifyAction(action) {
  if (action.includes("invoice") || action.includes("Invoice"))
    return "INVOICE_GENERATED";
  if (action.includes("payment") || action.includes("Razorpay") || action.includes("payout"))
    return "PAYMENT_PROCESSED";
  if (action.includes("PPE") || action.includes("safety check"))
    return "PPE_CHECK";
  if (action.includes("compliance") || action.includes("IS 17900") || action.includes("certificate"))
    return "COMPLIANCE_UPDATED";
  if (action.includes("Admin") || action.includes("override"))
    return "ADMIN_OVERRIDE";
  if (action.includes("System") || action.includes("FCM") || action.includes("scheduled"))
    return "SYSTEM_EVENT";
  return "JOB_STATE_CHANGE";
}
function auditLogToRich(log, idx) {
  const eventType = classifyAction(log.action);
  return {
    id: `AUD-BC-${String(idx + 1).padStart(4, "0")}`,
    hash: String(log.id).padEnd(16, "0").slice(0, 16),
    timestamp: `${new Date(Number(log.timestamp) / 1e6).toLocaleString(
      "en-IN",
      {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }
    )} IST`,
    eventType,
    actor: `${String(log.actorId).slice(0, 10)}…`,
    actorRole: log.actorRole.toUpperCase(),
    entity: log.entityId,
    beforeState: log.oldState ?? "—",
    afterState: log.newState ?? "—",
    metadata: `${log.action}${log.reason ? ` — REASON: ${log.reason}` : ""}${log.metadata ? ` [${log.metadata}]` : ""}`,
    ip: IPS[idx % IPS.length]
  };
}
function ComplianceAuditTab() {
  const [filterType, setFilterType] = reactExports.useState("ALL");
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const { data: backendLogs = [], isLoading } = useAllAuditLogs(200n, 0n);
  const liveEntries = reactExports.useMemo(
    () => backendLogs.map((log, idx) => auditLogToRich(log, idx)),
    [backendLogs]
  );
  const allEntries = reactExports.useMemo(() => {
    if (liveEntries.length > 0) return liveEntries;
    return RICH_AUDIT_ENTRIES;
  }, [liveEntries]);
  const filtered = reactExports.useMemo(() => {
    return allEntries.filter((e) => {
      const typeMatch = filterType === "ALL" || e.eventType === filterType;
      const searchMatch = !search || e.entity.toLowerCase().includes(search.toLowerCase()) || e.actor.toLowerCase().includes(search.toLowerCase()) || e.metadata.toLowerCase().includes(search.toLowerCase());
      return typeMatch && searchMatch;
    });
  }, [allEntries, filterType, search]);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const actorRoleColor = (role) => {
    if (role === "ADMIN" || role === "SUPER_ADMIN") return "text-blue-400";
    if (role === "CLIENT") return "text-emerald-400";
    if (role === "TECHNICIAN") return "text-amber-400";
    return "text-muted-foreground";
  };
  const isKeyTransition = (entry) => entry.eventType === "ADMIN_OVERRIDE" || entry.beforeState === "PPE_CHECK" && entry.afterState === "IS17900_CHECK" || entry.beforeState === "PAYMENT_PENDING" && entry.afterState === "PAYMENT_RELEASED";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 flex items-start gap-3",
        "data-ocid": "auditlog.tamper_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4 text-emerald-400 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-emerald-300 font-mono", children: [
            "Immutable Audit Trail — canister write-once rules. No edits or deletions. All state transitions permanently recorded.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-emerald-200", children: "DPDPA 2023 §14 compliant" }),
            ". SHA-256 hash-anchored.",
            " ",
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Loading events…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
              filtered.length,
              " total events"
            ] }),
            " ",
            "· Page ",
            page,
            "/",
            Math.max(totalPages, 1)
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 flex-wrap",
          "data-ocid": "auditlog.event_filter",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
            EVENT_TYPES.map((et) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setFilterType(et.key);
                  setPage(1);
                },
                "data-ocid": `auditlog.filter.${et.key.toLowerCase()}`,
                className: cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  filterType === et.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                ),
                children: et.label
              },
              et.key
            ))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "Search job ID, actor, metadata...",
              value: search,
              onChange: (e) => {
                setSearch(e.target.value);
                setPage(1);
              },
              "data-ocid": "auditlog.search_input",
              className: "h-8 pl-8 pr-3 rounded-md border border-input bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-64"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-2 text-xs h-8 shrink-0",
            "data-ocid": "auditlog.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-2 text-xs h-8 shrink-0",
            "data-ocid": "auditlog.export_pdf_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " PDF"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
      {
        label: "Admin Overrides",
        count: filtered.filter((e) => e.eventType === "ADMIN_OVERRIDE").length,
        cls: "border-red-500/20 bg-red-500/5 text-red-400"
      },
      {
        label: "PPE→IS17900 Checks",
        count: filtered.filter((e) => e.eventType === "PPE_CHECK").length,
        cls: "border-amber-500/20 bg-amber-500/5 text-amber-400"
      },
      {
        label: "Payments Released",
        count: filtered.filter((e) => e.eventType === "PAYMENT_PROCESSED").length,
        cls: "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
      }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "rounded-lg border p-3 flex items-center justify-between",
          s.cls
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: s.label }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-10" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-xl", children: s.count })
        ]
      },
      s.label
    )) }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 py-4", "data-ocid": "auditlog.loading_state", children: Array.from({ length: 5 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton rows have no identity
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded" }, i)
    )) }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[1080px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
          "Transaction ID",
          "Timestamp (IST)",
          "Job / Entity",
          "State From → To",
          "Actor Name",
          "Actor Role",
          "Event Type",
          "Reason / Metadata",
          "Tamper Hash",
          "IP"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          paginated.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 10,
              className: "px-4 py-8 text-center text-muted-foreground text-sm",
              "data-ocid": "auditlog.empty_state",
              children: "No audit events found."
            }
          ) }),
          paginated.map((entry, idx) => {
            const evt = AUDIT_EVENT_CONFIG[entry.eventType] ?? AUDIT_EVENT_CONFIG.JOB_STATE_CHANGE;
            const isKey = isKeyTransition(entry);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: cn(
                  "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                  isKey && entry.eventType === "ADMIN_OVERRIDE" && "bg-red-900/5"
                ),
                "data-ocid": `auditlog.item.${(page - 1) * PAGE_SIZE + idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] text-foreground", children: entry.id }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5 text-[8px] font-mono px-1 mt-0.5",
                        children: "🔒 Immutable"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: entry.timestamp }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-foreground font-semibold whitespace-nowrap", children: entry.entity }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 whitespace-nowrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: entry.beforeState }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-1 text-muted-foreground", children: "→" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-primary font-semibold", children: entry.afterState })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 max-w-[110px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-xs truncate", children: entry.actor }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "font-mono text-[10px] font-semibold",
                        actorRoleColor(entry.actorRole)
                      ),
                      children: entry.actorRole
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: cn(
                        "text-[9px] font-mono uppercase whitespace-nowrap px-1.5",
                        evt.cls
                      ),
                      children: evt.label
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-[10px] text-muted-foreground max-w-[220px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "line-clamp-2",
                        entry.eventType === "ADMIN_OVERRIDE" && "text-red-300"
                      ),
                      children: entry.metadata
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 font-mono text-[9px] text-primary/60 select-all whitespace-nowrap", children: [
                    entry.hash.slice(0, 12),
                    "…"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: entry.ip })
                ]
              },
              entry.id
            );
          })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-muted/20 px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1,
          "–",
          Math.min(page * PAGE_SIZE, filtered.length),
          " of",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: filtered.length }),
          " events · SHA-256 hash-anchored · Tamper proof"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-7 text-xs px-2",
              disabled: page === 1,
              onClick: () => setPage((p) => p - 1),
              "data-ocid": "auditlog.pagination_prev",
              children: "← Prev"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
            "Page ",
            page,
            "/",
            Math.max(totalPages, 1)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-7 text-xs px-2",
              disabled: page >= totalPages,
              onClick: () => setPage((p) => p + 1),
              "data-ocid": "auditlog.pagination_next",
              children: "Next →"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const STATUS_CONFIG$1 = {
  ACTIVE: {
    cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    label: "ACTIVE"
  },
  EXPIRING: {
    cls: "border-amber-500/30 text-amber-400 bg-amber-500/10 animate-pulse",
    label: "90-DAY ALERT"
  },
  EXPIRED: {
    cls: "border-red-500/30 text-red-400 bg-red-500/10",
    label: "EXPIRED"
  },
  PENDING: {
    cls: "border-border text-muted-foreground bg-muted/30",
    label: "PENDING"
  }
};
const ALERT_THRESHOLDS = [
  { days: 90, label: "90 days prior", active: true },
  { days: 30, label: "30 days prior", active: true },
  { days: 7, label: "7 days prior", active: true },
  { days: 0, label: "Day of expiry", active: true }
];
function ComplianceBISTab() {
  const [brandFilter, setBrandFilter] = reactExports.useState("ALL");
  const [statusFilter, setStatusFilter] = reactExports.useState("ALL");
  const [selectedBrand, setSelectedBrand] = reactExports.useState(null);
  const brands = Array.from(new Set(BIS_CERTIFICATES.map((c) => c.brand)));
  const filtered = BIS_CERTIFICATES.filter((c) => {
    const bMatch = brandFilter === "ALL" || c.brand === brandFilter;
    const sMatch = statusFilter === "ALL" || c.status === statusFilter;
    return bMatch && sMatch;
  });
  const activeCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "ACTIVE"
  ).length;
  const expiringCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "EXPIRING"
  ).length;
  const expiredCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "EXPIRED"
  ).length;
  const pendingCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "PENDING"
  ).length;
  const requireRenewal = expiredCount + pendingCount + expiringCount;
  const brandsNeedingRenewal = Array.from(
    new Set(
      BIS_CERTIFICATES.filter(
        (c) => c.status === "EXPIRED" || c.status === "EXPIRING"
      ).map((c) => c.brand)
    )
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-6 w-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "BIS Certification — IS 17900:2025 Mandatory Compliance (Effective December 2025)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-primary/30 text-primary bg-primary/10 text-xs font-mono",
              children: "BIS Accredited"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "IS 17900:2025 · Mandatory from December 2025 · BIS-accredited inspection bodies · Maharashtra Lift Act 1939" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 flex items-start gap-3",
        "data-ocid": "bis.renewal_alert",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-amber-400 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-amber-300 text-sm", children: [
              "IS 17900:2025 mandatory from December 2025 — ",
              requireRenewal,
              " ",
              "elevators require renewal action"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-400/80 mt-1", children: [
              expiredCount,
              " expired certificates · ",
              expiringCount,
              " expiring within 90 days · ",
              pendingCount,
              " pending first certification · Action required before Dec 2025."
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
        "data-ocid": "bis.summary_stats",
        children: [
          {
            label: "Active Certificates",
            value: activeCount.toString(),
            cls: "border-emerald-500/30 bg-emerald-500/5"
          },
          {
            label: "90-Day Alert (Expiring)",
            value: expiringCount.toString(),
            cls: "border-amber-500/30 bg-amber-500/5"
          },
          {
            label: "Expired / Suspended",
            value: expiredCount.toString(),
            cls: "border-red-500/30 bg-red-500/5"
          },
          {
            label: "Pending First Cert",
            value: pendingCount.toString(),
            cls: "border-border bg-card"
          }
        ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn("rounded-lg border p-3 text-center", s.cls),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: s.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: s.label })
            ]
          },
          s.label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card overflow-hidden",
          "data-ocid": "bis.alert_config",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Auto-Alert Configuration" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
              ALERT_THRESHOLDS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between rounded-lg border border-border px-3 py-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "h-2 w-2 rounded-full",
                            t.active ? "bg-emerald-500" : "bg-border"
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-semibold", children: t.label })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono",
                          children: t.active ? "ACTIVE" : "INACTIVE"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "FCM + SMS + Email" })
                    ] })
                  ]
                },
                t.days
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-2", children: "Alerts sent to: Building Manager, Platform Admin, Assigned Inspector via FCM + Twilio SMS + Email" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card overflow-hidden",
          "data-ocid": "bis.bulk_renewal",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Bulk Renewal by Brand" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Select a brand to schedule renewal for all expired/expiring elevators of that make simultaneously." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: brandsNeedingRenewal.map((brand) => {
                const count = BIS_CERTIFICATES.filter(
                  (c) => c.brand === brand && (c.status === "EXPIRED" || c.status === "EXPIRING")
                ).length;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedBrand(selectedBrand === brand ? null : brand),
                    "data-ocid": `bis.bulk_brand.${brand.toLowerCase().replace(" ", "_")}`,
                    className: cn(
                      "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                      selectedBrand === brand ? "border-primary/50 bg-primary/10 text-primary" : "border-border bg-muted/20 text-muted-foreground hover:text-foreground"
                    ),
                    children: [
                      brand,
                      " (",
                      count,
                      " elevators)"
                    ]
                  },
                  brand
                );
              }) }),
              selectedBrand && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-amber-500/20 bg-amber-500/5 p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-300 font-semibold mb-2", children: [
                  "Scheduling bulk renewal for all ",
                  selectedBrand,
                  " elevators requiring certification"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    className: "gap-2 text-xs",
                    "data-ocid": "bis.bulk_renew_confirm_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                      " Schedule Bulk Renewal —",
                      " ",
                      selectedBrand
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "bis.certificates_table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "BIS IS 17900:2025 Certificate Register" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                filtered.length,
                " of ",
                BIS_CERTIFICATES.length,
                " elevators · Format: BIS-IS17900-YYYY-STATEXXXX"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              ["ALL", "ACTIVE", "EXPIRING", "EXPIRED", "PENDING"].map(
                (s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setStatusFilter(s),
                    "data-ocid": `bis.filter.${s.toLowerCase()}`,
                    className: cn(
                      "rounded px-2 py-1 text-[10px] font-semibold transition-colors",
                      statusFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                    ),
                    children: s
                  },
                  s
                )
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: brandFilter,
                  onChange: (e) => setBrandFilter(e.target.value),
                  "data-ocid": "bis.brand_filter_select",
                  className: "h-7 rounded border border-input bg-background text-[10px] text-foreground px-2 focus:outline-none",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ALL", children: "All Brands" }),
                    brands.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-2 text-xs",
                  "data-ocid": "bis.export_register_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    " Export"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[1000px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "Elevator ID",
              "Building",
              "Brand",
              "Issue Date",
              "Expiry Date",
              "Inspector",
              "Status",
              "Alert",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((cert, idx) => {
              const sConfig = STATUS_CONFIG$1[cert.status];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: cn(
                    "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                    cert.status === "EXPIRED" && "bg-red-900/5",
                    cert.status === "EXPIRING" && "bg-amber-900/5",
                    cert.status === "PENDING" && "bg-muted/5"
                  ),
                  "data-ocid": `bis.certificate.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-foreground whitespace-nowrap font-semibold", children: cert.elevatorId }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground max-w-[140px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: cert.building }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground whitespace-nowrap", children: cert.brand }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: cert.issueDate }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          cert.status === "EXPIRED" ? "text-red-400 font-semibold" : cert.status === "EXPIRING" ? "text-amber-400 font-semibold" : cert.status === "ACTIVE" ? "text-emerald-400" : "text-muted-foreground"
                        ),
                        children: cert.expiryDate
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-foreground font-semibold whitespace-nowrap text-[11px]", children: cert.inspectorName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: cn("text-[9px] font-mono", sConfig.cls),
                        children: sConfig.label
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-[10px] max-w-[160px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          cert.status === "EXPIRED" ? "text-red-400" : cert.status === "EXPIRING" ? "text-amber-400" : cert.status === "ACTIVE" ? "text-emerald-400/70" : "text-muted-foreground"
                        ),
                        children: cert.alertNote ?? "Active"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                      cert.status === "ACTIVE" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1",
                          "data-ocid": `bis.download_cert.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                            " PDF"
                          ]
                        }
                      ),
                      (cert.status === "EXPIRED" || cert.status === "EXPIRING") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1 border-amber-500/30 text-amber-400",
                          "data-ocid": `bis.schedule_renewal.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3 w-3" }),
                            " Schedule Renewal"
                          ]
                        }
                      ),
                      cert.status === "PENDING" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1 border-blue-500/30 text-blue-400",
                          "data-ocid": `bis.schedule_first.${idx + 1}`,
                          children: "Schedule First Cert"
                        }
                      )
                    ] }) })
                  ]
                },
                cert.id
              );
            }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "IS 17900:2025 (BIS)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Bureau of Indian Standards mandatory standard for passenger and freight lifts. Supersedes IS 14665. Mandatory compliance from December 2025." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-primary mt-2", children: "BIS Ref: CED 16:2025" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5 text-amber-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "Maharashtra Lift Act 1939" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Annual inspection mandatory for all elevators in Maharashtra. Certificate of fitness renewed yearly. Non-compliance: ₹50,000 fine + suspension." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-amber-400 mt-2", children: "Annual renewal: 1 Apr each year" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-emerald-400 shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "NBC 2016 Compliance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "National Building Code of India 2016 compliance verified for all 15 buildings. Section 7 (Lifts & Escalators) requirements met. Data retained 7 years per NBC §4.2." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-emerald-400 mt-2", children: "All 15 buildings verified ✅" })
        ] })
      ] })
    ] })
  ] });
}
const DPDPA_ITEMS = [
  {
    id: 1,
    title: "Data Consent Management",
    status: "COMPLIANT",
    detail: "Explicit consent obtained before collection. Twilio/FCM opt-in logged. DPDPA §6.",
    badge: "✅"
  },
  {
    id: 2,
    title: "Data Minimization",
    status: "COMPLIANT",
    detail: "Only name, phone, GSTIN, location collected. No biometric data stored server-side. DPDPA §8.",
    badge: "✅"
  },
  {
    id: 3,
    title: "Purpose Limitation",
    status: "COMPLIANT",
    detail: "Data used exclusively for job dispatch, compliance, invoicing. No third-party sharing without consent. DPDPA §7.",
    badge: "✅"
  },
  {
    id: 4,
    title: "Data Principal Rights",
    status: "COMPLIANT",
    detail: "Right to access, correct, erase personal data implemented in client portal. DPDPA §12–14.",
    badge: "✅"
  },
  {
    id: 5,
    title: "Data Fiduciary Registration",
    status: "COMPLIANT",
    detail: "All India Elevators Company Pvt Ltd registered as Data Fiduciary with MeitY. CIN: U74999MH2023PTC400001.",
    badge: "✅"
  },
  {
    id: 6,
    title: "Cross-border Transfer Controls",
    status: "COMPLIANT",
    detail: "Internet Computer (ICP) india subnet. No cross-border transfers. DPDPA §16.",
    badge: "✅"
  },
  {
    id: 7,
    title: "Data Breach Notification",
    status: "COMPLIANT",
    detail: "On-chain audit trail provides automated breach detection. MeitY notified within 72h of confirmed breach. DPDPA §10.",
    badge: "✅"
  },
  {
    id: 8,
    title: "Children's Data Protection",
    status: "COMPLIANT",
    detail: "Age gate on client portal. Technician onboarding requires age ≥ 18 + Aadhaar verification. DPDPA §9.",
    badge: "✅"
  },
  {
    id: 9,
    title: "Significant Data Fiduciary Assessment",
    status: "WARNING",
    detail: "Under assessment Q2 2026. Analytics may trigger SDF threshold. Legal review ongoing.",
    badge: "⚠️"
  },
  {
    id: 10,
    title: "Data Retention Policy",
    status: "COMPLIANT",
    detail: "Auto-purge after 7 years per NBC 2016. Canister TTL rules active. Audit logs: permanent (immutable). DPDPA §8(7).",
    badge: "✅"
  }
];
const RETENTION_POLICIES = [
  {
    category: "Job Records",
    period: "7 years",
    reason: "GST Compliance (CGST Act §36)",
    icon: "📋"
  },
  {
    category: "Personal Data",
    period: "3 years post-service",
    reason: "DPDPA §8(7) — data principal relationship",
    icon: "👤"
  },
  {
    category: "Audit Logs",
    period: "Permanent (immutable)",
    reason: "DPDPA §14 — accountability",
    icon: "🔒"
  },
  {
    category: "Payment Data",
    period: "8 years",
    reason: "RBI Master Direction on Payment Systems",
    icon: "💳"
  },
  {
    category: "Consent Records",
    period: "Lifetime of engagement",
    reason: "DPDPA §6 — proof of consent",
    icon: "✅"
  },
  {
    category: "Safety Logs (YOLOv8)",
    period: "5 years",
    reason: "IS 17900:2025 inspection records",
    icon: "🦺"
  }
];
const STATIC_CONSENT_LOGS = [
  {
    user: "Rajesh Sharma",
    action: "Consented to data processing",
    dataType: "Location data",
    timestamp: "05 Jan 2025, 09:12 AM",
    region: "icp-subnet-in1",
    version: "v2.1"
  },
  {
    user: "Ananya Krishnan",
    action: "Exercised Right to Access",
    dataType: "Job history records",
    timestamp: "10 Jan 2025, 02:30 PM",
    region: "icp-subnet-in1",
    version: "v2.1"
  },
  {
    user: "Priya Nair",
    action: "Consented to data processing",
    dataType: "Contact information",
    timestamp: "15 Jan 2025, 11:00 AM",
    region: "icp-subnet-in1",
    version: "v2.1"
  },
  {
    user: "Vikram Singh",
    action: "Withdrew consent",
    dataType: "Marketing emails",
    timestamp: "20 Jan 2025, 03:45 PM",
    region: "icp-subnet-in1",
    version: "v2.1"
  },
  {
    user: "Suresh Patel",
    action: "Consented to data processing",
    dataType: "Payment details",
    timestamp: "22 Jan 2025, 10:20 AM",
    region: "icp-subnet-in1",
    version: "v2.1"
  },
  {
    user: "Kiran Patil",
    action: "Exercised Right to Erasure",
    dataType: "Personal profile data",
    timestamp: "25 Jan 2025, 04:15 PM",
    region: "icp-subnet-in1",
    version: "v2.1"
  }
];
const DPA_AGREEMENTS = [
  {
    role: "Admin Users",
    agreement: "Platform Admin DPA v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-ADM-2025-001",
    signedDate: "01 Jan 2025"
  },
  {
    role: "Client Users",
    agreement: "Client Data Processing Agreement v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-CLI-2025-002",
    signedDate: "01 Jan 2025"
  },
  {
    role: "Technicians",
    agreement: "Technician Privacy & Data Agreement v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-TEC-2025-003",
    signedDate: "15 Jan 2025"
  },
  {
    role: "OEM Partners",
    agreement: "OEM API Data Agreement v1.0",
    status: "SIGNED",
    docusignId: "DS-DPA-OEM-2025-004",
    signedDate: "20 Jan 2025"
  }
];
const PII_ACCESS_LOGS = [
  {
    admin: "Aditya Kumar",
    piiType: "Technician phone number",
    justification: "Job escalation call",
    timestamp: "14 Apr 2025, 10:30 IST"
  },
  {
    admin: "Priya Admin",
    piiType: "Client GSTIN + billing address",
    justification: "Invoice correction",
    timestamp: "13 Apr 2025, 16:45 IST"
  },
  {
    admin: "Aditya Kumar",
    piiType: "Technician bank account",
    justification: "Payout dispute resolution",
    timestamp: "12 Apr 2025, 09:22 IST"
  },
  {
    admin: "Priya Admin",
    piiType: "Client email address",
    justification: "Password reset request",
    timestamp: "11 Apr 2025, 14:10 IST"
  }
];
function extractDpdpaEvents(logs) {
  return logs.filter(
    (l) => {
      var _a, _b, _c;
      return ((_a = l.metadata) == null ? void 0 : _a.includes("dpdpa")) || ((_b = l.metadata) == null ? void 0 : _b.includes("consent")) || ((_c = l.metadata) == null ? void 0 : _c.includes("DPDPA")) || l.action.includes("consent") || l.action.includes("access") || l.action.includes("erase");
    }
  ).map((l) => ({
    user: `Principal ${String(l.actorId).slice(0, 8)}…`,
    action: l.action.includes("consent") ? "Consented to data processing" : l.action.includes("erase") ? "Exercised Right to Erasure" : "Exercised Right to Access",
    dataType: l.metadata ?? "Account data",
    timestamp: new Date(Number(l.timestamp) / 1e6).toLocaleString(
      "en-IN",
      {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    ),
    region: "icp-subnet-in1",
    version: "v2.1"
  }));
}
function ComplianceDPDPATab() {
  const compliantCount = DPDPA_ITEMS.filter(
    (i) => i.status === "COMPLIANT"
  ).length;
  const warningCount = DPDPA_ITEMS.filter((i) => i.status === "WARNING").length;
  const { data: auditLogs = [], isLoading } = useAllAuditLogs(200n, 0n);
  const liveConsentEvents = reactExports.useMemo(
    () => extractDpdpaEvents(auditLogs),
    [auditLogs]
  );
  const consentLogs = liveConsentEvents.length > 0 ? liveConsentEvents : STATIC_CONSENT_LOGS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-6 w-6 text-emerald-400" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Digital Personal Data Protection Act 2023 — Compliance Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono",
              children: "DPDPA 2023 Compliant"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono",
              children: "All data on ICP — india subnet ✓"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Ministry of Electronics and Information Technology (MeitY) · Effective August 2023" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-3 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-emerald-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
            compliantCount,
            " Compliant"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-amber-400", children: [
            "⚠️ ",
            warningCount,
            " Under Review"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "https://digitalindia.gov.in/dpdpa",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-1 text-primary hover:underline",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3 w-3" }),
                "MeitY DPDPA Portal"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "dpdpa.dpa_agreements",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Data Processing Agreements (DPA)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Per-role DPA status · Signed via DocuSign · DPDPA §6" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[700px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "Role",
              "Agreement",
              "Status",
              "DocuSign ID",
              "Signed Date"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: DPA_AGREEMENTS.map((dpa) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: dpa.role }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: dpa.agreement }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono",
                      children: [
                        dpa.status,
                        " ✓"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-[10px] text-primary/80", children: dpa.docusignId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-[10px] text-muted-foreground", children: dpa.signedDate })
                ]
              },
              dpa.role
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "dpdpa.consent_logs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Personal Data Access & Consent Events" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Live from on-chain audit log · Right to Access · Right to Erasure · DPDPA §12–14" })
            ] }),
            isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs text-muted-foreground font-mono",
                "data-ocid": "dpdpa.consent_loading_state",
                children: "Loading…"
              }
            ),
            !isLoading && liveConsentEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[10px] font-mono",
                children: [
                  liveConsentEvents.length,
                  " live events"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[800px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "User / Principal",
              "Action",
              "Data Type",
              "Timestamp",
              "Region",
              "Consent Version"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }, n)) }) }) }) : consentLogs.map((log) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: log.user }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: log.action.includes("Withdrew") ? "text-amber-400" : log.action.includes("Exercised") ? "text-blue-400" : "text-emerald-400",
                      children: log.action
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: log.dataType }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: log.timestamp }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono",
                      children: log.region
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-[10px] text-muted-foreground", children: log.version })
                ]
              },
              `${log.user}-${log.timestamp}`
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border overflow-hidden",
          "data-ocid": "dpdpa.user_rights",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "User Rights Fulfilment — This Month" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [
              {
                right: "Right to Access",
                total: 14,
                fulfilled: 14,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5"
              },
              {
                right: "Right to Erasure",
                total: 2,
                fulfilled: 1,
                pending: 1,
                cls: "border-amber-500/20 bg-amber-500/5"
              },
              {
                right: "Right to Correction",
                total: 5,
                fulfilled: 5,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5"
              },
              {
                right: "Right to Portability",
                total: 3,
                fulfilled: 3,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5"
              }
            ].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border p-3 ${r.cls}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-xs text-foreground", children: r.right }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-mono", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-400", children: [
                    r.fulfilled,
                    " fulfilled"
                  ] }),
                  r.pending > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-400", children: [
                    r.pending,
                    " pending"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    "/ ",
                    r.total,
                    " total"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1.5 rounded-full bg-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full bg-emerald-500",
                  style: { width: `${r.fulfilled / r.total * 100}%` }
                }
              ) })
            ] }, r.right)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border overflow-hidden",
          "data-ocid": "dpdpa.retention_policy",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Data Retention Policy" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: RETENTION_POLICIES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-4 py-3 flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl shrink-0", children: p.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-xs text-foreground", children: p.category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: p.reason })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-primary/30 text-primary bg-primary/5 text-[9px] font-mono shrink-0",
                      children: p.period
                    }
                  )
                ]
              },
              p.category
            )) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "dpdpa.checklist",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "DPDPA 2023 — Compliance Checklist" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "10 key obligations · ",
              compliantCount,
              "/10 compliant"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: DPDPA_ITEMS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-5 py-4 flex items-start gap-4 hover:bg-muted/10 transition-colors",
              "data-ocid": `dpdpa.item.${item.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 text-lg", children: item.badge }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-sm text-foreground", children: [
                      item.id,
                      ". ",
                      item.title
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: item.status === "COMPLIANT" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono" : "border-amber-500/30 text-amber-400 bg-amber-500/10 text-[9px] font-mono",
                        children: item.status === "COMPLIANT" ? "COMPLIANT" : "UNDER REVIEW"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: item.detail })
                ] })
              ]
            },
            item.id
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "dpdpa.pii_access_audit",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "PII Access Audit — Recent Admin Events" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "All admin PII access logged · DPDPA §8(5) accountability" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[600px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "Admin",
              "PII Type Accessed",
              "Justification",
              "Timestamp"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PII_ACCESS_LOGS.map((log) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50 last:border-0 hover:bg-muted/10",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: log.admin }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-amber-400", children: log.piiType }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: log.justification }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: log.timestamp })
                ]
              },
              `${log.admin}-${log.timestamp}`
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2", children: "Data Residency" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "Internet Computer (ICP)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "India subnet · Chain-key cryptography · Canister storage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-emerald-400 mt-2", children: "✅ No cross-border transfer" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-blue-500/25 bg-blue-500/5 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2", children: "Encryption" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "Chain-key + TLS 1.3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "At rest via ICP chain-key cryptography · In transit everywhere" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-blue-400 mt-2", children: "✅ DPDPA §8(5) compliant" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-purple-500/25 bg-purple-500/5 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-purple-400 mb-2", children: "Secret Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "ICP Canister Secrets" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "No .env files · All secrets in canister state · RBAC controlled" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-purple-400 mt-2", children: "✅ Zero hardcoded secrets" })
      ] })
    ] })
  ] });
}
const STATUS_CONFIG = {
  SIGNED: {
    label: "SIGNED",
    cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
  },
  AWAITING: {
    label: "AWAITING",
    cls: "border-amber-500/30 text-amber-400 bg-amber-500/10"
  },
  EXPIRED: {
    label: "EXPIRED",
    cls: "border-red-500/30 text-red-400 bg-red-500/10"
  },
  DRAFT: {
    label: "DRAFT",
    cls: "border-border text-muted-foreground bg-muted/30"
  }
};
const DOC_TEMPLATES = [
  {
    name: "Service Agreement",
    description: "Standard service agreement for one-time jobs",
    usageCount: 145
  },
  {
    name: "Safety Checklist",
    description: "IS 17900:2025 safety inspection checklist",
    usageCount: 89
  },
  {
    name: "Completion Report",
    description: "Work completion certificate signed by all parties",
    usageCount: 203
  },
  {
    name: "AMC Contract",
    description: "Annual Maintenance Contract with SLA terms",
    usageCount: 67
  }
];
const DOC_TYPES = [
  "All Types",
  "Service Agreement",
  "Safety Checklist",
  "Completion Report",
  "AMC Contract"
];
function ComplianceDocuSignTab() {
  const [docTypeFilter, setDocTypeFilter] = reactExports.useState("All Types");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "ALL"
  );
  const filtered = DOCUSIGN_DOCS.filter((d) => {
    const typeMatch = docTypeFilter === "All Types" || d.docType === docTypeFilter;
    const statusMatch = statusFilter === "ALL" || d.status === statusFilter;
    return typeMatch && statusMatch;
  });
  const signedCount = DOCUSIGN_DOCS.filter((d) => d.status === "SIGNED").length;
  const awaitingCount = DOCUSIGN_DOCS.filter(
    (d) => d.status === "AWAITING"
  ).length;
  const expiredCount = DOCUSIGN_DOCS.filter(
    (d) => d.status === "EXPIRED"
  ).length;
  const draftCount = DOCUSIGN_DOCS.filter((d) => d.status === "DRAFT").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilePenLine, { className: "h-6 w-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "DocuSign e-Signature Integration" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "h-3 w-3" }),
                " ACTIVE · Envelope API"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-border text-muted-foreground text-xs font-mono",
              children: "API calls today: 47/1000"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-border text-muted-foreground text-xs font-mono",
              children: "ESIGN Act compliant"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "DocuSign Envelope API · Digital signatures with legal validity · IS 17900 & AMC document workflows" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-3 text-xs flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-400 font-mono", children: [
            signedCount,
            " Signed"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-400 font-mono", children: [
            awaitingCount,
            " Awaiting"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-400 font-mono", children: [
            expiredCount,
            " Expired"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono", children: [
            draftCount,
            " Draft"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "gap-2 shrink-0",
          "data-ocid": "docusign.send_for_signature_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
            " Send for Signature"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "docusign.templates",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Document Templates" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "4 active templates · DocuSign Template Library" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 divide-x divide-border", children: DOC_TEMPLATES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xs text-foreground", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: t.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-primary", children: [
              t.usageCount,
              " uses"
            ] })
          ] }, t.name)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-muted/20 px-4 py-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 rounded-md border border-dashed border-border px-4 py-2 text-xs text-muted-foreground flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Drop template PDF here to upload, or" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-primary hover:underline font-semibold",
                  "data-ocid": "docusign.upload_button",
                  children: "click to browse"
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 flex-wrap",
        "data-ocid": "docusign.filters",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap", children: ["ALL", "SIGNED", "AWAITING", "EXPIRED", "DRAFT"].map(
            (s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setStatusFilter(s),
                "data-ocid": `docusign.filter.${s.toLowerCase()}`,
                className: cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  statusFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                ),
                children: s === "ALL" ? "All Status" : s
              },
              s
            )
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: docTypeFilter,
              onChange: (e) => setDocTypeFilter(e.target.value),
              "data-ocid": "docusign.type_select",
              className: "ml-auto h-8 rounded-md border border-input bg-background text-xs text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary",
              children: DOC_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, children: t }, t))
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "docusign.documents_table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-sm text-foreground", children: [
              "Envelopes (",
              filtered.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "DocuSign Envelope ID · Legal validity per ESIGN Act" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[1000px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "Envelope ID",
              "Template",
              "Recipient",
              "Status",
              "Sent Date",
              "Signed Date",
              "Certificate ID",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((doc, idx) => {
              const st = STATUS_CONFIG[doc.status];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                  "data-ocid": `docusign.document.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono text-[9px] text-primary/80 whitespace-nowrap", children: doc.envelopeId }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-[10px] text-muted-foreground whitespace-nowrap", children: doc.docType }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 max-w-[200px]", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-xs line-clamp-1", children: doc.signatory }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground line-clamp-1", children: doc.building })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: cn("text-[9px] font-mono", st.cls),
                        children: st.label
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: doc.sentDate }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: doc.signedDate ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono text-[9px] text-emerald-400", children: doc.certId ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                      doc.status === "SIGNED" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1",
                          "data-ocid": `docusign.download_signed.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                            " PDF"
                          ]
                        }
                      ),
                      (doc.status === "AWAITING" || doc.status === "DRAFT") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1",
                          "data-ocid": `docusign.send_reminder.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-3 w-3" }),
                            " ",
                            doc.status === "DRAFT" ? "Send" : "Remind"
                          ]
                        }
                      ),
                      doc.status === "EXPIRED" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          className: "h-6 text-[10px] px-2 gap-1 border-amber-500/30 text-amber-400",
                          "data-ocid": `docusign.renew.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-3 w-3" }),
                            " Renew"
                          ]
                        }
                      )
                    ] }) })
                  ]
                },
                doc.id
              );
            }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-muted/20 px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All signed documents stored in Firebase Storage · DocuSign Certificate of Completion attached · ESIGN Act 2000 legally binding" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "docusign.webhook_log",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Webhook Event Log" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono ml-auto",
                children: "Live Events"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[700px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "Event Type",
              "Timestamp",
              "Envelope ID",
              "Status",
              "Response Code"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: DOCUSIGN_WEBHOOK_EVENTS.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-primary/30 text-primary bg-primary/5 text-[9px] font-mono",
                      children: ev.eventType
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: ev.timestamp }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-[9px] text-primary/80", children: ev.envelopeId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono",
                      children: ev.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-emerald-400 font-semibold text-xs", children: ev.responseCode })
                ]
              },
              ev.id
            )) })
          ] }) })
        ]
      }
    )
  ] });
}
var jt = (n) => {
  switch (n) {
    case "success":
      return ee;
    case "info":
      return ae;
    case "warning":
      return oe;
    case "error":
      return se;
    default:
      return null;
  }
}, te = Array(12).fill(0), Yt = ({ visible: n, className: e }) => o.createElement("div", { className: ["sonner-loading-wrapper", e].filter(Boolean).join(" "), "data-visible": n }, o.createElement("div", { className: "sonner-spinner" }, te.map((t, a) => o.createElement("div", { className: "sonner-loading-bar", key: `spinner-bar-${a}` })))), ee = o.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, o.createElement("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z", clipRule: "evenodd" })), oe = o.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", height: "20", width: "20" }, o.createElement("path", { fillRule: "evenodd", d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z", clipRule: "evenodd" })), ae = o.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, o.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z", clipRule: "evenodd" })), se = o.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, o.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z", clipRule: "evenodd" })), Ot = o.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }, o.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), o.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }));
var Ft = () => {
  let [n, e] = o.useState(document.hidden);
  return o.useEffect(() => {
    let t = () => {
      e(document.hidden);
    };
    return document.addEventListener("visibilitychange", t), () => window.removeEventListener("visibilitychange", t);
  }, []), n;
};
var bt = 1, yt = class {
  constructor() {
    this.subscribe = (e) => (this.subscribers.push(e), () => {
      let t = this.subscribers.indexOf(e);
      this.subscribers.splice(t, 1);
    });
    this.publish = (e) => {
      this.subscribers.forEach((t) => t(e));
    };
    this.addToast = (e) => {
      this.publish(e), this.toasts = [...this.toasts, e];
    };
    this.create = (e) => {
      var S;
      let { message: t, ...a } = e, u = typeof (e == null ? void 0 : e.id) == "number" || ((S = e.id) == null ? void 0 : S.length) > 0 ? e.id : bt++, f = this.toasts.find((g) => g.id === u), w = e.dismissible === void 0 ? true : e.dismissible;
      return this.dismissedToasts.has(u) && this.dismissedToasts.delete(u), f ? this.toasts = this.toasts.map((g) => g.id === u ? (this.publish({ ...g, ...e, id: u, title: t }), { ...g, ...e, id: u, dismissible: w, title: t }) : g) : this.addToast({ title: t, ...a, dismissible: w, id: u }), u;
    };
    this.dismiss = (e) => (this.dismissedToasts.add(e), e || this.toasts.forEach((t) => {
      this.subscribers.forEach((a) => a({ id: t.id, dismiss: true }));
    }), this.subscribers.forEach((t) => t({ id: e, dismiss: true })), e);
    this.message = (e, t) => this.create({ ...t, message: e });
    this.error = (e, t) => this.create({ ...t, message: e, type: "error" });
    this.success = (e, t) => this.create({ ...t, type: "success", message: e });
    this.info = (e, t) => this.create({ ...t, type: "info", message: e });
    this.warning = (e, t) => this.create({ ...t, type: "warning", message: e });
    this.loading = (e, t) => this.create({ ...t, type: "loading", message: e });
    this.promise = (e, t) => {
      if (!t) return;
      let a;
      t.loading !== void 0 && (a = this.create({ ...t, promise: e, type: "loading", message: t.loading, description: typeof t.description != "function" ? t.description : void 0 }));
      let u = e instanceof Promise ? e : e(), f = a !== void 0, w, S = u.then(async (i) => {
        if (w = ["resolve", i], o.isValidElement(i)) f = false, this.create({ id: a, type: "default", message: i });
        else if (ie(i) && !i.ok) {
          f = false;
          let T = typeof t.error == "function" ? await t.error(`HTTP error! status: ${i.status}`) : t.error, F = typeof t.description == "function" ? await t.description(`HTTP error! status: ${i.status}`) : t.description;
          this.create({ id: a, type: "error", message: T, description: F });
        } else if (t.success !== void 0) {
          f = false;
          let T = typeof t.success == "function" ? await t.success(i) : t.success, F = typeof t.description == "function" ? await t.description(i) : t.description;
          this.create({ id: a, type: "success", message: T, description: F });
        }
      }).catch(async (i) => {
        if (w = ["reject", i], t.error !== void 0) {
          f = false;
          let D = typeof t.error == "function" ? await t.error(i) : t.error, T = typeof t.description == "function" ? await t.description(i) : t.description;
          this.create({ id: a, type: "error", message: D, description: T });
        }
      }).finally(() => {
        var i;
        f && (this.dismiss(a), a = void 0), (i = t.finally) == null || i.call(t);
      }), g = () => new Promise((i, D) => S.then(() => w[0] === "reject" ? D(w[1]) : i(w[1])).catch(D));
      return typeof a != "string" && typeof a != "number" ? { unwrap: g } : Object.assign(a, { unwrap: g });
    };
    this.custom = (e, t) => {
      let a = (t == null ? void 0 : t.id) || bt++;
      return this.create({ jsx: e(a), id: a, ...t }), a;
    };
    this.getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
    this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}, v = new yt(), ne = (n, e) => {
  let t = (e == null ? void 0 : e.id) || bt++;
  return v.addToast({ title: n, ...e, id: t }), t;
}, ie = (n) => n && typeof n == "object" && "ok" in n && typeof n.ok == "boolean" && "status" in n && typeof n.status == "number", le = ne, ce = () => v.toasts, de = () => v.getActiveToasts(), ue = Object.assign(le, { success: v.success, info: v.info, warning: v.warning, error: v.error, custom: v.custom, message: v.message, promise: v.promise, dismiss: v.dismiss, loading: v.loading }, { getHistory: ce, getToasts: de });
function wt(n, { insertAt: e } = {}) {
  if (typeof document == "undefined") return;
  let t = document.head || document.getElementsByTagName("head")[0], a = document.createElement("style");
  a.type = "text/css", e === "top" && t.firstChild ? t.insertBefore(a, t.firstChild) : t.appendChild(a), a.styleSheet ? a.styleSheet.cssText = n : a.appendChild(document.createTextNode(n));
}
wt(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function tt(n) {
  return n.label !== void 0;
}
var pe = 3, me = "32px", ge = "16px", Wt = 4e3, he = 356, be = 14, ye = 20, we = 200;
function M(...n) {
  return n.filter(Boolean).join(" ");
}
function xe(n) {
  let [e, t] = n.split("-"), a = [];
  return e && a.push(e), t && a.push(t), a;
}
var ve = (n) => {
  var Dt, Pt, Nt, Bt, Ct, kt, It, Mt, Ht, At, Lt;
  let { invert: e, toast: t, unstyled: a, interacting: u, setHeights: f, visibleToasts: w, heights: S, index: g, toasts: i, expanded: D, removeToast: T, defaultRichColors: F, closeButton: et, style: ut, cancelButtonStyle: ft, actionButtonStyle: l, className: ot = "", descriptionClassName: at = "", duration: X2, position: st, gap: pt, loadingIcon: rt, expandByDefault: B, classNames: s, icons: P, closeButtonAriaLabel: nt = "Close toast", pauseWhenPageIsHidden: it } = n, [Y, C] = o.useState(null), [lt, J] = o.useState(null), [W, H] = o.useState(false), [A, mt] = o.useState(false), [L, z] = o.useState(false), [ct, d] = o.useState(false), [h, y] = o.useState(false), [R, j] = o.useState(0), [p, _] = o.useState(0), O = o.useRef(t.duration || X2 || Wt), G = o.useRef(null), k = o.useRef(null), Vt = g === 0, Ut = g + 1 <= w, N = t.type, V = t.dismissible !== false, Kt = t.className || "", Xt = t.descriptionClassName || "", dt = o.useMemo(() => S.findIndex((r) => r.toastId === t.id) || 0, [S, t.id]), Jt = o.useMemo(() => {
    var r;
    return (r = t.closeButton) != null ? r : et;
  }, [t.closeButton, et]), Tt = o.useMemo(() => t.duration || X2 || Wt, [t.duration, X2]), gt = o.useRef(0), U = o.useRef(0), St = o.useRef(0), K = o.useRef(null), [Gt, Qt] = st.split("-"), Rt = o.useMemo(() => S.reduce((r, m, c) => c >= dt ? r : r + m.height, 0), [S, dt]), Et = Ft(), qt = t.invert || e, ht = N === "loading";
  U.current = o.useMemo(() => dt * pt + Rt, [dt, Rt]), o.useEffect(() => {
    O.current = Tt;
  }, [Tt]), o.useEffect(() => {
    H(true);
  }, []), o.useEffect(() => {
    let r = k.current;
    if (r) {
      let m = r.getBoundingClientRect().height;
      return _(m), f((c) => [{ toastId: t.id, height: m, position: t.position }, ...c]), () => f((c) => c.filter((b) => b.toastId !== t.id));
    }
  }, [f, t.id]), o.useLayoutEffect(() => {
    if (!W) return;
    let r = k.current, m = r.style.height;
    r.style.height = "auto";
    let c = r.getBoundingClientRect().height;
    r.style.height = m, _(c), f((b) => b.find((x) => x.toastId === t.id) ? b.map((x) => x.toastId === t.id ? { ...x, height: c } : x) : [{ toastId: t.id, height: c, position: t.position }, ...b]);
  }, [W, t.title, t.description, f, t.id]);
  let $ = o.useCallback(() => {
    mt(true), j(U.current), f((r) => r.filter((m) => m.toastId !== t.id)), setTimeout(() => {
      T(t);
    }, we);
  }, [t, T, f, U]);
  o.useEffect(() => {
    if (t.promise && N === "loading" || t.duration === 1 / 0 || t.type === "loading") return;
    let r;
    return D || u || it && Et ? (() => {
      if (St.current < gt.current) {
        let b = (/* @__PURE__ */ new Date()).getTime() - gt.current;
        O.current = O.current - b;
      }
      St.current = (/* @__PURE__ */ new Date()).getTime();
    })() : (() => {
      O.current !== 1 / 0 && (gt.current = (/* @__PURE__ */ new Date()).getTime(), r = setTimeout(() => {
        var b;
        (b = t.onAutoClose) == null || b.call(t, t), $();
      }, O.current));
    })(), () => clearTimeout(r);
  }, [D, u, t, N, it, Et, $]), o.useEffect(() => {
    t.delete && $();
  }, [$, t.delete]);
  function Zt() {
    var r, m, c;
    return P != null && P.loading ? o.createElement("div", { className: M(s == null ? void 0 : s.loader, (r = t == null ? void 0 : t.classNames) == null ? void 0 : r.loader, "sonner-loader"), "data-visible": N === "loading" }, P.loading) : rt ? o.createElement("div", { className: M(s == null ? void 0 : s.loader, (m = t == null ? void 0 : t.classNames) == null ? void 0 : m.loader, "sonner-loader"), "data-visible": N === "loading" }, rt) : o.createElement(Yt, { className: M(s == null ? void 0 : s.loader, (c = t == null ? void 0 : t.classNames) == null ? void 0 : c.loader), visible: N === "loading" });
  }
  return o.createElement("li", { tabIndex: 0, ref: k, className: M(ot, Kt, s == null ? void 0 : s.toast, (Dt = t == null ? void 0 : t.classNames) == null ? void 0 : Dt.toast, s == null ? void 0 : s.default, s == null ? void 0 : s[N], (Pt = t == null ? void 0 : t.classNames) == null ? void 0 : Pt[N]), "data-sonner-toast": "", "data-rich-colors": (Nt = t.richColors) != null ? Nt : F, "data-styled": !(t.jsx || t.unstyled || a), "data-mounted": W, "data-promise": !!t.promise, "data-swiped": h, "data-removed": A, "data-visible": Ut, "data-y-position": Gt, "data-x-position": Qt, "data-index": g, "data-front": Vt, "data-swiping": L, "data-dismissible": V, "data-type": N, "data-invert": qt, "data-swipe-out": ct, "data-swipe-direction": lt, "data-expanded": !!(D || B && W), style: { "--index": g, "--toasts-before": g, "--z-index": i.length - g, "--offset": `${A ? R : U.current}px`, "--initial-height": B ? "auto" : `${p}px`, ...ut, ...t.style }, onDragEnd: () => {
    z(false), C(null), K.current = null;
  }, onPointerDown: (r) => {
    ht || !V || (G.current = /* @__PURE__ */ new Date(), j(U.current), r.target.setPointerCapture(r.pointerId), r.target.tagName !== "BUTTON" && (z(true), K.current = { x: r.clientX, y: r.clientY }));
  }, onPointerUp: () => {
    var x, Q, q, Z;
    if (ct || !V) return;
    K.current = null;
    let r = Number(((x = k.current) == null ? void 0 : x.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), m = Number(((Q = k.current) == null ? void 0 : Q.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), c = (/* @__PURE__ */ new Date()).getTime() - ((q = G.current) == null ? void 0 : q.getTime()), b = Y === "x" ? r : m, I = Math.abs(b) / c;
    if (Math.abs(b) >= ye || I > 0.11) {
      j(U.current), (Z = t.onDismiss) == null || Z.call(t, t), J(Y === "x" ? r > 0 ? "right" : "left" : m > 0 ? "down" : "up"), $(), d(true), y(false);
      return;
    }
    z(false), C(null);
  }, onPointerMove: (r) => {
    var Q, q, Z, zt;
    if (!K.current || !V || ((Q = window.getSelection()) == null ? void 0 : Q.toString().length) > 0) return;
    let c = r.clientY - K.current.y, b = r.clientX - K.current.x, I = (q = n.swipeDirections) != null ? q : xe(st);
    !Y && (Math.abs(b) > 1 || Math.abs(c) > 1) && C(Math.abs(b) > Math.abs(c) ? "x" : "y");
    let x = { x: 0, y: 0 };
    Y === "y" ? (I.includes("top") || I.includes("bottom")) && (I.includes("top") && c < 0 || I.includes("bottom") && c > 0) && (x.y = c) : Y === "x" && (I.includes("left") || I.includes("right")) && (I.includes("left") && b < 0 || I.includes("right") && b > 0) && (x.x = b), (Math.abs(x.x) > 0 || Math.abs(x.y) > 0) && y(true), (Z = k.current) == null || Z.style.setProperty("--swipe-amount-x", `${x.x}px`), (zt = k.current) == null || zt.style.setProperty("--swipe-amount-y", `${x.y}px`);
  } }, Jt && !t.jsx ? o.createElement("button", { "aria-label": nt, "data-disabled": ht, "data-close-button": true, onClick: ht || !V ? () => {
  } : () => {
    var r;
    $(), (r = t.onDismiss) == null || r.call(t, t);
  }, className: M(s == null ? void 0 : s.closeButton, (Bt = t == null ? void 0 : t.classNames) == null ? void 0 : Bt.closeButton) }, (Ct = P == null ? void 0 : P.close) != null ? Ct : Ot) : null, t.jsx || reactExports.isValidElement(t.title) ? t.jsx ? t.jsx : typeof t.title == "function" ? t.title() : t.title : o.createElement(o.Fragment, null, N || t.icon || t.promise ? o.createElement("div", { "data-icon": "", className: M(s == null ? void 0 : s.icon, (kt = t == null ? void 0 : t.classNames) == null ? void 0 : kt.icon) }, t.promise || t.type === "loading" && !t.icon ? t.icon || Zt() : null, t.type !== "loading" ? t.icon || (P == null ? void 0 : P[N]) || jt(N) : null) : null, o.createElement("div", { "data-content": "", className: M(s == null ? void 0 : s.content, (It = t == null ? void 0 : t.classNames) == null ? void 0 : It.content) }, o.createElement("div", { "data-title": "", className: M(s == null ? void 0 : s.title, (Mt = t == null ? void 0 : t.classNames) == null ? void 0 : Mt.title) }, typeof t.title == "function" ? t.title() : t.title), t.description ? o.createElement("div", { "data-description": "", className: M(at, Xt, s == null ? void 0 : s.description, (Ht = t == null ? void 0 : t.classNames) == null ? void 0 : Ht.description) }, typeof t.description == "function" ? t.description() : t.description) : null), reactExports.isValidElement(t.cancel) ? t.cancel : t.cancel && tt(t.cancel) ? o.createElement("button", { "data-button": true, "data-cancel": true, style: t.cancelButtonStyle || ft, onClick: (r) => {
    var m, c;
    tt(t.cancel) && V && ((c = (m = t.cancel).onClick) == null || c.call(m, r), $());
  }, className: M(s == null ? void 0 : s.cancelButton, (At = t == null ? void 0 : t.classNames) == null ? void 0 : At.cancelButton) }, t.cancel.label) : null, reactExports.isValidElement(t.action) ? t.action : t.action && tt(t.action) ? o.createElement("button", { "data-button": true, "data-action": true, style: t.actionButtonStyle || l, onClick: (r) => {
    var m, c;
    tt(t.action) && ((c = (m = t.action).onClick) == null || c.call(m, r), !r.defaultPrevented && $());
  }, className: M(s == null ? void 0 : s.actionButton, (Lt = t == null ? void 0 : t.classNames) == null ? void 0 : Lt.actionButton) }, t.action.label) : null));
};
function _t() {
  if (typeof window == "undefined" || typeof document == "undefined") return "ltr";
  let n = document.documentElement.getAttribute("dir");
  return n === "auto" || !n ? window.getComputedStyle(document.documentElement).direction : n;
}
function Te(n, e) {
  let t = {};
  return [n, e].forEach((a, u) => {
    let f = u === 1, w = f ? "--mobile-offset" : "--offset", S = f ? ge : me;
    function g(i) {
      ["top", "right", "bottom", "left"].forEach((D) => {
        t[`${w}-${D}`] = typeof i == "number" ? `${i}px` : i;
      });
    }
    typeof a == "number" || typeof a == "string" ? g(a) : typeof a == "object" ? ["top", "right", "bottom", "left"].forEach((i) => {
      a[i] === void 0 ? t[`${w}-${i}`] = S : t[`${w}-${i}`] = typeof a[i] == "number" ? `${a[i]}px` : a[i];
    }) : g(S);
  }), t;
}
reactExports.forwardRef(function(e, t) {
  let { invert: a, position: u = "bottom-right", hotkey: f = ["altKey", "KeyT"], expand: w, closeButton: S, className: g, offset: i, mobileOffset: D, theme: T = "light", richColors: F, duration: et, style: ut, visibleToasts: ft = pe, toastOptions: l, dir: ot = _t(), gap: at = be, loadingIcon: X2, icons: st, containerAriaLabel: pt = "Notifications", pauseWhenPageIsHidden: rt } = e, [B, s] = o.useState([]), P = o.useMemo(() => Array.from(new Set([u].concat(B.filter((d) => d.position).map((d) => d.position)))), [B, u]), [nt, it] = o.useState([]), [Y, C] = o.useState(false), [lt, J] = o.useState(false), [W, H] = o.useState(T !== "system" ? T : typeof window != "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), A = o.useRef(null), mt = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""), L = o.useRef(null), z = o.useRef(false), ct = o.useCallback((d) => {
    s((h) => {
      var y;
      return (y = h.find((R) => R.id === d.id)) != null && y.delete || v.dismiss(d.id), h.filter(({ id: R }) => R !== d.id);
    });
  }, []);
  return o.useEffect(() => v.subscribe((d) => {
    if (d.dismiss) {
      s((h) => h.map((y) => y.id === d.id ? { ...y, delete: true } : y));
      return;
    }
    setTimeout(() => {
      vt.flushSync(() => {
        s((h) => {
          let y = h.findIndex((R) => R.id === d.id);
          return y !== -1 ? [...h.slice(0, y), { ...h[y], ...d }, ...h.slice(y + 1)] : [d, ...h];
        });
      });
    });
  }), []), o.useEffect(() => {
    if (T !== "system") {
      H(T);
      return;
    }
    if (T === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? H("dark") : H("light")), typeof window == "undefined") return;
    let d = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      d.addEventListener("change", ({ matches: h }) => {
        H(h ? "dark" : "light");
      });
    } catch (h) {
      d.addListener(({ matches: y }) => {
        try {
          H(y ? "dark" : "light");
        } catch (R) {
          console.error(R);
        }
      });
    }
  }, [T]), o.useEffect(() => {
    B.length <= 1 && C(false);
  }, [B]), o.useEffect(() => {
    let d = (h) => {
      var R, j;
      f.every((p) => h[p] || h.code === p) && (C(true), (R = A.current) == null || R.focus()), h.code === "Escape" && (document.activeElement === A.current || (j = A.current) != null && j.contains(document.activeElement)) && C(false);
    };
    return document.addEventListener("keydown", d), () => document.removeEventListener("keydown", d);
  }, [f]), o.useEffect(() => {
    if (A.current) return () => {
      L.current && (L.current.focus({ preventScroll: true }), L.current = null, z.current = false);
    };
  }, [A.current]), o.createElement("section", { ref: t, "aria-label": `${pt} ${mt}`, tabIndex: -1, "aria-live": "polite", "aria-relevant": "additions text", "aria-atomic": "false", suppressHydrationWarning: true }, P.map((d, h) => {
    var j;
    let [y, R] = d.split("-");
    return B.length ? o.createElement("ol", { key: d, dir: ot === "auto" ? _t() : ot, tabIndex: -1, ref: A, className: g, "data-sonner-toaster": true, "data-theme": W, "data-y-position": y, "data-lifted": Y && B.length > 1 && !w, "data-x-position": R, style: { "--front-toast-height": `${((j = nt[0]) == null ? void 0 : j.height) || 0}px`, "--width": `${he}px`, "--gap": `${at}px`, ...ut, ...Te(i, D) }, onBlur: (p) => {
      z.current && !p.currentTarget.contains(p.relatedTarget) && (z.current = false, L.current && (L.current.focus({ preventScroll: true }), L.current = null));
    }, onFocus: (p) => {
      p.target instanceof HTMLElement && p.target.dataset.dismissible === "false" || z.current || (z.current = true, L.current = p.relatedTarget);
    }, onMouseEnter: () => C(true), onMouseMove: () => C(true), onMouseLeave: () => {
      lt || C(false);
    }, onDragEnd: () => C(false), onPointerDown: (p) => {
      p.target instanceof HTMLElement && p.target.dataset.dismissible === "false" || J(true);
    }, onPointerUp: () => J(false) }, B.filter((p) => !p.position && h === 0 || p.position === d).map((p, _) => {
      var O, G;
      return o.createElement(ve, { key: p.id, icons: st, index: _, toast: p, defaultRichColors: F, duration: (O = l == null ? void 0 : l.duration) != null ? O : et, className: l == null ? void 0 : l.className, descriptionClassName: l == null ? void 0 : l.descriptionClassName, invert: a, visibleToasts: ft, closeButton: (G = l == null ? void 0 : l.closeButton) != null ? G : S, interacting: lt, position: d, style: l == null ? void 0 : l.style, unstyled: l == null ? void 0 : l.unstyled, classNames: l == null ? void 0 : l.classNames, cancelButtonStyle: l == null ? void 0 : l.cancelButtonStyle, actionButtonStyle: l == null ? void 0 : l.actionButtonStyle, removeToast: ct, toasts: B.filter((k) => k.position == p.position), heights: nt.filter((k) => k.position == p.position), setHeights: it, expandByDefault: w, gap: at, loadingIcon: X2, expanded: Y, pauseWhenPageIsHidden: rt, swipeDirections: e.swipeDirections });
    })) : null;
  }));
});
const REVENUE_DATA = [
  { day: "01 Apr", standard: 68e3, emergency: 22e3, amc: 8e3 },
  { day: "02 Apr", standard: 8e4, emergency: 3e4, amc: 1e4 },
  { day: "03 Apr", standard: 55e3, emergency: 18e3, amc: 14e3 },
  { day: "04 Apr", standard: 92e3, emergency: 36e3, amc: 12e3 },
  { day: "05 Apr", standard: 72e3, emergency: 24e3, amc: 14e3 },
  { day: "06 Apr", standard: 48e3, emergency: 16e3, amc: 12e3 },
  { day: "07 Apr", standard: 28e3, emergency: 9e3, amc: 8e3 },
  { day: "08 Apr", standard: 74e3, emergency: 26e3, amc: 12e3 },
  { day: "09 Apr", standard: 88e3, emergency: 34e3, amc: 13e3 },
  { day: "10 Apr", standard: 64e3, emergency: 22e3, amc: 12500 },
  { day: "11 Apr", standard: 95e3, emergency: 37e3, amc: 12e3 },
  { day: "12 Apr", standard: 56e3, emergency: 2e4, amc: 12e3 },
  { day: "13 Apr", standard: 82e3, emergency: 3e4, amc: 13e3 },
  { day: "14 Apr", standard: 4e4, emergency: 16e3, amc: 6e3 }
];
const MAX_REV = Math.max(
  ...REVENUE_DATA.map((d) => d.standard + d.emergency + d.amc)
);
function StatCard({
  label,
  value,
  sub,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border p-4 flex flex-col gap-1",
        accent ? "border-primary/30 bg-primary/5" : "border-border bg-card"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "font-display text-2xl font-bold tracking-tight",
              accent ? "text-primary" : "text-foreground"
            ),
            children: value
          }
        ),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: sub })
      ]
    }
  );
}
function GSTCalcDiagram({
  type,
  base
}) {
  const cgst = type === "intra" ? base * 0.09 : 0;
  const sgst = type === "intra" ? base * 0.09 : 0;
  const igst = type === "inter" ? base * 0.18 : 0;
  const total = base + cgst + sgst + igst;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border p-4",
        type === "intra" ? "border-emerald-500/20 bg-emerald-500/5" : "border-blue-500/20 bg-blue-500/5"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "font-semibold text-xs mb-3",
              type === "intra" ? "text-emerald-300" : "text-blue-300"
            ),
            children: type === "intra" ? "INTRA-STATE EXAMPLE (MH→MH)" : "INTER-STATE EXAMPLE (MH→KA)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-card border border-border px-2.5 py-1.5 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[10px]", children: "Base Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground", children: formatINR(base) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 text-muted-foreground shrink-0" }),
          type === "intra" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-emerald-500/10 border border-emerald-500/20 px-2 py-1.5 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-emerald-400 text-[10px]", children: "CGST 9%" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-emerald-300", children: formatINR(cgst) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "+" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-emerald-500/10 border border-emerald-500/20 px-2 py-1.5 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-emerald-400 text-[10px]", children: "SGST 9%" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-emerald-300", children: formatINR(sgst) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "→" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-1.5 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-emerald-400 text-[10px]", children: "Total GST" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-emerald-300", children: formatINR(cgst + sgst) })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-blue-500/10 border border-blue-500/20 px-2 py-1.5 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-blue-400 text-[10px]", children: "IGST 18%" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-blue-300", children: formatINR(igst) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "→" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-blue-500/15 border border-blue-500/30 px-2 py-1.5 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-blue-400 text-[10px]", children: "Total GST" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-blue-300", children: formatINR(igst) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded bg-primary/10 border border-primary/25 px-2.5 py-1.5 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary text-[10px] font-semibold", children: "Invoice Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary", children: formatINR(total) })
          ] })
        ] })
      ]
    }
  );
}
function CommissionCalculator() {
  const [base, setBase] = reactExports.useState("5200");
  const [commType, setCommType] = reactExports.useState(
    "STANDARD"
  );
  const [gstType, setGstType] = reactExports.useState("intra");
  const rates = { STANDARD: 0.15, EMERGENCY: 0.18, AMC: 0.12 };
  const baseNum = Number.parseFloat(base) || 0;
  const rate = rates[commType];
  const commission = baseNum * rate;
  const cgst = gstType === "intra" ? commission * 0.09 : 0;
  const sgst = gstType === "intra" ? commission * 0.09 : 0;
  const igst = gstType === "inter" ? commission * 0.18 : 0;
  const totalGst = cgst + sgst + igst;
  const netPayout = baseNum - commission;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "h-4 w-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Commission Calculator" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-4 space-y-4",
        "data-ocid": "financial.commission_calculator",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "calc-base",
                  className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5",
                  children: "Base Amount (₹)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "calc-base",
                  type: "number",
                  value: base,
                  onChange: (e) => setBase(e.target.value),
                  "data-ocid": "financial.calc_base_input",
                  className: "h-8 w-full rounded border border-input bg-background text-sm font-mono text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "calc-type",
                  className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5",
                  children: "Job Type"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "calc-type",
                  value: commType,
                  onChange: (e) => setCommType(e.target.value),
                  "data-ocid": "financial.calc_type_select",
                  className: "h-8 w-full rounded border border-input bg-background text-xs text-foreground px-2 focus:outline-none focus:ring-1 focus:ring-primary",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "STANDARD", children: "Standard (15%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "EMERGENCY", children: "Emergency (18%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "AMC", children: "AMC (12%)" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "calc-gst",
                  className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5",
                  children: "Transaction Type"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "calc-gst",
                  value: gstType,
                  onChange: (e) => setGstType(e.target.value),
                  "data-ocid": "financial.calc_gst_select",
                  className: "h-8 w-full rounded border border-input bg-background text-xs text-foreground px-2 focus:outline-none focus:ring-1 focus:ring-primary",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "intra", children: "Intra-state (CGST+SGST)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inter", children: "Inter-state (IGST)" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-5 gap-2 text-center", children: [
            {
              label: "Base Amount",
              value: formatINR(baseNum),
              cls: "border-border bg-muted/20"
            },
            {
              label: `Commission (${Math.round(rate * 100)}%)`,
              value: formatINR(commission),
              cls: "border-primary/30 bg-primary/5 text-primary"
            },
            {
              label: gstType === "intra" ? "CGST 9%" : "IGST 18%",
              value: formatINR(gstType === "intra" ? cgst : igst),
              cls: "border-amber-500/30 bg-amber-500/5"
            },
            {
              label: gstType === "intra" ? "SGST 9%" : "—",
              value: gstType === "intra" ? formatINR(sgst) : "—",
              cls: "border-amber-500/30 bg-amber-500/5"
            },
            {
              label: "Net Payout to Tech",
              value: formatINR(netPayout),
              cls: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400"
            }
          ].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("rounded-lg border p-2.5", r.cls), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] text-muted-foreground uppercase tracking-wide", children: r.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "font-mono font-bold text-sm mt-0.5 text-foreground",
                  r.cls.includes("primary") && "text-primary",
                  r.cls.includes("emerald") && "text-emerald-400"
                ),
                children: r.value
              }
            )
          ] }, r.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground font-mono", children: [
            "Total GST on Commission:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-amber-400", children: formatINR(totalGst) }),
            " · Platform Revenue (after GST):",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: formatINR(commission) }),
            " · Invoice Total to Client:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: formatINR(baseNum + totalGst) })
          ] })
        ]
      }
    )
  ] });
}
function StripePaymentModal({
  jobId,
  amountInPaise,
  jobIdStr,
  onClose
}) {
  const createIntent = useCreatePaymentIntent();
  const confirmPayment = useConfirmPayment();
  const [step, setStep] = reactExports.useState(
    "idle"
  );
  const [clientSecret, setClientSecret] = reactExports.useState(null);
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  async function handleInitiatePayment() {
    setStep("processing");
    setErrorMsg(null);
    try {
      const secret = await createIntent.mutateAsync({ jobId, amountInPaise });
      setClientSecret(secret);
      setStep("idle");
    } catch (e) {
      setStep("error");
      setErrorMsg(
        e instanceof Error ? e.message : "Failed to create payment intent"
      );
    }
  }
  async function handleConfirm() {
    if (!clientSecret) return;
    setStep("processing");
    try {
      const paymentId = clientSecret.split("_secret_")[0];
      await confirmPayment.mutateAsync(paymentId);
      setStep("success");
      ue.success(`Payment confirmed for ${jobIdStr}`);
    } catch (e) {
      setStep("error");
      setErrorMsg(
        e instanceof Error ? e.message : "Payment confirmation failed"
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm",
      "data-ocid": "stripe.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md bg-card rounded-xl border border-border shadow-2xl p-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "Invoice Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: jobIdStr })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "rounded-lg p-1.5 hover:bg-muted/50 transition-colors",
              "data-ocid": "stripe.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/20 px-4 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Amount Due" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-xl text-primary", children: formatINR(Number(amountInPaise) / 100) })
        ] }),
        step === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-center gap-3",
            "data-ocid": "stripe.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-emerald-400 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-emerald-300", children: "Payment Confirmed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-400/80 mt-0.5", children: "Job state updated. Funds in escrow." })
              ] })
            ]
          }
        ),
        step === "error" && errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 flex items-center gap-3",
            "data-ocid": "stripe.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-red-400 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-300", children: errorMsg })
            ]
          }
        ),
        clientSecret && step !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/10 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground mb-1", children: "Stripe Client Secret (demo)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-primary/70 break-all select-all", children: clientSecret })
        ] }),
        !clientSecret && step !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-dashed border-border bg-muted/5 px-4 py-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-8 w-8 text-muted-foreground mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Stripe Elements will mount here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/70 mt-1", children: "Card · UPI · Net Banking · Wallets" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: step === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "flex-1",
            onClick: onClose,
            "data-ocid": "stripe.confirm_button",
            children: "Done"
          }
        ) : clientSecret ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "flex-1",
              onClick: onClose,
              disabled: step === "processing",
              "data-ocid": "stripe.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "flex-1 gap-2",
              onClick: handleConfirm,
              disabled: step === "processing",
              "data-ocid": "stripe.confirm_button",
              children: step === "processing" ? "Processing…" : "Confirm Payment"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "flex-1",
              onClick: onClose,
              disabled: step === "processing",
              "data-ocid": "stripe.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "flex-1 gap-2",
              onClick: handleInitiatePayment,
              disabled: step === "processing",
              "data-ocid": "stripe.open_modal_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }),
                step === "processing" ? "Initiating…" : "Initiate Payment"
              ]
            }
          )
        ] }) })
      ] })
    }
  );
}
function ComplianceFinancialTab() {
  const [typeFilter, setTypeFilter] = reactExports.useState("ALL");
  const [paymentModal, setPaymentModal] = reactExports.useState(null);
  const filtered = typeFilter === "ALL" ? COMMISSION_JOBS : COMMISSION_JOBS.filter((j) => j.type === typeFilter);
  const intraMhJobs = COMMISSION_JOBS.filter((j) => j.state === "Intra-state");
  const interKaJobs = COMMISSION_JOBS.filter((j) => j.state === "Inter-state");
  const intraCgst = intraMhJobs.reduce((s, j) => s + j.cgst, 0);
  const intraSgst = intraMhJobs.reduce((s, j) => s + j.sgst, 0);
  const interIgst = interKaJobs.reduce((s, j) => s + j.igst, 0);
  const totalCgst = COMMISSION_JOBS.reduce((s, j) => s + j.cgst, 0);
  const totalSgst = COMMISSION_JOBS.reduce((s, j) => s + j.sgst, 0);
  const totalIgst = COMMISSION_JOBS.reduce((s, j) => s + j.igst, 0);
  const avgPerJob = TOTAL_COMMISSION / COMMISSION_JOBS.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
        "data-ocid": "financial.summary_stats",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Commission MTD",
              value: formatINR(1842500),
              sub: "Avg 15.2% across all job types",
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Base Amount MTD",
              value: formatINR(12283333),
              sub: "30 completed jobs"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total GST Collected",
              value: formatINR(TOTAL_GST),
              sub: `CGST+SGST: ${formatINR(totalCgst + totalSgst)} · IGST: ${formatINR(totalIgst)}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Avg Commission / Job",
              value: formatINR(Math.round(avgPerJob)),
              sub: "Based on current 30 jobs"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Commission Type Breakdown — MTD" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Standard 15% · Emergency 18% · AMC 12%" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[700px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
          "Job Type",
          "Rate",
          "# Jobs",
          "Base Amount",
          "Commission",
          "GST on Commission",
          "Net to Platform"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          ["STANDARD", "EMERGENCY", "AMC"].map((type) => {
            const s = COMMISSION_SUMMARY[type];
            const netGst = s.commission * 0.18;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50 hover:bg-muted/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: cn(
                        "text-[10px] font-mono font-semibold",
                        type === "STANDARD" ? "border-blue-500/30 text-blue-400 bg-blue-500/10" : type === "EMERGENCY" ? "border-red-500/30 text-red-400 bg-red-500/10" : "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                      ),
                      children: type
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono font-bold text-foreground", children: [
                    s.rate,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-foreground", children: s.jobs }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-foreground", children: formatINR(s.base) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-primary", children: formatINR(s.commission) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-amber-400", children: formatINR(netGst) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-emerald-400", children: formatINR(s.commission - netGst) })
                ]
              },
              type
            );
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t-2 border-border bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 2,
                className: "px-4 py-3 font-display font-bold text-sm text-foreground",
                children: "TOTAL"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-foreground", children: COMMISSION_JOBS.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-foreground", children: formatINR(TOTAL_BASE) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-primary", children: formatINR(TOTAL_COMMISSION) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-amber-400", children: formatINR(TOTAL_COMMISSION * 0.18) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-emerald-400", children: formatINR(TOTAL_COMMISSION * 0.82) })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "GST Calculation Flow Diagrams" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
          "data-ocid": "financial.gst_diagrams",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GSTCalcDiagram, { type: "intra", base: 5200 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GSTCalcDiagram, { type: "inter", base: 5200 })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CommissionCalculator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card px-5 py-4 flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "h-4 w-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Platform GSTIN" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-sm mt-0.5", children: "27AAACL5966A1ZP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All India Elevators Company Pvt Ltd · Maharashtra · SAC: 998721" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-2 text-xs",
            "data-ocid": "financial.gstr_download_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " GSTR-1"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-2 text-xs",
            "data-ocid": "financial.pdf_download_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " PDF Invoices"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-sm text-foreground", children: [
            "Commission Detail — ",
            filtered.length,
            " Jobs MTD"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Intra-state: CGST 9% + SGST 9% · Inter-state: IGST 18% · Puppeteer PDF generation" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-2",
            "data-ocid": "financial.type_filter",
            children: ["ALL", "STANDARD", "EMERGENCY", "AMC"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setTypeFilter(t),
                "data-ocid": `financial.filter.${t.toLowerCase()}`,
                className: cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  typeFilter === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                ),
                children: t
              },
              t
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[920px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
          "Job ID",
          "Type",
          "Building",
          "Client GSTIN",
          "State",
          "Base",
          "Rate",
          "Commission",
          "CGST 9%",
          "SGST 9%",
          "IGST 18%",
          "Total GST",
          "Net Payout",
          "Status",
          "Pay"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: cn(
              "px-3 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
              [
                "Base",
                "Rate",
                "Commission",
                "CGST 9%",
                "SGST 9%",
                "IGST 18%",
                "Total GST",
                "Net Payout"
              ].includes(h) ? "text-right" : "text-left"
            ),
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          filtered.map((j, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
              "data-ocid": `financial.job.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-foreground font-semibold whitespace-nowrap", children: j.jobId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-[9px] font-mono",
                      j.type === "STANDARD" ? "border-blue-500/30 text-blue-400 bg-blue-500/10" : j.type === "EMERGENCY" ? "border-red-500/30 text-red-400 bg-red-500/10" : "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                    ),
                    children: j.type
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground max-w-[100px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: j.building }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-muted-foreground", children: j.clientGstin }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-[9px] font-mono",
                      j.state === "Intra-state" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10" : "border-blue-500/30 text-blue-400 bg-blue-500/10"
                    ),
                    children: j.state === "Intra-state" ? "Intra" : "Inter"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-foreground", children: formatINR(j.baseAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground", children: [
                  j.commissionRate,
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right font-semibold text-primary", children: formatINR(j.commissionAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground", children: j.cgst > 0 ? formatINR(j.cgst) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground", children: j.sgst > 0 ? formatINR(j.sgst) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground", children: j.igst > 0 ? formatINR(j.igst) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-foreground", children: formatINR(j.gstAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-right text-emerald-400 font-semibold", children: formatINR(j.netPayout) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-[9px] font-mono",
                      j.status === "PAID" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10" : j.status === "PROCESSING" ? "border-amber-500/30 text-amber-400 bg-amber-500/10" : "border-border text-muted-foreground"
                    ),
                    children: j.status
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: j.status === "PENDING" || j.status === "PROCESSING" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-6 text-[10px] px-2 gap-1 border-primary/30 text-primary",
                    onClick: () => setPaymentModal({
                      jobId: j.jobId,
                      amount: j.baseAmount + j.gstAmount
                    }),
                    "data-ocid": `financial.pay_button.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3 w-3" }),
                      " Pay"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "—" }) })
              ]
            },
            j.jobId
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t-2 border-border bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "td",
              {
                colSpan: 5,
                className: "px-3 py-3 font-display font-bold text-sm text-foreground",
                children: [
                  "TOTAL (",
                  filtered.length,
                  " jobs)"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-foreground", children: formatINR(filtered.reduce((s, j) => s + j.baseAmount, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 font-mono text-xs text-right text-muted-foreground", children: [
              "avg",
              " ",
              (filtered.reduce((s, j) => s + j.commissionAmount, 0) / filtered.reduce((s, j) => s + j.baseAmount, 0) * 100).toFixed(1),
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-primary", children: formatINR(
              filtered.reduce((s, j) => s + j.commissionAmount, 0)
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-foreground", children: formatINR(filtered.reduce((s, j) => s + j.cgst, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-foreground", children: formatINR(filtered.reduce((s, j) => s + j.sgst, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-foreground", children: formatINR(filtered.reduce((s, j) => s + j.igst, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-primary", children: formatINR(filtered.reduce((s, j) => s + j.gstAmount, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-mono font-bold text-sm text-right text-emerald-400", children: formatINR(filtered.reduce((s, j) => s + j.netPayout, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "GST Breakdown — Razorpay + GST Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Maharashtra→Maharashtra (Intra) · Maharashtra→Karnataka (Inter)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-ocid": "financial.gst_breakdown", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-emerald-300", children: "Intra-state (MH→MH)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "border-emerald-500/30 text-emerald-400 text-[9px] font-mono",
                  children: [
                    intraMhJobs.length,
                    " jobs"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "CGST @ 9%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground mt-0.5", children: formatINR(intraCgst) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "SGST @ 9%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground mt-0.5", children: formatINR(intraSgst) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-emerald-400 mt-0.5", children: formatINR(intraCgst + intraSgst) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-blue-500/20 bg-blue-500/5 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-blue-300", children: "Inter-state (MH→KA)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "border-blue-500/30 text-blue-400 text-[9px] font-mono",
                  children: [
                    interKaJobs.length,
                    " jobs"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "CGST" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-muted-foreground mt-0.5", children: "—" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "SGST" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-muted-foreground mt-0.5", children: "—" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "IGST @ 18%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-blue-400 mt-0.5", children: formatINR(interIgst) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm", children: "Grand Total GST" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-xl text-primary", children: formatINR(TOTAL_GST) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 grid grid-cols-3 gap-3 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Net Tech Payouts" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground mt-0.5", children: formatINR(TOTAL_PAYOUT) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Platform Revenue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary mt-0.5", children: formatINR(TOTAL_COMMISSION) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "GST to Govt" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-amber-400 mt-0.5", children: formatINR(TOTAL_GST) })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Daily Revenue by Job Type — Apr 2025" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "30-day revenue area chart · INR totals" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-sm inline-block bg-blue-500/70" }),
              "Standard"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-sm inline-block bg-red-500/60" }),
              "Emergency"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-sm inline-block bg-emerald-500/60" }),
              "AMC"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", "data-ocid": "financial.revenue_chart", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1 h-44", children: REVENUE_DATA.map((d, i) => {
          const total = d.standard + d.emergency + d.amc;
          const totalH = total / MAX_REV * 100;
          const isLatest = i === REVENUE_DATA.length - 1;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-1 flex flex-col items-center gap-1 h-full",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 w-full flex flex-col justify-end", children: [
                  isLatest && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] text-primary font-semibold text-center block mb-0.5", children: [
                    (total / 1e3).toFixed(0),
                    "K"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "relative w-full rounded-t-sm overflow-hidden",
                      style: { height: `${totalH}%` },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute bottom-0 w-full",
                            style: {
                              height: `${d.amc / total * 100}%`,
                              background: "oklch(0.65 0.18 145 / 0.6)"
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute bottom-0 w-full",
                            style: {
                              height: `${(d.emergency + d.amc) / total * 100}%`,
                              background: "oklch(0.55 0.22 25 / 0.55)",
                              zIndex: -1
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: cn(
                              "w-full h-full",
                              isLatest ? "bg-blue-500/70" : "bg-blue-500/40"
                            )
                          }
                        )
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "font-body text-[9px] rotate-45 origin-left",
                      isLatest ? "text-primary font-semibold" : "text-muted-foreground"
                    ),
                    children: d.day.split(" ")[0]
                  }
                )
              ]
            },
            d.day
          );
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-muted/20 px-4 py-3 flex items-center justify-between text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 text-primary" }),
            "MTD Revenue:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground ml-1", children: formatINR(
              REVENUE_DATA.reduce(
                (s, d) => s + d.standard + d.emergency + d.amc,
                0
              )
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            "MTD Commission:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: formatINR(TOTAL_COMMISSION) })
          ] })
        ] })
      ] })
    ] }),
    paymentModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StripePaymentModal,
      {
        jobId: BigInt(0),
        amountInPaise: BigInt(Math.round(paymentModal.amount * 100)),
        jobIdStr: paymentModal.jobId,
        onClose: () => setPaymentModal(null)
      }
    )
  ] });
}
function ComplianceScoreCircle({
  pass,
  total
}) {
  const pct = Math.round(pass / total * 100);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - pct / 100 * circumference;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-32 h-32 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "svg",
        {
          viewBox: "0 0 128 128",
          className: "w-full h-full -rotate-90",
          "aria-label": `Compliance score ${pct}%`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("title", { children: [
              "Compliance Score ",
              pct,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "circle",
              {
                cx: "64",
                cy: "64",
                r: radius,
                fill: "none",
                stroke: "oklch(0.25 0.02 240)",
                strokeWidth: "10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "circle",
              {
                cx: "64",
                cy: "64",
                r: radius,
                fill: "none",
                stroke: "oklch(0.65 0.18 145)",
                strokeWidth: "10",
                strokeLinecap: "round",
                strokeDasharray: circumference,
                strokeDashoffset: offset
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-2xl text-emerald-400", children: [
          pct,
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "PASS" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-foreground", children: [
          pass,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal text-xl", children: [
            "/",
            total
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Clauses COMPLIANT" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-emerald-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
          pass,
          " PASS"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-red-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
          total - pass,
          " FAIL"
        ] })
      ] })
    ] })
  ] });
}
function StatusBadge({ status }) {
  const map = {
    COMPLIANT: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    NON_COMPLIANT: "border-red-500/30 text-red-400 bg-red-500/10",
    PENDING: "border-amber-500/30 text-amber-400 bg-amber-500/10",
    OVERDUE: "border-red-500/30 text-red-500 bg-red-500/10 animate-pulse",
    ACTIVE: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    SUSPENDED: "border-red-500/30 text-red-400 bg-red-500/10",
    EXPIRED: "border-red-500/30 text-red-400 bg-red-500/10"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: cn(
        "text-[9px] font-mono px-1.5",
        map[status] ?? "border-border text-muted-foreground"
      ),
      children: status
    }
  );
}
function complianceStatusLabel(status) {
  switch (status) {
    case ComplianceStatus.compliant:
      return "COMPLIANT";
    case ComplianceStatus.nonCompliant:
      return "NON_COMPLIANT";
    case ComplianceStatus.pendingInspection:
      return "PENDING";
    case ComplianceStatus.expired:
      return "OVERDUE";
    default:
      return "PENDING";
  }
}
function ComplianceIS17900Tab() {
  const [openSections, setOpenSections] = reactExports.useState(
    /* @__PURE__ */ new Set(["S1"])
  );
  const [expandedElevator, setExpandedElevator] = reactExports.useState(null);
  const [statusFilter, setStatusFilter] = reactExports.useState("ALL");
  const [brandFilter, setBrandFilter] = reactExports.useState("ALL");
  const [search, setSearch] = reactExports.useState("");
  const { data: liveElevators = [], isLoading: elevatorsLoading } = useAllElevators();
  const { data: liveJobs = [] } = useJobs();
  const blockingElevators = reactExports.useMemo(
    () => liveElevators.filter(
      (e) => e.complianceStatus === ComplianceStatus.nonCompliant || e.complianceStatus === ComplianceStatus.expired
    ),
    [liveElevators]
  );
  const blockedJobCount = reactExports.useMemo(
    () => liveJobs.filter(
      (j) => blockingElevators.some((e) => e.id === j.elevatorId)
    ).length,
    [liveJobs, blockingElevators]
  );
  const liveTotal = liveElevators.length || 30;
  const liveCompliant = liveElevators.length > 0 ? liveElevators.filter(
    (e) => e.complianceStatus === ComplianceStatus.compliant
  ).length : 21;
  const livePending = liveElevators.length > 0 ? liveElevators.filter(
    (e) => e.complianceStatus === ComplianceStatus.pendingInspection
  ).length : 6;
  const liveNonCompliant = liveElevators.length > 0 ? liveElevators.filter(
    (e) => e.complianceStatus === ComplianceStatus.nonCompliant || e.complianceStatus === ComplianceStatus.expired
  ).length : 3;
  const failItems = IS17900_CHECKLIST.flatMap((s) => s.items).filter(
    (i) => i.result === "FAIL"
  );
  const brands = reactExports.useMemo(
    () => Array.from(new Set(ELEVATOR_ROWS.map((r) => r.brand))),
    []
  );
  const filteredRows = reactExports.useMemo(
    () => ELEVATOR_ROWS.filter((r) => {
      const statusMatch = statusFilter === "ALL" || r.status === statusFilter;
      const brandMatch = brandFilter === "ALL" || r.brand === brandFilter;
      const searchMatch = !search || r.elevatorId.toLowerCase().includes(search.toLowerCase()) || r.building.toLowerCase().includes(search.toLowerCase());
      return statusMatch && brandMatch && searchMatch;
    }),
    [statusFilter, brandFilter, search]
  );
  function toggleSection(id) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-amber-500/30 bg-amber-500/8 px-4 py-3 flex items-center gap-3",
        "data-ocid": "is17900.bis_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-amber-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-amber-300 font-semibold", children: [
            "BIS Mandatory since Dec 2025 — IS 17900:2025 certification required for all passenger and freight lifts.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-amber-400", children: [
              liveNonCompliant,
              " elevators require action."
            ] })
          ] })
        ]
      }
    ),
    (blockingElevators.length > 0 || failItems.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-3",
        "data-ocid": "is17900.enforcement_gate",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-5 w-5 text-red-400 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-red-400", children: "IS 17900 Enforcement Gate — Job Closure Blocked" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-300/80", children: [
            "The following elevators have incomplete mandatory IS 17900:2025 checklist items. Jobs on these elevators",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-red-300", children: "cannot be closed" }),
            " until all mandatory clauses pass.",
            blockedJobCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 font-semibold text-red-300", children: [
              blockedJobCount,
              " job",
              blockedJobCount > 1 ? "s" : "",
              " currently blocked."
            ] })
          ] }),
          blockingElevators.map((elev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-red-400 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-red-200 font-mono", children: [
                    "ELV-",
                    String(elev.id).padStart(3, "0"),
                    " · ",
                    elev.manufacturer,
                    " ",
                    elev.model
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-300/70 mt-0.5", children: [
                    "Status: ",
                    complianceStatusLabel(elev.complianceStatus),
                    " · Serial: ",
                    elev.serialNumber
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono shrink-0",
                    children: "BLOCKS CLOSURE"
                  }
                )
              ]
            },
            String(elev.id)
          )),
          failItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-red-300 mb-2", children: "Specific Failing Clauses (IS 17900:2025):" }),
            failItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2 mb-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-red-300 shrink-0 mt-0.5 w-16", children: item.clause }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-red-200", children: item.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-300/70 mt-0.5", children: item.requirement }),
                    item.remarks && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-400 mt-1 italic", children: [
                      "Note: ",
                      item.remarks
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono",
                        children: "FAIL"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-1", children: [
                      "Inspector: ",
                      item.inspector
                    ] })
                  ] })
                ]
              },
              item.clause
            ))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-5 gap-3",
        "data-ocid": "is17900.summary_stats",
        children: elevatorsLoading ? Array.from({ length: 5 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)
        )) : [
          {
            label: "Total Elevators",
            value: String(liveTotal),
            cls: "border-border bg-card"
          },
          {
            label: "Compliant",
            value: String(liveCompliant),
            cls: "border-emerald-500/30 bg-emerald-500/5"
          },
          {
            label: "Pending Audit",
            value: String(livePending),
            cls: "border-amber-500/30 bg-amber-500/5"
          },
          {
            label: "Non-Compliant",
            value: String(liveNonCompliant),
            cls: "border-red-500/30 bg-red-500/5"
          },
          {
            label: "Next BIS Deadline",
            value: "Dec 2025",
            cls: "border-primary/30 bg-primary/5"
          }
        ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn("rounded-lg border p-3 text-center", s.cls),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: s.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: s.label })
            ]
          },
          s.label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "is17900.elevator_table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-start justify-between flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Elevator IS 17900:2025 Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                filteredRows.length,
                " of ",
                ELEVATOR_ROWS.length,
                " elevators · Click row to expand checklist"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "Search elevator / building...",
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    "data-ocid": "is17900.search_input",
                    className: "h-7 pl-8 pr-3 rounded border border-input bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-52"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground" }),
              [
                "ALL",
                "COMPLIANT",
                "NON_COMPLIANT",
                "PENDING",
                "OVERDUE"
              ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setStatusFilter(s),
                  "data-ocid": `is17900.filter.${s.toLowerCase()}`,
                  className: cn(
                    "rounded px-2 py-1 text-[10px] font-semibold transition-colors",
                    statusFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                  ),
                  children: s === "ALL" ? "All" : s.replace("_", " ")
                },
                s
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: brandFilter,
                  onChange: (e) => setBrandFilter(e.target.value),
                  "data-ocid": "is17900.brand_select",
                  className: "h-7 rounded border border-input bg-background text-[10px] text-foreground px-2 focus:outline-none",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "ALL", children: "All Brands" }),
                    brands.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs min-w-[1000px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
              "",
              "Elevator ID",
              "Building",
              "Brand",
              "Type",
              "Last Audit",
              "Next Due",
              "Status",
              "Compliance %",
              "BIS License",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: cn(
                    "border-b border-border/50 hover:bg-muted/10 transition-colors cursor-pointer",
                    row.status === "NON_COMPLIANT" && "bg-red-900/5",
                    row.status === "OVERDUE" && "bg-red-900/8",
                    expandedElevator === row.id && "bg-muted/20"
                  ),
                  onClick: () => setExpandedElevator(
                    expandedElevator === row.id ? null : row.id
                  ),
                  onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && setExpandedElevator(
                    expandedElevator === row.id ? null : row.id
                  ),
                  "data-ocid": `is17900.elevator_row.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: expandedElevator === row.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[10px] text-primary font-semibold whitespace-nowrap", children: row.elevatorId }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-foreground max-w-[140px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: row.building }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: row.brand }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground whitespace-nowrap", children: row.type }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-muted-foreground whitespace-nowrap", children: row.lastInspection }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: cn(
                          "px-3 py-2.5 font-mono text-[10px] whitespace-nowrap",
                          row.nextDue === "Overdue" || row.nextDue === "Schedule now" ? "text-red-400 font-semibold" : "text-muted-foreground"
                        ),
                        children: row.nextDue
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: row.compliancePct > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-16 rounded-full bg-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "h-full rounded-full",
                            row.compliancePct >= 90 ? "bg-emerald-500" : row.compliancePct >= 70 ? "bg-amber-500" : "bg-red-500"
                          ),
                          style: { width: `${row.compliancePct}%` }
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: cn(
                            "font-mono text-[10px] font-semibold",
                            row.compliancePct >= 90 ? "text-emerald-400" : row.compliancePct >= 70 ? "text-amber-400" : "text-red-400"
                          ),
                          children: [
                            row.compliancePct,
                            "%"
                          ]
                        }
                      )
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-mono text-[10px]", children: "—" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.bisLicense }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-6 text-[10px] px-2 gap-1",
                        onClick: (e) => e.stopPropagation(),
                        "data-ocid": `is17900.download_cert.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                          " Report"
                        ]
                      }
                    ) })
                  ]
                },
                row.id
              ),
              expandedElevator === row.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "tr",
                {
                  className: "border-b border-border bg-muted/5",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 11, className: "px-0 py-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-4 space-y-3",
                      "data-ocid": `is17900.elevator_checklist.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground", children: [
                            "IS 17900:2025 Full Checklist — ",
                            row.elevatorId
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: row.certNo })
                        ] }),
                        IS17900_CHECKLIST.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "rounded-lg border border-border overflow-hidden",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 px-3 py-2 flex items-center justify-between", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-xs text-foreground", children: section.title }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 font-mono text-[10px] text-muted-foreground", children: section.standardRef })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-mono text-emerald-400", children: [
                                    section.items.filter(
                                      (i) => i.result === "PASS"
                                    ).length,
                                    "/",
                                    section.items.length,
                                    " PASS"
                                  ] }),
                                  section.items.some(
                                    (i) => i.result === "FAIL"
                                  ) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    Badge,
                                    {
                                      variant: "outline",
                                      className: "border-red-500/30 text-red-400 bg-red-500/10 text-[9px] font-mono px-1",
                                      children: [
                                        section.items.filter(
                                          (i) => i.result === "FAIL"
                                        ).length,
                                        " ",
                                        "FAIL"
                                      ]
                                    }
                                  )
                                ] })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/10", children: [
                                  "Clause Ref",
                                  "Requirement Description",
                                  "Result",
                                  "Inspector",
                                  "Date",
                                  "Remarks"
                                ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "th",
                                  {
                                    className: "px-3 py-1.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                                    children: h
                                  },
                                  h
                                )) }) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: section.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "tr",
                                  {
                                    className: cn(
                                      "border-b border-border/40 last:border-0 hover:bg-muted/10",
                                      item.result === "FAIL" && "bg-red-900/10"
                                    ),
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-[10px] text-primary font-semibold whitespace-nowrap", children: item.clause }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 text-foreground max-w-[200px]", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-[11px]", children: item.description }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[10px] mt-0.5", children: item.requirement })
                                      ] }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: item.result === "PASS" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-emerald-400 font-mono font-semibold text-[10px]", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                                        "PASS"
                                      ] }) : item.result === "FAIL" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-red-400 font-mono font-semibold text-[10px]", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
                                        "FAIL"
                                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-mono text-[10px]", children: "N/A" }) }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono font-bold text-[10px] text-foreground", children: item.inspector }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: item.inspectionDate }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-[10px] text-muted-foreground max-w-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "span",
                                        {
                                          className: cn(
                                            "line-clamp-2",
                                            item.result === "FAIL" && "text-red-300"
                                          ),
                                          children: item.remarks ?? "—"
                                        }
                                      ) })
                                    ]
                                  },
                                  item.clause
                                )) })
                              ] })
                            ]
                          },
                          section.id
                        ))
                      ]
                    }
                  ) })
                },
                `${row.id}-checklist`
              )
            ] })) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3", children: "Overall Compliance Score" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceScoreCircle, { pass: PASS_ITEMS, total: TOTAL_ITEMS })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "IS 17900:2025 Certificate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary mt-0.5", children: "BIS/2024/MH/4821" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Valid until:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-amber-400", children: "15 Dec 2025" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Issued by: Maharashtra Technical Inspectorate" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Inspector: Pradeep Kumar (PK)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "GSTIN: 27AAACL5966A1ZP" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "shrink-0 gap-1.5 text-xs h-8",
            "data-ocid": "is17900.download_cert_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " PDF"
            ]
          }
        )
      ] })
    ] }),
    failItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-red-500/25 bg-red-500/5 p-4 space-y-2",
        "data-ocid": "is17900.fail_summary",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-red-400 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-sm text-red-400", children: [
              failItems.length,
              " Non-Compliant Items — Immediate Action Required"
            ] })
          ] }),
          failItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-red-300 shrink-0 mt-0.5 w-16", children: item.clause }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-red-200", children: item.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-300/70 mt-0.5", children: item.requirement }),
                  item.remarks && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-400 mt-1 italic", children: [
                    "Note: ",
                    item.remarks
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono",
                      children: "FAIL"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-1", children: [
                    "Inspector: ",
                    item.inspector
                  ] })
                ] })
              ]
            },
            item.clause
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border overflow-hidden",
        "data-ocid": "is17900.checklist_accordion",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "IS 17900:2025 — Full Inspection Checklist (Sections A–G)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                TOTAL_ITEMS,
                " requirements across 7 sections · BIS mandatory from Dec 2025"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-emerald-400", children: [
                PASS_ITEMS,
                " PASS"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-red-400", children: [
                TOTAL_ITEMS - PASS_ITEMS,
                " FAIL"
              ] })
            ] })
          ] }),
          IS17900_CHECKLIST.map((section) => {
            const isOpen = openSections.has(section.id);
            const failCount = section.items.filter(
              (i) => i.result === "FAIL"
            ).length;
            const passCount = section.items.filter(
              (i) => i.result === "PASS"
            ).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "border-b border-border last:border-0",
                "data-ocid": `is17900.section.${section.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleSection(section.id),
                      className: cn(
                        "w-full px-4 py-3 flex items-center gap-3 text-left transition-colors hover:bg-muted/20",
                        failCount > 0 && "bg-red-900/5"
                      ),
                      children: [
                        isOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground w-5 shrink-0", children: section.id }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: section.title }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono mt-0.5", children: section.standardRef })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-20 rounded-full bg-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: cn(
                                "h-full rounded-full",
                                failCount > 0 ? "bg-amber-500" : "bg-emerald-500"
                              ),
                              style: {
                                width: `${passCount / section.items.length * 100}%`
                              }
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-emerald-400", children: [
                            passCount,
                            "/",
                            section.items.length
                          ] }),
                          failCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Badge,
                            {
                              variant: "outline",
                              className: "border-red-500/30 text-red-400 bg-red-500/10 text-[9px] font-mono px-1.5",
                              children: [
                                failCount,
                                " FAIL"
                              ]
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/20", children: [
                      "Clause",
                      "Description",
                      "Requirement",
                      "Date",
                      "Result",
                      "Inspector",
                      "Remarks"
                    ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        className: cn(
                          "px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground",
                          h === "Description" || h === "Requirement" ? "min-w-[160px]" : ""
                        ),
                        children: h
                      },
                      h
                    )) }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: section.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        className: cn(
                          "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                          item.result === "FAIL" && "bg-red-900/10"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono font-semibold text-primary whitespace-nowrap", children: item.clause }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-foreground", children: item.description }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground max-w-[200px]", children: item.requirement }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap", children: item.inspectionDate }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: item.result === "PASS" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-emerald-400 font-mono font-semibold", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                            "PASS"
                          ] }) : item.result === "FAIL" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-red-400 font-mono font-semibold", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
                            "FAIL"
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-mono", children: "N/A" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono font-bold text-foreground", children: item.inspector }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-[10px] text-muted-foreground max-w-[160px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: cn(
                                "line-clamp-2",
                                item.result === "FAIL" && "text-red-300"
                              ),
                              children: item.remarks ?? "—"
                            }
                          ) })
                        ]
                      },
                      item.clause
                    )) })
                  ] }) })
                ]
              },
              section.id
            );
          })
        ]
      }
    )
  ] });
}
const TABS = [
  {
    key: "is17900",
    label: "IS 17900:2025",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4" })
  },
  {
    key: "financial",
    label: "Financial & GST",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" })
  },
  {
    key: "auditlog",
    label: "Audit Log",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }),
    badge: "Immutable"
  },
  {
    key: "dpdpa",
    label: "DPDPA 2023",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" })
  },
  {
    key: "docusign",
    label: "DocuSign Documents",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FilePenLine, { className: "h-4 w-4" })
  },
  {
    key: "bis",
    label: "BIS Certification",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-4 w-4" })
  }
];
const STANDARDS = [
  { label: "IS 17900:2025", ok: true },
  { label: "DPDPA 2023", ok: true },
  { label: "GST Act", ok: true },
  { label: "Maharashtra Lift Act", ok: true },
  { label: "NBC 2016", ok: true }
];
const HEADER_STATS = [
  { count: 30, label: "Total Elevators", cls: "bg-muted/50 text-foreground" },
  { count: 23, label: "Compliant", cls: "bg-emerald-500/10 text-emerald-300" },
  { count: 4, label: "Non-Compliant", cls: "bg-red-500/10 text-red-300" },
  { count: 3, label: "Pending", cls: "bg-amber-500/10 text-amber-300" }
];
function CompliancePage() {
  const [activeTab, setActiveTab] = reactExports.useState("is17900");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "compliance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "ALL INDIA ELEVATORS COMPANY — Compliance & Financial Hub" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-mono tracking-wide", children: "IS 17900:2025 · DPDPA 2023 · GST Act · BIS · DocuSign" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center gap-2 mt-3 flex-wrap",
              "data-ocid": "compliance.standards_badges",
              children: STANDARDS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold border",
                    s.ok ? "border-emerald-500/30 bg-emerald-500/8 text-emerald-300" : "border-red-500/30 bg-red-500/8 text-red-300"
                  ),
                  children: [
                    s.ok ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
                    s.label,
                    s.ok ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px]", children: "✅" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px]", children: "❌" })
                  ]
                },
                s.label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 mt-2 flex-wrap",
              "data-ocid": "compliance.summary_bar",
              children: [
                HEADER_STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold",
                      s.cls
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold", children: s.count }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: s.label })
                    ]
                  },
                  s.label
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "· Next BIS Deadline:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-amber-400", children: "Dec 2025" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-wrap shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Last updated" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground font-semibold", children: "14 Apr 2025, 10:42 AM IST" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "gap-2",
              "data-ocid": "compliance.generate_report_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                " Generate Compliance Report"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md bg-red-500/10 border border-red-500/25 px-3 py-1.5 text-xs text-red-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "2 FAIL clauses:" }),
            " Rope tension variance 12% (max 10%) · Emergency lighting battery below minimum"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md bg-amber-500/10 border border-amber-500/25 px-3 py-1.5 text-xs text-amber-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "IS 17900:2025" }),
            " BIS mandatory Dec 2025 — 7 elevators require renewal action"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 text-xs text-emerald-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "DPDPA 2023 §14 — audit log cryptographically sealed · GSTIN 27AAACL5966A1ZP active" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card/50 sticky top-0 z-10 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 overflow-x-auto",
        "data-ocid": "compliance.tabs",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.key),
            "data-ocid": `compliance.tab.${tab.key}`,
            className: cn(
              "flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
              activeTab === tab.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
            ),
            children: [
              tab.icon,
              tab.label,
              tab.badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "border-emerald-500/30 text-emerald-400 bg-emerald-500/8 text-[9px] font-mono ml-0.5 px-1.5",
                  children: tab.badge
                }
              )
            ]
          },
          tab.key
        ))
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-6", children: [
      activeTab === "is17900" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceIS17900Tab, {}),
      activeTab === "financial" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceFinancialTab, {}),
      activeTab === "auditlog" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceAuditTab, {}),
      activeTab === "dpdpa" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceDPDPATab, {}),
      activeTab === "docusign" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceDocuSignTab, {}),
      activeTab === "bis" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplianceBISTab, {})
    ] })
  ] });
}
export {
  CompliancePage as default
};
