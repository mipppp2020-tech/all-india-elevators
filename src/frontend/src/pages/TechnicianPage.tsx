import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Bell,
  Bot,
  Building2,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Database,
  FileText,
  Fingerprint,
  IndianRupee,
  Lock,
  MapPin,
  MessageSquare,
  Navigation,
  PenLine,
  Plus,
  RefreshCw,
  Send,
  Shield,
  Smartphone,
  Star,
  TrendingUp,
  Wallet,
  Wifi,
  WifiOff,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { JobState } from "../backend";
import {
  useJobs,
  usePayoutSummary,
  useUpdateJobState,
} from "../lib/useCanister";
import { useAuthStore } from "../store/authStore";

// ─── Types ────────────────────────────────────────────────────────────────────

type MainTab = "jobs" | "active" | "earnings" | "ai";
type JobSubTab = "new" | "active" | "completed";
type ActiveStep = 1 | 2 | 3 | 4 | 5;
type PPEStatus = "detected" | "not_detected" | "pending";
type ChecklistStatus = "pass" | "fail" | "warn" | "na" | "pending";

// ─── Job Data ─────────────────────────────────────────────────────────────────

interface NewJob {
  id: string;
  jobNumber: string;
  type: "Standard" | "Emergency" | "AMC";
  priority: "Critical" | "High" | "Medium" | "Low";
  buildingName: string;
  city: string;
  elevatorBrand: string;
  elevatorType: string;
  issue: string;
  estimatedEarnings: number;
  commissionRate: number;
  slaDue: string;
  distance: string;
}

interface ActiveJob {
  id: string;
  jobNumber: string;
  buildingName: string;
  type: "Standard" | "Emergency" | "AMC";
  priority: "Critical" | "High" | "Medium" | "Low";
  progress: number;
  currentState: string;
  elapsed: string;
  city: string;
}

interface CompletedJob {
  id: string;
  jobNumber: string;
  buildingName: string;
  completionDate: string;
  rating: number;
  earnedAmount: number;
}

const NEW_JOBS: NewJob[] = [
  {
    id: "nj1",
    jobNumber: "JOB-2024-0849",
    type: "Standard",
    priority: "High",
    buildingName: "Prestige Techpark",
    city: "Bengaluru",
    elevatorBrand: "Otis",
    elevatorType: "Gen2 Comfort",
    issue: "Door not closing properly on floor 5",
    estimatedEarnings: 3200,
    commissionRate: 15,
    slaDue: "Due in 2h 30m",
    distance: "2.3 km away",
  },
  {
    id: "nj2",
    jobNumber: "JOB-2024-0850",
    type: "AMC",
    priority: "Medium",
    buildingName: "Embassy Manyata",
    city: "Bengaluru",
    elevatorBrand: "Schindler",
    elevatorType: "3300 AP",
    issue: "Annual maintenance inspection (IS 17900)",
    estimatedEarnings: 2800,
    commissionRate: 12,
    slaDue: "Due in 4h",
    distance: "5.7 km away",
  },
  {
    id: "nj3",
    jobNumber: "JOB-2024-0852",
    type: "Emergency",
    priority: "Critical",
    buildingName: "World Trade Centre",
    city: "Mumbai",
    elevatorBrand: "ThyssenKrupp",
    elevatorType: "Evolution 200",
    issue: "Elevator stuck between floors 8-9 — passengers inside",
    estimatedEarnings: 6800,
    commissionRate: 18,
    slaDue: "Due in 30m",
    distance: "0.8 km away",
  },
  {
    id: "nj4",
    jobNumber: "JOB-2024-0854",
    type: "Standard",
    priority: "Medium",
    buildingName: "Oberoi Garden City",
    city: "Mumbai",
    elevatorBrand: "KONE",
    elevatorType: "MonoSpace 700",
    issue: "Unusual noise during ascent — vibration reported",
    estimatedEarnings: 2900,
    commissionRate: 15,
    slaDue: "Due in 6h",
    distance: "3.2 km away",
  },
  {
    id: "nj5",
    jobNumber: "JOB-2024-0855",
    type: "AMC",
    priority: "Low",
    buildingName: "Hiranandani Estate",
    city: "Thane",
    elevatorBrand: "Mitsubishi",
    elevatorType: "NexWay",
    issue: "Scheduled quarterly maintenance check",
    estimatedEarnings: 2200,
    commissionRate: 12,
    slaDue: "Due tomorrow",
    distance: "12.4 km away",
  },
];

const ACTIVE_JOBS: ActiveJob[] = [
  {
    id: "aj1",
    jobNumber: "JOB-2024-0847",
    buildingName: "DLF Cyber City",
    type: "Standard",
    priority: "Critical",
    progress: 45,
    currentState: "IS 17900 Checklist",
    elapsed: "01:12",
    city: "Gurugram",
  },
  {
    id: "aj2",
    jobNumber: "JOB-2024-0844",
    buildingName: "Godrej BKC",
    type: "Emergency",
    priority: "High",
    progress: 80,
    currentState: "Digital Sign-off",
    elapsed: "02:34",
    city: "Mumbai",
  },
  {
    id: "aj3",
    jobNumber: "JOB-2024-0841",
    buildingName: "Phoenix Marketcity",
    type: "AMC",
    priority: "Medium",
    progress: 20,
    currentState: "PPE Safety Check",
    elapsed: "00:28",
    city: "Chennai",
  },
];

const COMPLETED_JOBS: CompletedJob[] = [
  {
    id: "cj1",
    jobNumber: "JOB-2024-0843",
    buildingName: "Oberoi Tower, Mumbai",
    completionDate: "Apr 15, 2025 · 11:30 AM",
    rating: 5,
    earnedAmount: 3230,
  },
  {
    id: "cj2",
    jobNumber: "JOB-2024-0841",
    buildingName: "Godrej BKC, Mumbai",
    completionDate: "Apr 15, 2025 · 09:15 AM",
    rating: 4,
    earnedAmount: 2200,
  },
  {
    id: "cj3",
    jobNumber: "JOB-2024-0837",
    buildingName: "DLF Tower A, Gurugram",
    completionDate: "Apr 14, 2025 · 04:45 PM",
    rating: 5,
    earnedAmount: 4100,
  },
  {
    id: "cj4",
    jobNumber: "JOB-2024-0835",
    buildingName: "Hiranandani Gardens, Thane",
    completionDate: "Apr 14, 2025 · 02:20 PM",
    rating: 4,
    earnedAmount: 2464,
  },
];

// ─── PPE Items ─────────────────────────────────────────────────────────────────

interface PPEItem {
  name: string;
  status: PPEStatus;
  confidence?: number;
  mandatory: boolean;
}

const PPE_INITIAL: PPEItem[] = [
  {
    name: "Safety Helmet",
    status: "detected",
    confidence: 96.2,
    mandatory: true,
  },
  {
    name: "Safety Harness",
    status: "detected",
    confidence: 91.8,
    mandatory: true,
  },
  {
    name: "Work Gloves",
    status: "detected",
    confidence: 88.3,
    mandatory: true,
  },
  {
    name: "Safety Boots",
    status: "detected",
    confidence: 93.1,
    mandatory: true,
  },
  {
    name: "Reflective Vest",
    status: "detected",
    confidence: 87.4,
    mandatory: true,
  },
  {
    name: "Hard Toe Guard",
    status: "not_detected",
    confidence: 12.1,
    mandatory: true,
  },
];

// ─── IS 17900:2025 Checklist Sections ──────────────────────────────────────────

interface ChecklistItem {
  clause: string;
  label: string;
  status: ChecklistStatus;
  remarks?: string;
}

interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    id: "A",
    title: "Section A — Pre-Work Safety",
    items: [
      {
        clause: "Clause 4.1.2",
        label: "Lock out / Tag out procedure",
        status: "pass",
      },
      { clause: "Clause 4.1.3", label: "Emergency stop test", status: "pass" },
      {
        clause: "Clause 4.2.1",
        label: "Pit access restricted",
        status: "pass",
      },
      {
        clause: "Clause 4.2.2",
        label: "Warning signs displayed",
        status: "pass",
      },
      {
        clause: "Clause 4.2.3",
        label: "Toolbox talk completed",
        status: "pass",
      },
    ],
  },
  {
    id: "B",
    title: "Section B — Machine Room Inspection",
    items: [
      {
        clause: "Clause 5.1.1",
        label: "Machine room access secured",
        status: "pass",
      },
      {
        clause: "Clause 5.1.2",
        label: "Control panel clean and labeled",
        status: "pass",
      },
      {
        clause: "Clause 5.2.1",
        label: "Oil levels checked",
        status: "fail",
        remarks: "Level below minimum",
      },
      {
        clause: "Clause 5.2.2",
        label: "Emergency lighting functional",
        status: "pass",
      },
      {
        clause: "Clause 5.3.1",
        label: "Drive unit vibration normal",
        status: "pass",
      },
      {
        clause: "Clause 5.3.2",
        label: "Brake system inspection",
        status: "warn",
        remarks: "Wear indicator at 75%",
      },
      {
        clause: "Clause 5.3.3",
        label: "Motor temperature: 42°C",
        status: "pass",
      },
      {
        clause: "Clause 5.3.4",
        label: "Safety contactor verified",
        status: "pass",
      },
    ],
  },
  {
    id: "C",
    title: "Section C — Control System",
    items: [
      {
        clause: "Clause 6.1.1",
        label: "Main controller board inspection",
        status: "pass",
      },
      {
        clause: "Clause 6.1.2",
        label: "VVVF drive parameters verified",
        status: "pass",
      },
      {
        clause: "Clause 6.2.1",
        label: "Emergency stop circuit tested",
        status: "pass",
      },
      {
        clause: "Clause 6.2.2",
        label: "Overload protection functional",
        status: "pass",
      },
      {
        clause: "Clause 6.3.1",
        label: "Communication bus integrity",
        status: "pass",
      },
      {
        clause: "Clause 6.3.2",
        label: "Earthing continuity verified",
        status: "pass",
      },
    ],
  },
  {
    id: "D",
    title: "Section D — Safety Systems",
    items: [
      {
        clause: "Clause 7.1.1",
        label: "Overspeed governor test",
        status: "pass",
      },
      {
        clause: "Clause 7.1.2",
        label: "Safety gear (parachute) test",
        status: "pass",
      },
      {
        clause: "Clause 7.2.1",
        label: "Buffers in good condition",
        status: "pass",
      },
      {
        clause: "Clause 7.2.2",
        label: "Final limit switches functional",
        status: "pass",
      },
      {
        clause: "Clause 7.3.1",
        label: "Phase failure relay tested",
        status: "pass",
      },
      {
        clause: "Clause 7.3.2",
        label: "ARD (auto rescue device) test",
        status: "pass",
      },
      {
        clause: "Clause 7.4.1",
        label: "Load weighing device calibrated",
        status: "pending",
      },
    ],
  },
  {
    id: "E",
    title: "Section E — Door Mechanism",
    items: [
      {
        clause: "Clause 8.1.1",
        label: "Landing door alignment checked",
        status: "pass",
      },
      {
        clause: "Clause 8.1.2",
        label: "Door closing force measured",
        status: "pass",
      },
      {
        clause: "Clause 8.2.1",
        label: "Safety edge sensor functional",
        status: "pass",
      },
      {
        clause: "Clause 8.2.2",
        label: "Door lock interlock verified",
        status: "pass",
      },
      {
        clause: "Clause 8.3.1",
        label: "Sill gap within tolerance",
        status: "pass",
      },
    ],
  },
  {
    id: "F",
    title: "Section F — Pit Inspection",
    items: [
      {
        clause: "Clause 9.1.1",
        label: "Pit lighting operational",
        status: "pass",
      },
      {
        clause: "Clause 9.1.2",
        label: "Pit ladder safety check",
        status: "pass",
      },
      {
        clause: "Clause 9.2.1",
        label: "Bottom buffer condition",
        status: "pass",
      },
      {
        clause: "Clause 9.2.2",
        label: "Compensation rope tensioner",
        status: "pass",
      },
      {
        clause: "Clause 9.3.1",
        label: "Water / seepage check",
        status: "pass",
      },
      {
        clause: "Clause 9.3.2",
        label: "Pit depth clearance measured",
        status: "pass",
      },
    ],
  },
  {
    id: "G",
    title: "Section G — Cabin Inspection",
    items: [
      {
        clause: "Clause 10.1.1",
        label: "Cabin lighting functional",
        status: "pass",
      },
      {
        clause: "Clause 10.1.2",
        label: "Emergency intercom tested",
        status: "pass",
      },
      {
        clause: "Clause 10.2.1",
        label: "Floor indicator display working",
        status: "pass",
      },
      {
        clause: "Clause 10.2.2",
        label: "Ventilation system functional",
        status: "pass",
      },
    ],
  },
];

// ─── Parts Used ───────────────────────────────────────────────────────────────

const PARTS_USED = [
  {
    sku: "KONE-OIL-32",
    name: "Hydraulic Oil 32 Grade (5L)",
    qty: 1,
    unitCost: 850,
    total: 850,
  },
  {
    sku: "KONE-FLT-BRAKE",
    name: "Brake Lining Filter",
    qty: 2,
    unitCost: 320,
    total: 640,
  },
];

// ─── Payout History ───────────────────────────────────────────────────────────

const PAYOUTS = [
  {
    date: "Jan 9",
    amount: 22170,
    jobs: 8,
    method: "IMPS",
    ref: "rpay_N8K7M6P",
    status: "PAID",
  },
  {
    date: "Jan 2",
    amount: 18340,
    jobs: 6,
    method: "NEFT",
    ref: "rpay_M7J6L5O",
    status: "PAID",
  },
  {
    date: "Dec 26",
    amount: 31240,
    jobs: 11,
    method: "IMPS",
    ref: "rpay_L6I5K4N",
    status: "PAID",
  },
  {
    date: "Dec 19",
    amount: 24800,
    jobs: 9,
    method: "NEFT",
    ref: "rpay_K5H4J3M",
    status: "PAID",
  },
  {
    date: "Dec 12",
    amount: 19600,
    jobs: 7,
    method: "IMPS",
    ref: "rpay_J4G3I2L",
    status: "PAID",
  },
  {
    date: "Dec 5",
    amount: 27300,
    jobs: 10,
    method: "NEFT",
    ref: "rpay_I3F2H1K",
    status: "PAID",
  },
  {
    date: "Nov 28",
    amount: 21450,
    jobs: 8,
    method: "IMPS",
    ref: "rpay_H2E1G0J",
    status: "PAID",
  },
  {
    date: "Nov 21",
    amount: 15800,
    jobs: 5,
    method: "NEFT",
    ref: "rpay_G1D0F9I",
    status: "PAID",
  },
  {
    date: "Nov 14",
    amount: 28900,
    jobs: 10,
    method: "IMPS",
    ref: "rpay_F0C9E8H",
    status: "PAID",
  },
  {
    date: "Nov 7",
    amount: 18250,
    jobs: 6,
    method: "NEFT",
    ref: "rpay_E9B8D7G",
    status: "PAID",
  },
];

// ─── AI Chat Messages ─────────────────────────────────────────────────────────

const AI_MESSAGES = [
  {
    role: "user" as const,
    text: "What is the IS 17900:2025 clause for brake inspection?",
    time: "10:02 AM",
  },
  {
    role: "ai" as const,
    text: "For KONE brake inspection, refer to Clause 5.3.2 of IS 17900:2025. Check brake lining wear indicator — replace if wear exceeds 75%. Document in Section B of your checklist. Recommended torque for brake spring adjustment: 12–15 Nm. Always test brake hold force after adjustment per Annex C.",
    time: "10:02 AM",
  },
  {
    role: "user" as const,
    text: "Lookup spare parts for KONE Traction Motor overhaul",
    time: "10:04 AM",
    isOem: false,
  },
  {
    role: "ai" as const,
    text: "KONE KE300 Traction Motor overhaul kit: Part No. KONE-TM-OVH-4402. Components: motor brushes (×4), brush springs (×4), commutator resurfacing compound, bearing grease SAE-30. Nearest KONE India OEM depot: Andheri East (3.2 km). Lead time: same-day. Estimated cost: ₹3,800 + GST.",
    time: "10:04 AM",
    isOem: true,
  },
  {
    role: "user" as const,
    text: "What PPE is required for machine room access?",
    time: "10:08 AM",
  },
  {
    role: "ai" as const,
    text: "Per IS 17900:2025 Section 4.2 and BIS guidelines: Safety Helmet (EN 397), Full-body Safety Harness (IS 3521), Steel-toe Safety Boots (IS 15298), Cut-resistant Work Gloves, Reflective High-vis Vest, Hard Toe Guards. All 6 items are mandatory — no exemptions per BIS enforcement from Dec 2025.",
    time: "10:08 AM",
    isAlert: true,
  },
];

const QUICK_QUERIES = [
  "What is the IS 17900:2025 clause for brake inspection?",
  "Lookup spare parts for KONE Traction Motor overhaul",
  "Safety checklist for hydraulic lift pit inspection",
  "Explain DPDPA compliance for technician data collection",
  "What PPE is required for machine room access?",
];

// ─── Notification Center ───────────────────────────────────────────────────────

const NOTIFICATIONS = [
  {
    id: 1,
    title: "New Emergency Job",
    body: "World Trade Centre — elevator stuck",
    time: "2 min ago",
    type: "emergency",
  },
  {
    id: 2,
    title: "Payout Released",
    body: "₹3,230 credited via IMPS",
    time: "45 min ago",
    type: "payment",
  },
  {
    id: 3,
    title: "Compliance Alert",
    body: "IS 17900 re-certification due in 7 days",
    time: "2h ago",
    type: "warning",
  },
];

// ─── Helper Components ────────────────────────────────────────────────────────

function StepDot({
  step,
  status,
}: { step: number; status: "done" | "active" | "locked" }) {
  return (
    <div
      className={cn(
        "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0 transition-smooth",
        status === "done" &&
          "bg-emerald-500/20 border-emerald-400 text-emerald-300",
        status === "active" &&
          "bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_8px_oklch(0.72_0.16_55/0.4)]",
        status === "locked" &&
          "bg-muted/50 border-border text-muted-foreground",
      )}
    >
      {status === "done" ? <CheckCircle2 className="h-3.5 w-3.5" /> : step}
    </div>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 text-[9px] font-bold border",
        priority === "Critical"
          ? "bg-red-500/20 border-red-500/40 text-red-300"
          : priority === "High"
            ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
            : priority === "Medium"
              ? "bg-primary/15 border-primary/30 text-primary"
              : "bg-muted/30 border-border text-muted-foreground",
      )}
    >
      {priority}
    </span>
  );
}

function JobTypeBadge({ type }: { type: string }) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 text-[9px] font-bold border",
        type === "Emergency"
          ? "bg-red-500/15 border-red-500/30 text-red-300"
          : type === "AMC"
            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
            : "bg-primary/15 border-primary/30 text-primary",
      )}
    >
      {type}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TechnicianPage() {
  const principal = useAuthStore((s) => s.principal);

  // Backend data
  const { data: jobsData } = useJobs(null, null);
  const updateJobState = useUpdateJobState();
  const { data: payoutData } = usePayoutSummary(null);

  // Derived earnings from backend (paise → INR)
  const totalEarningsINR = payoutData
    ? Number(payoutData.totalPaise) / 100
    : null;
  const pendingEarningsINR = payoutData
    ? Number(payoutData.pendingPaise) / 100
    : null;
  const availableEarningsINR = payoutData
    ? Number(payoutData.availablePaise) / 100
    : null;

  // Live online/offline from navigator
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const [activeTab, setActiveTab] = useState<MainTab>("jobs");
  const [jobSubTab, setJobSubTab] = useState<JobSubTab>("new");
  const [activeStep, setActiveStep] = useState<ActiveStep>(1);
  const [aiInput, setAiInput] = useState("");
  const [jobCompleted, setJobCompleted] = useState(false);
  const [ppeItems, setPpeItems] = useState<PPEItem[]>(PPE_INITIAL);
  const [signatureConfirmed, setSignatureConfirmed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(6452); // 01:47:32

  // Checklist state
  const [checklistState, setChecklistState] = useState<
    Record<string, ChecklistStatus>
  >({});

  // Live elapsed timer
  useEffect(() => {
    if (activeTab === "active" && activeStep >= 3) {
      const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
      return () => clearInterval(timer);
    }
  }, [activeTab, activeStep]);

  const formatElapsed = (s: number) => {
    const h = Math.floor(s / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((s % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const ppeDetectedCount = ppeItems.filter(
    (p) => p.status === "detected",
  ).length;
  const allPpeVerified = ppeDetectedCount === ppeItems.length;

  const checklistKey = (sIdx: number, iIdx: number) => `${sIdx}-${iIdx}`;
  const getChecklistStatus = (
    sIdx: number,
    iIdx: number,
    def: ChecklistStatus,
  ) => checklistState[checklistKey(sIdx, iIdx)] ?? def;

  const totalItems = CHECKLIST_SECTIONS.reduce((a, s) => a + s.items.length, 0);
  const doneItems = CHECKLIST_SECTIONS.reduce(
    (total, section, sIdx) =>
      total +
      section.items.filter(
        (item, iIdx) =>
          getChecklistStatus(sIdx, iIdx, item.status) !== "pending",
      ).length,
    0,
  );

  // Financial: JOB-2024-0847 (Standard maintenance)
  const baseAmount = 5200;
  const commRate = 15;
  const commAmount = Math.round((baseAmount * commRate) / 100); // 780
  const gstOnComm = Math.round(commAmount * 0.18); // 140
  const tds = Math.round(baseAmount * 0.02); // 104
  const techPayout = baseAmount - commAmount; // 4280 (platform bears GST)

  const steps: { label: string; shortLabel: string; step: ActiveStep }[] = [
    { label: "PPE Safety Check", shortLabel: "Safety", step: 1 },
    { label: "IS 17900:2025", shortLabel: "Checklist", step: 2 },
    { label: "Work Log", shortLabel: "Work Log", step: 3 },
    { label: "Digital Sign-off", shortLabel: "Sign-off", step: 4 },
    { label: "Payment Release", shortLabel: "Payment", step: 5 },
  ];

  const getStepStatus = (step: ActiveStep): "done" | "active" | "locked" => {
    if (step < activeStep) return "done";
    if (step === activeStep) return "active";
    return "locked";
  };

  return (
    <div className="min-h-screen bg-background" data-ocid="technician.page">
      {/* ── Flutter Mobile Frame ────────────────────────────────────────────── */}
      <div className="max-w-sm mx-auto min-h-screen flex flex-col border-x border-border shadow-[0_0_40px_oklch(0_0_0/0.4)] relative">
        {/* ── App Header ──────────────────────────────────────────────────── */}
        <div className="bg-card border-b border-border px-3 pt-3 pb-2 sticky top-0 z-30">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Smartphone className="h-3 w-3 text-primary" />
              <span className="font-display text-xs font-bold text-foreground tracking-wide">
                AIEC Field App
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-mono text-muted-foreground bg-muted/40 border border-border rounded px-1.5 py-0.5">
                Flutter 3.x · Riverpod · Hive · FCM
              </span>
              {/* Notification bell */}
              <button
                type="button"
                data-ocid="technician.notifications_button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-full p-1.5 bg-card border border-border hover:border-primary/40 transition-smooth"
              >
                <Bell className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-red-500 border border-card flex items-center justify-center text-[8px] font-bold text-white">
                  3
                </span>
              </button>
            </div>
          </div>

          {/* Notification dropdown */}
          {showNotifications && (
            <div
              className="absolute right-2 top-12 z-50 w-72 rounded-lg border border-border bg-card shadow-[0_8px_32px_oklch(0_0_0/0.4)] overflow-hidden"
              data-ocid="technician.notifications.popover"
            >
              <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                <span className="text-[11px] font-bold text-foreground">
                  Notifications (3)
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  data-ocid="technician.notifications.close_button"
                >
                  <X className="h-3 w-3 text-muted-foreground" />
                </button>
              </div>
              {NOTIFICATIONS.map((n) => (
                <div
                  key={n.id}
                  className="px-3 py-2.5 border-b border-border/40 flex items-start gap-2.5"
                >
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full mt-1.5 shrink-0",
                      n.type === "emergency"
                        ? "bg-red-400"
                        : n.type === "payment"
                          ? "bg-emerald-400"
                          : "bg-amber-400",
                    )}
                  />
                  <div>
                    <p className="text-[11px] font-semibold text-foreground">
                      {n.title}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {n.body}
                    </p>
                    <p className="text-[9px] text-muted-foreground/60 mt-0.5">
                      {n.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Status badges */}
          <div className="flex items-center gap-1.5 flex-wrap mb-2">
            {/* Online/offline toggle */}
            <button
              type="button"
              data-ocid="technician.online_toggle"
              onClick={() => setIsOnline(!isOnline)}
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border transition-smooth",
                isOnline
                  ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                  : "bg-amber-500/15 border-amber-500/30 text-amber-300",
              )}
            >
              {isOnline ? (
                <>
                  <Wifi className="h-2.5 w-2.5" /> 🟢 Online — Synced 2 min ago
                </>
              ) : (
                <>
                  <WifiOff className="h-2.5 w-2.5" /> 🟡 Offline Mode
                </>
              )}
            </button>
            <button
              type="button"
              data-ocid="technician.sync_button"
              className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-muted/40 border border-border text-muted-foreground hover:text-foreground transition-smooth"
            >
              <RefreshCw className="h-2.5 w-2.5" /> Sync
            </button>
          </div>

          {/* Biometric badge + tech card */}
          <div className="flex items-start gap-2.5 mb-2">
            <div className="relative shrink-0">
              <div className="h-11 w-11 rounded-full bg-amber-500/20 border-2 border-amber-400/60 flex items-center justify-center">
                <span className="font-display text-sm font-bold text-amber-300">
                  RK
                </span>
              </div>
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card",
                  isOnline ? "bg-emerald-400" : "bg-amber-400",
                )}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display text-sm font-bold text-foreground">
                  Rajesh Kumar Sharma
                </span>
                <div className="flex items-center gap-0.5">
                  <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                  <span className="font-mono text-xs font-bold text-amber-300">
                    4.8
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                <span className="text-[10px] text-muted-foreground font-mono">
                  TECH-2024-0012
                </span>
                <span className="text-[9px] bg-primary/15 border border-primary/30 text-primary rounded px-1.5 py-0.5 font-bold">
                  Traction Lift Specialist
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded px-1.5 py-0.5 font-bold">
                  ✓ IS 17900 Certified
                </span>
                <span className="text-[9px] text-muted-foreground">
                  847 jobs completed
                </span>
              </div>
            </div>
          </div>

          {/* Biometric verified badge */}
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/5 px-2.5 py-1.5">
            <div className="flex items-center gap-1.5">
              <Fingerprint className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-[10px] font-bold text-emerald-300">
                🔐 Biometric Verified ✓
              </span>
            </div>
            <span className="text-[9px] text-muted-foreground ml-auto">
              Today 08:47 AM
            </span>
            <div className="flex items-center gap-1">
              <span
                className="text-[8px] text-muted-foreground/60 font-mono truncate max-w-[80px]"
                title={principal ?? undefined}
              >
                {principal
                  ? `${principal.slice(0, 8)}…`
                  : "Fingerprint + Face Scan"}
              </span>
            </div>
          </div>
        </div>

        {/* ── Tab Bar ─────────────────────────────────────────────────────── */}
        <div
          className="bg-card border-b border-border px-0.5"
          data-ocid="technician.tab"
        >
          <div className="flex">
            {(["jobs", "active", "earnings", "ai"] as MainTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                data-ocid={`technician.${tab}.tab`}
                className={cn(
                  "flex-1 py-2.5 text-[10px] font-semibold tracking-wide uppercase transition-smooth border-b-2 flex flex-col items-center gap-0.5",
                  activeTab === tab
                    ? "text-amber-300 border-amber-400"
                    : "text-muted-foreground border-transparent hover:text-foreground",
                )}
              >
                {tab === "jobs" && <Wrench className="h-3.5 w-3.5" />}
                {tab === "active" && <Shield className="h-3.5 w-3.5" />}
                {tab === "earnings" && <Wallet className="h-3.5 w-3.5" />}
                {tab === "ai" && <Bot className="h-3.5 w-3.5" />}
                <span>
                  {tab === "jobs"
                    ? "Jobs"
                    : tab === "active"
                      ? "Active"
                      : tab === "earnings"
                        ? "Wallet"
                        : "AI"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 1: JOB LIST                                                    */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "jobs" && (
          <div
            data-ocid="technician.jobs.panel"
            className="flex-1 overflow-y-auto"
          >
            {/* Sub-tabs: New / Active / Completed */}
            <div
              className="bg-background border-b border-border px-2 py-1.5 flex gap-1"
              data-ocid="technician.jobs.filter"
            >
              {[
                {
                  key: "new" as JobSubTab,
                  label: "New",
                  count: jobsData
                    ? jobsData.filter(
                        (j) => j.state === ("requested" as unknown as JobState),
                      ).length
                    : NEW_JOBS.length,
                },
                {
                  key: "active" as JobSubTab,
                  label: "Active",
                  count: jobsData
                    ? jobsData.filter((j) =>
                        [
                          "assigned",
                          "acknowledged",
                          "enRoute",
                          "onSite",
                          "ppeCheck",
                          "inProgress",
                          "pendingSig",
                          "invoiced",
                        ].includes(j.state as unknown as string),
                      ).length
                    : ACTIVE_JOBS.length,
                },
                {
                  key: "completed" as JobSubTab,
                  label: "Completed",
                  count: jobsData
                    ? jobsData.filter(
                        (j) =>
                          j.state === ("completed" as unknown as JobState) ||
                          j.state === ("closed" as unknown as JobState),
                      ).length
                    : 47,
                },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setJobSubTab(t.key)}
                  data-ocid={`technician.jobs.subtab.${t.key}`}
                  className={cn(
                    "flex-1 rounded py-1.5 text-[10px] font-bold flex items-center justify-center gap-1 border transition-smooth",
                    jobSubTab === t.key
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                      : "text-muted-foreground hover:text-foreground border-transparent",
                  )}
                >
                  {t.label}
                  <span
                    className={cn(
                      "inline-flex h-4 min-w-4 items-center justify-center rounded-full text-[9px] font-bold px-1",
                      jobSubTab === t.key
                        ? "bg-amber-500/40 text-amber-200"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {t.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Offline banner */}
            {!isOnline && (
              <div className="bg-amber-500/10 border-b border-amber-500/30 px-3 py-2 flex items-center gap-2">
                <Database className="h-3 w-3 text-amber-400 shrink-0" />
                <span className="text-[11px] text-amber-300 font-medium">
                  📱 Hive Local Storage — 3 jobs cached offline
                </span>
              </div>
            )}

            <div className="space-y-2 p-3">
              {/* NEW JOBS */}
              {jobSubTab === "new" &&
                NEW_JOBS.map((job, i) => {
                  const payout = Math.round(
                    (job.estimatedEarnings * (100 - job.commissionRate)) / 100,
                  );
                  return (
                    <div
                      key={job.id}
                      data-ocid={`technician.jobs.item.${i + 1}`}
                      className={cn(
                        "relative rounded-lg border bg-card p-3 transition-smooth",
                        job.type === "Emergency"
                          ? "border-red-500/40 shadow-[0_0_10px_oklch(0.55_0.22_25/0.1)]"
                          : "border-border",
                      )}
                    >
                      {job.type === "Emergency" && (
                        <div className="absolute -top-2 left-3 z-10">
                          <span className="inline-flex items-center gap-1 rounded bg-red-500/20 border border-red-500/40 px-2 py-0.5 text-[9px] font-bold text-red-300 tracking-wider uppercase">
                            <Zap className="h-2.5 w-2.5" /> EMERGENCY
                          </span>
                        </div>
                      )}
                      <div className={cn(job.type === "Emergency" && "mt-2")}>
                        <div className="flex items-center justify-between gap-1 flex-wrap mb-1.5">
                          <span className="font-mono text-xs font-bold text-primary">
                            {job.jobNumber}
                          </span>
                          <div className="flex items-center gap-1">
                            <JobTypeBadge type={job.type} />
                            <PriorityBadge priority={job.priority} />
                          </div>
                        </div>
                        <div className="flex items-start gap-1.5 mb-1.5">
                          <Building2 className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-foreground truncate">
                              {job.buildingName}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {job.city} · {job.elevatorBrand}{" "}
                              {job.elevatorType}
                            </p>
                            <p className="text-[11px] text-foreground/80 mt-0.5">
                              {job.issue}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-[10px] text-amber-300 font-medium">
                              {job.slaDue}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Navigation className="h-3 w-3 text-primary" />
                            <span className="text-[10px] text-muted-foreground">
                              {job.distance}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-1">
                              <IndianRupee className="h-3 w-3 text-amber-400" />
                              <span className="text-[11px] font-bold font-mono text-amber-300">
                                ₹{payout.toLocaleString()} est.
                              </span>
                            </div>
                            <p className="text-[9px] text-muted-foreground">
                              After {job.commissionRate}% commission
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              data-ocid={`technician.jobs.decline.${i + 1}`}
                              className="rounded px-2.5 py-1.5 text-[10px] font-bold bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/25 transition-smooth flex items-center gap-1"
                            >
                              <X className="h-3 w-3" /> Decline
                            </button>
                            <button
                              type="button"
                              data-ocid={`technician.jobs.accept.${i + 1}`}
                              onClick={() => setActiveTab("active")}
                              className="rounded px-2.5 py-1.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-smooth flex items-center gap-1"
                            >
                              <CheckCircle2 className="h-3 w-3" /> Accept Job
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

              {/* ACTIVE JOBS */}
              {jobSubTab === "active" &&
                ACTIVE_JOBS.map((job, i) => (
                  <div
                    key={job.id}
                    data-ocid={`technician.active_jobs.item.${i + 1}`}
                    className="rounded-lg border border-amber-500/40 bg-card p-3 shadow-[0_0_12px_oklch(0.72_0.16_55/0.1)]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-primary">
                        {job.jobNumber}
                      </span>
                      <span className="rounded bg-amber-500/20 border border-amber-500/30 px-1.5 py-0.5 text-[9px] font-bold text-amber-300 uppercase animate-pulse">
                        IN PROGRESS
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 mb-2">
                      <Building2 className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {job.buildingName}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {job.city}
                        </p>
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-muted-foreground">
                          Current:{" "}
                          <span className="text-amber-300 font-medium">
                            {job.currentState}
                          </span>
                        </span>
                        <span className="font-mono text-amber-300">
                          {job.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-400 transition-smooth"
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {job.elapsed} elapsed
                        </span>
                      </div>
                      <button
                        type="button"
                        data-ocid={`technician.active_jobs.continue.${i + 1}`}
                        onClick={() => setActiveTab("active")}
                        className="rounded px-3 py-1.5 text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-smooth flex items-center gap-1"
                      >
                        <ChevronRight className="h-3 w-3" /> Continue Job
                      </button>
                    </div>
                  </div>
                ))}

              {/* COMPLETED JOBS */}
              {jobSubTab === "completed" && (
                <>
                  {COMPLETED_JOBS.map((job, i) => (
                    <div
                      key={job.id}
                      data-ocid={`technician.completed_jobs.item.${i + 1}`}
                      className="rounded-lg border border-border bg-card p-3 opacity-85"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-xs font-bold text-primary">
                          {job.jobNumber}
                        </span>
                        <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                          ✓ DONE
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-foreground truncate mb-1">
                        {job.buildingName}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-muted-foreground">
                            {job.completionDate}
                          </p>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {Array.from({ length: job.rating }, (_, ri) => (
                              <Star
                                key={`star-${job.id}-${ri}`}
                                className="h-2.5 w-2.5 text-amber-400 fill-amber-400"
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <IndianRupee className="h-3 w-3 text-emerald-400" />
                          <span className="font-mono text-[11px] font-semibold text-emerald-300">
                            ₹{job.earnedAmount.toLocaleString()} paid
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="text-center text-[10px] text-muted-foreground py-2">
                    Showing 4 of 47 completed jobs
                  </p>
                </>
              )}
            </div>

            <div className="px-3 pb-4">
              <div className="rounded-lg border border-border bg-card/50 px-3 py-2 flex items-center gap-2">
                <Database className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-[10px] text-muted-foreground">
                  📱 Hive Local Storage — {isOnline ? "all" : "3"} jobs cached ·
                  FCM push enabled
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 2: ACTIVE JOB EXECUTION FLOW                                   */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "active" && (
          <div
            data-ocid="technician.active.panel"
            className="flex-1 overflow-y-auto"
          >
            {/* Job context banner */}
            <div className="bg-card border-b border-border px-3 py-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold text-primary">
                    JOB-2024-0847
                  </p>
                  <p className="font-display text-sm font-bold text-foreground mt-0.5">
                    DLF Cyber City · ELV-DLF-021
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    KONE KE300 MRL · Ananya Krishnamurthy (Facility Manager)
                  </p>
                </div>
                <span className="rounded bg-primary/15 border border-primary/30 px-2 py-0.5 text-[9px] font-bold text-primary uppercase whitespace-nowrap">
                  Standard
                </span>
              </div>
            </div>

            {/* Step progress bar */}
            <div className="bg-background border-b border-border px-3 py-2.5 overflow-x-auto">
              <div className="flex items-center gap-1 min-w-max">
                {steps.map((s, idx) => {
                  const st = getStepStatus(s.step);
                  return (
                    <div key={s.step} className="flex items-center gap-1">
                      <button
                        type="button"
                        data-ocid={`technician.step.${s.step}`}
                        onClick={() => setActiveStep(s.step)}
                        className="flex items-center gap-1.5"
                      >
                        <StepDot step={s.step} status={st} />
                        <span
                          className={cn(
                            "text-[10px] font-semibold leading-tight whitespace-nowrap",
                            st === "done" && "text-emerald-400",
                            st === "active" && "text-amber-300",
                            st === "locked" && "text-muted-foreground",
                          )}
                        >
                          {s.shortLabel}
                        </span>
                      </button>
                      {idx < steps.length - 1 && (
                        <div
                          className={cn(
                            "h-0.5 w-4 shrink-0 rounded",
                            s.step < activeStep
                              ? "bg-emerald-500/50"
                              : "bg-border",
                          )}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {jobCompleted ? (
              <div
                className="flex flex-col items-center justify-center p-6 gap-4 text-center"
                data-ocid="technician.job_complete.success_state"
              >
                <div className="h-16 w-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-emerald-300">
                    Job Complete!
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    JOB-2024-0847 · DLF Cyber City
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 w-full">
                  <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider mb-1">
                    Your Payout
                  </p>
                  <p className="font-display text-2xl font-bold text-emerald-300">
                    ₹{techPayout.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Razorpay IMPS transfer within 2 hours
                  </p>
                </div>
                <Button
                  data-ocid="technician.job_complete.back_button"
                  onClick={() => {
                    setJobCompleted(false);
                    setActiveStep(1);
                    setActiveTab("jobs");
                  }}
                  className="w-full"
                >
                  Back to Jobs Queue
                </Button>
              </div>
            ) : (
              <div className="p-3 space-y-3 pb-6">
                {/* ── STEP 1: PPE SAFETY CHECK ───────────────────────────── */}
                <div
                  data-ocid="technician.safety_check.panel"
                  className={cn(
                    "rounded-lg border p-3 transition-smooth",
                    activeStep === 1
                      ? "border-amber-500/40 bg-amber-500/5"
                      : activeStep > 1
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-border bg-card/50 opacity-60",
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className={cn(
                        "font-display text-sm font-semibold flex items-center gap-2",
                        activeStep === 1
                          ? "text-amber-300"
                          : activeStep > 1
                            ? "text-emerald-300"
                            : "text-muted-foreground",
                      )}
                    >
                      <Shield className="h-4 w-4" /> Step 1 — PPE Safety Check
                    </h3>
                    {activeStep > 1 && (
                      <Badge
                        variant="outline"
                        className="text-[9px] text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
                      >
                        ✓ VERIFIED
                      </Badge>
                    )}
                  </div>

                  {activeStep === 1 && (
                    <>
                      {/* ML header banner */}
                      <div className="rounded border border-red-500/30 bg-red-500/5 px-3 py-2 mb-3">
                        <div className="flex items-start gap-2 mb-1.5">
                          <AlertTriangle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                          <p className="text-[10px] font-bold text-red-300 uppercase tracking-wider">
                            Safety Check Required — YOLOv8 Detection Active
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[9px] bg-red-500/15 border border-red-500/30 text-red-300 rounded px-1.5 py-0.5 font-mono font-bold">
                            YOLOv8 v8.1.0 | Cloud Run | 94ms latency
                          </span>
                          <span className="text-[9px] text-red-400/80 font-semibold">
                            ML-Enforced: No override allowed
                          </span>
                        </div>
                      </div>

                      {/* Camera viewport */}
                      <div className="rounded-lg border border-border bg-muted/20 h-28 flex flex-col items-center justify-center mb-3 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="grid grid-cols-3 grid-rows-3 w-full h-full opacity-20">
                            {[
                              "g1",
                              "g2",
                              "g3",
                              "g4",
                              "g5",
                              "g6",
                              "g7",
                              "g8",
                              "g9",
                            ].map((id) => (
                              <div
                                key={id}
                                className="border border-emerald-500/30"
                              />
                            ))}
                          </div>
                        </div>
                        <Camera className="h-8 w-8 text-emerald-400/60 mb-1.5" />
                        <p className="text-[10px] text-muted-foreground font-semibold">
                          Live camera feed — detecting PPE...
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <div className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                          <span className="text-[9px] text-red-400 font-bold">
                            LIVE
                          </span>
                        </div>
                      </div>

                      {/* PPE progress */}
                      <div className="mb-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Detection Progress
                          </span>
                          <span
                            className={cn(
                              "text-[10px] font-bold",
                              allPpeVerified
                                ? "text-emerald-300"
                                : "text-amber-300",
                            )}
                          >
                            {ppeDetectedCount}/{ppeItems.length} Detected
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-smooth",
                              allPpeVerified
                                ? "bg-emerald-400"
                                : "bg-amber-400",
                            )}
                            style={{
                              width: `${(ppeDetectedCount / ppeItems.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* PPE detection list */}
                      <div className="space-y-2">
                        {ppeItems.map((item, idx) => (
                          <div
                            key={item.name}
                            data-ocid={`technician.ppe.item.${idx + 1}`}
                            className={cn(
                              "rounded border p-2.5 flex items-center gap-2.5",
                              item.status === "detected"
                                ? "border-emerald-500/30 bg-emerald-500/5"
                                : item.status === "not_detected"
                                  ? "border-red-500/30 bg-red-500/5"
                                  : "border-border bg-card/50",
                            )}
                          >
                            <div
                              className={cn(
                                "h-5 w-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold",
                                item.status === "detected"
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : item.status === "not_detected"
                                    ? "bg-red-500/20 text-red-300"
                                    : "bg-muted text-muted-foreground",
                              )}
                            >
                              {item.status === "detected"
                                ? "✓"
                                : item.status === "not_detected"
                                  ? "✗"
                                  : "?"}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-semibold text-foreground">
                                {item.name}
                              </p>
                              {item.status === "detected" &&
                                item.confidence && (
                                  <p className="text-[9px] text-emerald-400">
                                    ✅ DETECTED (confidence: {item.confidence}%)
                                  </p>
                                )}
                              {item.status === "not_detected" &&
                                item.confidence && (
                                  <p className="text-[9px] text-red-400">
                                    ❌ NOT DETECTED (confidence:{" "}
                                    {item.confidence}%) —{" "}
                                    <span className="font-bold">
                                      Mandatory item missing
                                    </span>
                                  </p>
                                )}
                              {item.status === "pending" && (
                                <p className="text-[9px] text-muted-foreground">
                                  Awaiting camera detection...
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              data-ocid={`technician.ppe.capture.${idx + 1}`}
                              onClick={() => {
                                const updated = [...ppeItems];
                                updated[idx] = {
                                  ...item,
                                  status: "detected",
                                  confidence: Math.round(
                                    85 + Math.random() * 12,
                                  ),
                                };
                                setPpeItems(updated);
                              }}
                              className={cn(
                                "rounded px-2 py-1 text-[9px] font-bold border transition-smooth flex items-center gap-1 shrink-0",
                                item.status === "detected"
                                  ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10"
                                  : "border-primary/30 text-primary bg-primary/10 hover:bg-primary/20",
                              )}
                            >
                              <Camera className="h-2.5 w-2.5" />
                              {item.status === "detected"
                                ? "Retake"
                                : "Capture"}
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* ML enforcement warning */}
                      <div className="mt-3 rounded border border-red-500/20 bg-red-500/5 px-3 py-2 flex items-center gap-2">
                        <Lock className="h-3 w-3 text-red-400 shrink-0" />
                        <p className="text-[9px] text-red-400/80">
                          <span className="font-bold text-red-300">
                            ML-Enforced: No override allowed
                          </span>{" "}
                          — Cannot proceed — all PPE required by IS 17900:2025
                        </p>
                      </div>

                      <button
                        type="button"
                        data-ocid="technician.ppe.proceed_button"
                        disabled={!allPpeVerified || !isOnline}
                        onClick={() => {
                          // Advance backend job state to ppeCheck
                          if (jobsData && jobsData.length > 0) {
                            const activeJob = jobsData.find(
                              (j) =>
                                j.state !==
                                  ("completed" as unknown as JobState) &&
                                j.state !== ("closed" as unknown as JobState),
                            );
                            if (activeJob) {
                              updateJobState.mutate({
                                jobId: activeJob.id,
                                newState: "ppeCheck" as unknown as JobState,
                              });
                            }
                          }
                          setActiveStep(2);
                        }}
                        className={cn(
                          "mt-3 w-full rounded border py-2.5 text-sm font-bold transition-smooth flex items-center justify-center gap-2",
                          allPpeVerified
                            ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                            : "border-border bg-muted/20 text-muted-foreground cursor-not-allowed",
                        )}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {allPpeVerified
                          ? "PPE Check Complete — Proceed to Checklist"
                          : `Awaiting ${ppeItems.length - ppeDetectedCount} items`}
                      </button>
                    </>
                  )}

                  {activeStep > 1 && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {ppeItems.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span className="text-[10px] text-foreground">
                            {item.name}
                          </span>
                          {item.confidence && (
                            <span className="text-[9px] text-emerald-500/70 ml-auto">
                              {item.confidence}%
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* ── STEP 2: IS 17900:2025 CHECKLIST ───────────────────── */}
                <div
                  data-ocid="technician.checklist.panel"
                  className={cn(
                    "rounded-lg border p-3 transition-smooth",
                    activeStep === 2
                      ? "border-amber-500/40 bg-amber-500/5"
                      : activeStep > 2
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-border bg-card/50 opacity-60",
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={cn(
                        "font-display text-sm font-semibold flex items-center gap-2",
                        activeStep === 2
                          ? "text-amber-300"
                          : activeStep > 2
                            ? "text-emerald-300"
                            : "text-muted-foreground",
                      )}
                    >
                      <FileText className="h-4 w-4" /> Step 2 — IS 17900:2025
                      Checklist
                    </h3>
                    {activeStep === 2 && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] bg-primary/15 border border-primary/25 text-primary rounded px-1.5 py-0.5 font-bold">
                          BIS
                        </span>
                        <span className="text-[10px] font-mono text-amber-300 font-bold">
                          {doneItems}/{totalItems}
                        </span>
                      </div>
                    )}
                    {activeStep > 2 && (
                      <Badge
                        variant="outline"
                        className="text-[9px] text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
                      >
                        ✓ CERTIFIED
                      </Badge>
                    )}
                  </div>

                  {activeStep === 2 && (
                    <>
                      <div className="mb-3">
                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-amber-400 transition-smooth"
                            style={{
                              width: `${(doneItems / totalItems) * 100}%`,
                            }}
                          />
                        </div>
                        <p className="text-[9px] text-muted-foreground mt-1">
                          {doneItems} of {totalItems} items · 7 sections (BIS IS
                          17900:2025) · Saved to Hive
                        </p>
                      </div>

                      <div className="space-y-2">
                        {CHECKLIST_SECTIONS.map((section, sIdx) => {
                          const sectionDone = section.items.filter(
                            (item, iIdx) => {
                              const s = getChecklistStatus(
                                sIdx,
                                iIdx,
                                item.status,
                              );
                              return s !== "pending";
                            },
                          ).length;
                          const sectionPct = Math.round(
                            (sectionDone / section.items.length) * 100,
                          );

                          return (
                            <div
                              key={section.id}
                              className="rounded border border-border overflow-hidden"
                            >
                              <div className="bg-muted/20 px-2.5 py-1.5 flex items-center justify-between">
                                <span className="text-[10px] font-bold text-foreground uppercase tracking-wide">
                                  {section.title}
                                </span>
                                <span
                                  className={cn(
                                    "text-[9px] font-bold rounded px-1.5 py-0.5",
                                    sectionPct === 100
                                      ? "bg-emerald-500/20 text-emerald-300"
                                      : sectionPct > 0
                                        ? "bg-amber-500/20 text-amber-300"
                                        : "bg-muted text-muted-foreground",
                                  )}
                                >
                                  {sectionPct}%
                                </span>
                              </div>
                              <div className="bg-background divide-y divide-border/40">
                                {section.items.map((item, iIdx) => {
                                  const currentStatus = getChecklistStatus(
                                    sIdx,
                                    iIdx,
                                    item.status,
                                  );
                                  return (
                                    <div
                                      key={item.label}
                                      data-ocid={`technician.checklist.item.${sIdx * 8 + iIdx + 1}`}
                                      className="px-2.5 py-2"
                                    >
                                      <div className="flex items-center gap-2 mb-1.5">
                                        <span
                                          className={cn(
                                            "h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-bold shrink-0",
                                            currentStatus === "pass"
                                              ? "bg-emerald-500/20 text-emerald-300"
                                              : currentStatus === "fail"
                                                ? "bg-red-500/20 text-red-300"
                                                : currentStatus === "warn"
                                                  ? "bg-amber-500/20 text-amber-300"
                                                  : "bg-muted text-muted-foreground",
                                          )}
                                        >
                                          {currentStatus === "pass"
                                            ? "✓"
                                            : currentStatus === "fail"
                                              ? "✗"
                                              : currentStatus === "warn"
                                                ? "!"
                                                : "?"}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="text-[9px] font-mono text-primary/70 shrink-0">
                                              {item.clause}
                                            </span>
                                            <span className="text-[10px] text-foreground">
                                              {item.label}
                                            </span>
                                          </div>
                                          {item.remarks && (
                                            <p className="text-[9px] text-amber-400 mt-0.5">
                                              ⚠ {item.remarks}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1.5 ml-6">
                                        {(
                                          [
                                            "pass",
                                            "fail",
                                            "na",
                                          ] as ChecklistStatus[]
                                        ).map((s) => (
                                          <button
                                            key={s}
                                            type="button"
                                            onClick={() =>
                                              setChecklistState((prev) => ({
                                                ...prev,
                                                [checklistKey(sIdx, iIdx)]: s,
                                              }))
                                            }
                                            className={cn(
                                              "rounded px-2 py-0.5 text-[9px] font-bold border transition-smooth",
                                              currentStatus === s
                                                ? s === "pass"
                                                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                                                  : s === "fail"
                                                    ? "bg-red-500/20 border-red-500/40 text-red-300"
                                                    : "bg-muted/40 border-border text-muted-foreground"
                                                : "border-border text-muted-foreground hover:text-foreground",
                                            )}
                                          >
                                            {s.toUpperCase()}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                              {/* Photo attachment area */}
                              <div className="bg-muted/10 px-2.5 py-2 flex items-center gap-2 border-t border-border/40">
                                <div className="h-10 w-10 rounded border-2 border-dashed border-border flex items-center justify-center shrink-0 hover:border-primary/40 cursor-pointer transition-smooth">
                                  <Camera className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <span className="text-[9px] text-muted-foreground">
                                  Tap to attach photo for {section.title}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        data-ocid="technician.checklist.proceed_button"
                        disabled={!isOnline}
                        onClick={() => {
                          if (jobsData && jobsData.length > 0) {
                            const activeJob = jobsData.find(
                              (j) =>
                                j.state !==
                                  ("completed" as unknown as JobState) &&
                                j.state !== ("closed" as unknown as JobState),
                            );
                            if (activeJob) {
                              updateJobState.mutate({
                                jobId: activeJob.id,
                                newState: "inProgress" as unknown as JobState,
                              });
                            }
                          }
                          setActiveStep(3);
                        }}
                        className="mt-3 w-full rounded border border-amber-500/40 bg-amber-500/20 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Complete Checklist
                        — Proceed to Work Log
                      </button>
                    </>
                  )}
                  {activeStep > 2 && (
                    <p className="text-[10px] text-emerald-400">
                      ✓ {totalItems} items reviewed across 7 BIS sections · 2
                      flagged items noted · Compliance vault updated
                    </p>
                  )}
                </div>

                {/* ── STEP 3: WORK LOG ───────────────────────────────────── */}
                <div
                  data-ocid="technician.worklog.panel"
                  className={cn(
                    "rounded-lg border p-3 transition-smooth",
                    activeStep === 3
                      ? "border-amber-500/40 bg-amber-500/5"
                      : activeStep > 3
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-border bg-card/50 opacity-60",
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className={cn(
                        "font-display text-sm font-semibold flex items-center gap-2",
                        activeStep === 3
                          ? "text-amber-300"
                          : activeStep > 3
                            ? "text-emerald-300"
                            : "text-muted-foreground",
                      )}
                    >
                      <Wrench className="h-4 w-4" /> Step 3 — Work Log
                    </h3>
                    {activeStep === 3 && (
                      <div className="flex items-center gap-1.5">
                        <div className="h-2 w-2 rounded-full bg-red-400 animate-pulse" />
                        <span className="text-[10px] text-red-300 font-mono font-bold">
                          {formatElapsed(elapsedSeconds)}
                        </span>
                      </div>
                    )}
                    {activeStep > 3 && (
                      <Badge
                        variant="outline"
                        className="text-[9px] text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
                      >
                        ✓ LOGGED
                      </Badge>
                    )}
                  </div>

                  {activeStep === 3 && (
                    <div className="space-y-3">
                      {/* Time info */}
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-[10px] font-semibold text-muted-foreground mb-1">
                            Job Start Time
                          </p>
                          <div className="rounded border border-border bg-background px-2.5 py-1.5 text-[11px] text-muted-foreground">
                            09:23 AM (auto)
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold text-muted-foreground mb-1">
                            Elapsed Timer
                          </p>
                          <div className="rounded border border-amber-500/30 bg-amber-500/5 px-2.5 py-1.5 text-[11px] font-mono text-amber-300 font-bold">
                            {formatElapsed(elapsedSeconds)}
                          </div>
                        </div>
                      </div>

                      {/* Work performed */}
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                          Work Performed
                        </p>
                        <textarea
                          data-ocid="technician.worklog.textarea"
                          defaultValue="Oil level topped up (Section B, Clause 5.2.1). Brake wear indicator noted — scheduled follow-up AMC within 30 days. All other checks PASS."
                          rows={3}
                          className="w-full rounded border border-input bg-background px-2.5 py-2 text-[11px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 resize-none"
                        />
                      </div>

                      {/* Parts used */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Parts Used
                          </p>
                          <button
                            type="button"
                            data-ocid="technician.worklog.add_part_button"
                            className="flex items-center gap-0.5 text-[10px] text-primary hover:text-primary/80 transition-smooth"
                          >
                            <Plus className="h-3 w-3" /> Add Part
                          </button>
                        </div>
                        <div className="rounded border border-border overflow-hidden">
                          <table className="w-full text-[9px]">
                            <thead>
                              <tr className="border-b border-border bg-muted/20">
                                {[
                                  "Part SKU",
                                  "Part Name",
                                  "Qty",
                                  "Unit Cost",
                                  "Total",
                                ].map((h) => (
                                  <th
                                    key={h}
                                    className="px-2 py-1.5 text-left font-semibold text-muted-foreground"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {PARTS_USED.map((part) => (
                                <tr
                                  key={part.sku}
                                  className="border-b border-border/40"
                                >
                                  <td className="px-2 py-1.5 font-mono text-primary/80">
                                    {part.sku}
                                  </td>
                                  <td className="px-2 py-1.5 text-foreground">
                                    {part.name}
                                  </td>
                                  <td className="px-2 py-1.5 text-center text-muted-foreground">
                                    {part.qty}
                                  </td>
                                  <td className="px-2 py-1.5 text-right font-mono text-foreground">
                                    ₹{part.unitCost}
                                  </td>
                                  <td className="px-2 py-1.5 text-right font-mono font-semibold text-amber-300">
                                    ₹{part.total}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Before/After photos */}
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Before Photos
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {["b1", "b2", "b3"].map((id) => (
                            <div
                              key={id}
                              className="aspect-square rounded border-2 border-dashed border-border hover:border-primary/40 flex items-center justify-center cursor-pointer transition-smooth bg-muted/10"
                            >
                              <Camera className="h-5 w-5 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 mt-2">
                          After Photos
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {["a1", "a2", "a3"].map((id) => (
                            <div
                              key={id}
                              className="aspect-square rounded border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center"
                            >
                              <Camera className="h-5 w-5 text-emerald-400" />
                            </div>
                          ))}
                        </div>
                        <p className="text-[9px] text-emerald-400 mt-1">
                          3 after-photos captured · stored in Firebase Storage
                        </p>
                      </div>

                      {/* Notes to admin */}
                      <div className="rounded border border-amber-500/25 bg-amber-500/5 p-2.5">
                        <p className="text-[9px] font-bold text-amber-300 uppercase tracking-wider mb-1">
                          ⚠ Notes to Admin
                        </p>
                        <textarea
                          data-ocid="technician.worklog.admin_notes.textarea"
                          rows={2}
                          defaultValue="Recommend bearing inspection on next visit. Brake wear at 75% — schedule preventive replacement within 30 days."
                          className="w-full rounded border border-amber-500/20 bg-transparent px-2 py-1.5 text-[11px] text-amber-200 placeholder:text-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-500/30 resize-none"
                        />
                      </div>

                      <button
                        type="button"
                        data-ocid="technician.worklog.complete_button"
                        disabled={!isOnline}
                        onClick={() => setActiveStep(4)}
                        className="w-full rounded border border-amber-500/40 bg-amber-500/20 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Mark Work Complete
                        — Proceed to Sign-off
                      </button>
                    </div>
                  )}
                  {activeStep > 3 && (
                    <p className="text-[10px] text-emerald-400">
                      ✓ Work logged · 2 parts used · 3 after-photos · Admin
                      notes added
                    </p>
                  )}
                </div>

                {/* ── STEP 4: DIGITAL SIGNATURE ─────────────────────────── */}
                <div
                  data-ocid="technician.signoff.panel"
                  className={cn(
                    "rounded-lg border p-3 transition-smooth",
                    activeStep === 4
                      ? "border-amber-500/40 bg-amber-500/5"
                      : activeStep > 4
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-border bg-card/50 opacity-60",
                  )}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {activeStep < 4 && (
                      <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                    <h3
                      className={cn(
                        "font-display text-sm font-semibold flex items-center gap-2",
                        activeStep === 4
                          ? "text-amber-300"
                          : activeStep > 4
                            ? "text-emerald-300"
                            : "text-muted-foreground",
                      )}
                    >
                      <PenLine className="h-4 w-4" /> Step 4 — Digital Signature
                    </h3>
                    {activeStep > 4 && (
                      <Badge
                        variant="outline"
                        className="ml-auto text-[9px] text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
                      >
                        ✓ SIGNED
                      </Badge>
                    )}
                  </div>

                  {activeStep === 4 && (
                    <div className="space-y-3">
                      <p className="text-[11px] font-bold text-foreground">
                        Client Signature Required
                      </p>

                      {/* Client details */}
                      <div className="rounded border border-border bg-background p-2.5">
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                          Signing Party
                        </p>
                        <p className="text-[11px] font-semibold text-foreground">
                          Ananya Krishnamurthy
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          Facility Manager, DLF Cyber City
                        </p>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded px-1.5 py-0.5 font-bold">
                            🆔 ID Verified via Aadhaar ✓
                          </span>
                        </div>
                      </div>

                      {/* Signature pad */}
                      <div>
                        <p className="text-[10px] font-semibold text-muted-foreground mb-1">
                          Signature Pad (touch/stylus)
                        </p>
                        <button
                          type="button"
                          data-ocid="technician.signoff.canvas_target"
                          className={cn(
                            "w-full h-24 rounded border-2 flex items-center justify-center cursor-crosshair relative overflow-hidden transition-smooth",
                            signatureConfirmed
                              ? "border-emerald-500/50 bg-emerald-500/5"
                              : "border-dashed border-border bg-muted/10 hover:border-primary/40",
                          )}
                          onClick={() => setSignatureConfirmed(true)}
                        >
                          {signatureConfirmed ? (
                            <div className="flex flex-col items-center gap-1">
                              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                              <span className="text-[10px] text-emerald-300 font-semibold">
                                Signature Captured
                              </span>
                              <span className="text-[9px] text-muted-foreground font-mono">
                                AK · Signature captured: Jan 12, 2025 11:08 AM
                                IST
                              </span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-muted-foreground">
                              Sign here
                            </span>
                          )}
                        </button>
                        <div className="flex gap-2 mt-1.5">
                          <button
                            type="button"
                            data-ocid="technician.signoff.clear_button"
                            onClick={() => setSignatureConfirmed(false)}
                            className="flex-1 rounded border border-border bg-muted/20 py-1.5 text-[10px] font-semibold text-muted-foreground hover:text-foreground transition-smooth"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            data-ocid="technician.signoff.confirm_button"
                            onClick={() => setSignatureConfirmed(true)}
                            className="flex-1 rounded border border-emerald-500/40 bg-emerald-500/15 py-1.5 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/25 transition-smooth"
                          >
                            Confirm Signature
                          </button>
                        </div>
                      </div>

                      {/* Witness field */}
                      <div>
                        <p className="text-[10px] font-semibold text-muted-foreground mb-1">
                          Witness Name
                        </p>
                        <input
                          type="text"
                          data-ocid="technician.signoff.witness.input"
                          defaultValue="Ravi Shankar (Security Officer)"
                          className="w-full rounded border border-input bg-background px-2.5 py-1.5 text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
                        />
                      </div>

                      {/* DocuSign details */}
                      <div className="rounded border border-primary/25 bg-primary/5 p-2.5 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                          <p className="text-[10px] font-bold text-primary">
                            Confirmed by DocuSign API
                          </p>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">
                            DocuSign Certificate ID
                          </span>
                          <span className="font-mono text-foreground">
                            DS-2024-89KL7MP
                          </span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">
                            Digital Timestamp
                          </span>
                          <span className="font-mono text-foreground">
                            Jan 12, 2025 11:08 AM IST
                          </span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">
                            Tech countersign (local_auth)
                          </span>
                          <span className="text-emerald-300">
                            ✓ TECH-2024-0012
                          </span>
                        </div>
                      </div>

                      {/* Compliance statement */}
                      <div className="rounded border border-border bg-muted/10 px-3 py-2">
                        <p className="text-[10px] text-foreground leading-relaxed italic">
                          "I confirm the work is completed satisfactorily per IS
                          17900:2025 standards and all safety requirements have
                          been met."
                        </p>
                      </div>

                      <button
                        type="button"
                        data-ocid="technician.signoff.submit_button"
                        disabled={!isOnline}
                        onClick={() => {
                          if (jobsData && jobsData.length > 0) {
                            const activeJob = jobsData.find(
                              (j) =>
                                j.state !==
                                  ("completed" as unknown as JobState) &&
                                j.state !== ("closed" as unknown as JobState),
                            );
                            if (activeJob) {
                              updateJobState.mutate({
                                jobId: activeJob.id,
                                newState: "pendingSig" as unknown as JobState,
                              });
                            }
                          }
                          setActiveStep(5);
                        }}
                        className="w-full rounded border border-amber-500/40 bg-amber-500/20 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth flex items-center justify-center gap-2"
                      >
                        <PenLine className="h-4 w-4" /> Submit Signature —
                        Proceed to Payment
                      </button>
                    </div>
                  )}
                  {activeStep > 4 && (
                    <p className="text-[10px] text-emerald-400">
                      ✓ Ananya Krishnamurthy signed · Aadhaar verified ·
                      DocuSign ID: DS-2024-89KL7MP
                    </p>
                  )}
                </div>

                {/* ── STEP 5: PAYMENT RELEASE ───────────────────────────── */}
                <div
                  data-ocid="technician.payment.panel"
                  className={cn(
                    "rounded-lg border p-3 transition-smooth",
                    activeStep === 5
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-border bg-card/50 opacity-60",
                  )}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {activeStep < 5 && (
                      <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                    <h3
                      className={cn(
                        "font-display text-sm font-semibold flex items-center gap-2",
                        activeStep === 5
                          ? "text-emerald-300"
                          : "text-muted-foreground",
                      )}
                    >
                      <Wallet className="h-4 w-4" /> Step 5 — Payment Release
                    </h3>
                  </div>

                  {activeStep === 5 && (
                    <div className="space-y-3">
                      {/* Job completion summary */}
                      <div className="rounded border border-border bg-background p-2.5 space-y-1">
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                          Job Completion Summary
                        </p>
                        {[
                          ["Job Type", "Standard Maintenance"],
                          ["Building", "DLF Cyber City, Gurugram"],
                          ["Elevator", "KONE KE300 MRL · ELV-DLF-021"],
                          ["Client", "Ananya Krishnamurthy"],
                          ["Duration", `${formatElapsed(elapsedSeconds)}`],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex justify-between text-[10px]"
                          >
                            <span className="text-muted-foreground">
                              {label}
                            </span>
                            <span className="text-foreground font-medium">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Commission breakdown */}
                      <div className="rounded border border-border bg-background p-2.5">
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                          Commission Breakdown
                        </p>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">
                              Base Job Amount
                            </span>
                            <span className="font-mono font-semibold text-foreground">
                              ₹{baseAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">
                              Platform Commission ({commRate}% — Standard)
                            </span>
                            <span className="font-mono text-red-400">
                              −₹{commAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">
                              GST on Commission (18%)
                            </span>
                            <span className="font-mono text-muted-foreground text-[10px]">
                              ₹{gstOnComm} — borne by platform
                            </span>
                          </div>
                          <div className="border-t border-border pt-1.5 flex justify-between text-sm">
                            <span className="font-bold text-foreground">
                              Net Technician Payout
                            </span>
                            <span className="font-mono font-bold text-emerald-300">
                              ₹{techPayout.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* TDS note */}
                      <div className="rounded border border-amber-500/20 bg-amber-500/5 px-3 py-2">
                        <p className="text-[9px] text-amber-300">
                          TDS @ 2% (₹{tds}) deducted — Form 16A will be
                          generated and available in your wallet.
                        </p>
                      </div>

                      {/* Razorpay payout */}
                      <div className="rounded border border-emerald-500/25 bg-emerald-500/5 p-2.5">
                        <div className="flex items-center gap-2 mb-2">
                          <CreditCard className="h-3.5 w-3.5 text-emerald-400" />
                          <p className="text-[10px] font-bold text-emerald-300">
                            Razorpay Payout Details
                          </p>
                        </div>
                        {[
                          ["Payout to", "HDFC Bank ••••4521"],
                          ["Method", "IMPS/NEFT"],
                          ["Estimated credit", "Within 2 hours"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex justify-between text-[9px]"
                          >
                            <span className="text-muted-foreground">
                              {label}
                            </span>
                            <span className="font-mono text-foreground">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        data-ocid="technician.payment.complete_button"
                        disabled={!isOnline}
                        onClick={() => {
                          if (jobsData && jobsData.length > 0) {
                            const activeJob = jobsData.find(
                              (j) =>
                                j.state !==
                                  ("completed" as unknown as JobState) &&
                                j.state !== ("closed" as unknown as JobState),
                            );
                            if (activeJob) {
                              updateJobState.mutate({
                                jobId: activeJob.id,
                                newState: "completed" as unknown as JobState,
                              });
                            }
                          }
                          setJobCompleted(true);
                        }}
                        className="w-full rounded border border-emerald-500/40 bg-emerald-500/20 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Confirm Job
                        Complete &amp; Release Payment
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 3: EARNINGS WALLET                                             */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "earnings" && (
          <div
            className="flex-1 overflow-y-auto p-3 space-y-3"
            data-ocid="technician.earnings.panel"
          >
            {/* Wallet summary card */}
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Wallet className="h-4 w-4 text-amber-400" />
                <p className="font-display text-xs font-bold text-foreground uppercase tracking-wider">
                  Earnings Wallet — Razorpay Connected
                </p>
              </div>
              <div className="text-center mb-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Month to Date
                </p>
                <p className="font-display text-3xl font-bold text-foreground mt-1">
                  {totalEarningsINR !== null
                    ? `₹${Math.round(totalEarningsINR).toLocaleString()}`
                    : "₹28,450"}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                {[
                  {
                    label: "Pending Payout",
                    value:
                      pendingEarningsINR !== null
                        ? `₹${Math.round(pendingEarningsINR).toLocaleString()}`
                        : "₹4,280",
                    sub: "Current job",
                    color: "text-amber-300",
                  },
                  {
                    label: "Available",
                    value:
                      availableEarningsINR !== null
                        ? `₹${Math.round(availableEarningsINR).toLocaleString()}`
                        : "₹22,170",
                    sub: "Withdrawable",
                    color: "text-primary",
                  },
                  {
                    label: "Avg Rating",
                    value: "4.8★",
                    sub: "847 jobs",
                    color: "text-amber-400",
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="text-center"
                    data-ocid={`technician.earnings.kpi.${card.label.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    <p
                      className={cn("font-mono text-sm font-bold", card.color)}
                    >
                      {card.value}
                    </p>
                    <p className="text-[9px] text-muted-foreground mt-0.5">
                      {card.label}
                    </p>
                    <p className="text-[8px] text-muted-foreground/60">
                      {card.sub}
                    </p>
                  </div>
                ))}
              </div>
              {/* Last payout PAID badge */}
              <div className="mt-3 rounded border border-emerald-500/25 bg-emerald-500/5 px-2.5 py-2 flex items-center gap-2">
                <IndianRupee className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold text-foreground">
                    Last payout: ₹22,170 — Jan 9, 2025
                  </p>
                  <p className="text-[9px] text-muted-foreground">
                    IMPS · rpay_N8K7M6P
                  </p>
                </div>
                <span className="rounded bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-bold text-emerald-300 shrink-0">
                  PAID ✓
                </span>
              </div>
            </div>

            {/* Commission breakdown table */}
            <div className="rounded-lg border border-border bg-card p-3">
              <h3 className="font-display text-xs font-semibold text-foreground mb-3 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5 text-amber-400" /> Commission
                Breakdown by Type
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      {["Type", "Jobs", "Total Earned", "Avg/Job"].map((h) => (
                        <th
                          key={h}
                          className="text-left pb-2 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        type: "Standard (15%)",
                        jobs: 18,
                        total: 12400,
                        avg: 688,
                        color: "text-primary",
                      },
                      {
                        type: "Emergency (18%)",
                        jobs: 5,
                        total: 9800,
                        avg: 1960,
                        color: "text-red-300",
                      },
                      {
                        type: "AMC (12%)",
                        jobs: 8,
                        total: 6250,
                        avg: 781,
                        color: "text-emerald-300",
                      },
                      {
                        type: "Total",
                        jobs: 31,
                        total: 28450,
                        avg: 918,
                        color: "text-amber-300",
                      },
                    ].map((row, i) => (
                      <tr
                        key={row.type}
                        className={cn(
                          "border-b border-border/40",
                          i === 3 && "border-t border-border font-bold",
                        )}
                      >
                        <td className={cn("py-2 text-[10px]", row.color)}>
                          {row.type}
                        </td>
                        <td className="py-2 text-center font-mono text-[10px] text-muted-foreground">
                          {row.jobs}
                        </td>
                        <td className="py-2 text-right font-mono text-[10px] text-foreground">
                          ₹{row.total.toLocaleString()}
                        </td>
                        <td className="py-2 text-right font-mono text-[10px] text-muted-foreground">
                          ₹{row.avg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pending payout banner */}
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2.5 flex items-center gap-3">
              <IndianRupee className="h-5 w-5 text-amber-400 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-amber-300">
                  Pending Payout:{" "}
                  {pendingEarningsINR !== null
                    ? `₹${Math.round(pendingEarningsINR).toLocaleString()}`
                    : "₹4,280"}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  JOB-2024-0847 · Est. within 2 hours · Razorpay escrow
                </p>
              </div>
              <button
                type="button"
                data-ocid="technician.earnings.withdraw_button"
                className="rounded border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-[10px] font-bold text-amber-300 hover:bg-amber-500/30 transition-smooth whitespace-nowrap shrink-0"
              >
                Withdraw
              </button>
            </div>

            {/* Payout history */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-wider">
                  Payout History
                </h3>
                <span className="text-[10px] text-muted-foreground">
                  Last 10 payouts
                </span>
              </div>
              <div className="overflow-x-auto">
                <table
                  className="w-full text-xs"
                  data-ocid="technician.payouts.table"
                >
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      {[
                        "Date",
                        "Amount",
                        "Jobs",
                        "Type",
                        "Razorpay ID",
                        "Status",
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left px-2 py-2 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PAYOUTS.map((row, i) => (
                      <tr
                        key={row.ref}
                        className="border-b border-border/40 hover:bg-card/80 transition-smooth"
                        data-ocid={`technician.payouts.item.${i + 1}`}
                      >
                        <td className="px-2 py-1.5 text-muted-foreground whitespace-nowrap text-[10px]">
                          {row.date}
                        </td>
                        <td className="px-2 py-1.5 font-mono font-semibold text-foreground whitespace-nowrap text-[10px]">
                          ₹{row.amount.toLocaleString()}
                        </td>
                        <td className="px-2 py-1.5 text-center text-muted-foreground text-[10px]">
                          {row.jobs}
                        </td>
                        <td className="px-2 py-1.5 text-muted-foreground text-[10px]">
                          {row.method}
                        </td>
                        <td className="px-2 py-1.5 font-mono text-[9px] text-muted-foreground whitespace-nowrap">
                          {row.ref}
                        </td>
                        <td className="px-2 py-1.5 whitespace-nowrap">
                          <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[8px] font-bold bg-emerald-500/15 text-emerald-300">
                            ✓ PAID
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Monthly bar chart */}
            <div className="rounded-lg border border-border bg-card p-3">
              <h3 className="font-display text-xs font-semibold text-foreground mb-3 uppercase tracking-wider">
                Monthly Earnings
              </h3>
              <div className="flex items-end gap-2 h-20">
                {[
                  { month: "Nov", amount: 24500, pct: 64 },
                  { month: "Dec", amount: 28200, pct: 73 },
                  { month: "Jan", amount: 31000, pct: 80 },
                  { month: "Feb", amount: 26800, pct: 70 },
                  { month: "Mar", amount: 35400, pct: 92 },
                  { month: "Apr", amount: 28450, pct: 74 },
                ].map((bar) => (
                  <div
                    key={bar.month}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[9px] font-mono text-amber-300">
                      ₹{(bar.amount / 1000).toFixed(0)}k
                    </span>
                    <div
                      className="w-full rounded-t bg-amber-500/40 border border-amber-500/30 transition-smooth"
                      style={{ height: `${bar.pct}%` }}
                    />
                    <span className="text-[9px] text-muted-foreground">
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 4: VERTEX AI GEMINI ASSISTANT                                  */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "ai" && (
          <div
            className="flex flex-col flex-1"
            data-ocid="technician.ai.panel"
            style={{ minHeight: "60vh" }}
          >
            {/* AI header */}
            <div className="bg-card border-b border-border px-3 py-2.5">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-9 w-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                  <Bot className="h-4.5 w-4.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground">
                    Gemini Pro | Vertex AI | Real-time Field Assistant
                  </p>
                  <p className="text-[9px] text-muted-foreground">
                    IS 17900 · OEM databases · Fault codes · BigQuery ML
                  </p>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <Badge
                    variant="outline"
                    className="text-[9px] text-primary border-primary/30 bg-primary/10 whitespace-nowrap"
                  >
                    Gemini Pro
                  </Badge>
                  <span className="text-[8px] text-muted-foreground">
                    ~2.1s avg response
                  </span>
                </div>
              </div>
              {/* Quick queries */}
              <div className="flex flex-col gap-1">
                <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                  Quick Queries
                </p>
                <div className="flex flex-wrap gap-1">
                  {QUICK_QUERIES.slice(0, 3).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setAiInput(q)}
                      data-ocid="technician.ai.quick_query_button"
                      className="rounded-full px-2 py-0.5 text-[9px] border border-primary/25 bg-primary/5 text-primary/80 hover:bg-primary/15 transition-smooth max-w-[200px] truncate"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* BigQuery ML alert */}
            <div
              className="bg-amber-500/10 border-b border-amber-500/30 px-3 py-2 flex items-start gap-2"
              data-ocid="technician.ai.ml_alert"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-amber-300 font-medium">
                BigQuery ML Alert: 78% probability of motor wear on ELV-DLF-021
                — schedule preventive maintenance within 45 days
              </p>
            </div>

            {/* Chat messages */}
            <div
              className="flex-1 p-3 space-y-3 overflow-y-auto"
              data-ocid="technician.ai.chat"
            >
              {AI_MESSAGES.map((msg, idx) => (
                <div
                  key={`${msg.role}-${msg.time}-${idx}`}
                  className={cn(
                    "flex gap-2",
                    msg.role === "user" ? "justify-end" : "justify-start",
                  )}
                  data-ocid={`technician.ai.message.${idx + 1}`}
                >
                  {msg.role === "ai" && (
                    <div
                      className={cn(
                        "h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                        msg.isAlert
                          ? "bg-amber-500/20 border border-amber-500/30"
                          : msg.isOem
                            ? "bg-blue-500/20 border border-blue-500/30"
                            : "bg-primary/20 border border-primary/30",
                      )}
                    >
                      {msg.isAlert ? (
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                      ) : msg.isOem ? (
                        <MessageSquare className="h-3.5 w-3.5 text-blue-400" />
                      ) : (
                        <Bot className="h-3.5 w-3.5 text-primary" />
                      )}
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[82%] rounded-lg px-3 py-2 text-[11px] leading-relaxed border",
                      msg.role === "user"
                        ? "rounded-tr-sm bg-primary/20 border-primary/30 text-foreground"
                        : msg.isAlert
                          ? "rounded-tl-sm bg-amber-500/10 border-amber-500/25 text-foreground"
                          : msg.isOem
                            ? "rounded-tl-sm bg-blue-500/10 border-blue-500/25 text-foreground"
                            : "rounded-tl-sm bg-card border-border text-foreground",
                    )}
                  >
                    {msg.role === "ai" && msg.isAlert && (
                      <p className="text-[9px] font-bold text-amber-300 uppercase tracking-wider mb-1">
                        ⚠ BigQuery ML Insight
                      </p>
                    )}
                    {msg.role === "ai" && msg.isOem && (
                      <p className="text-[9px] font-bold text-blue-300 uppercase tracking-wider mb-1">
                        🔧 OEM Database Match
                      </p>
                    )}
                    {msg.text}
                    <p className="text-[9px] text-muted-foreground mt-1.5">
                      {msg.time} ·{" "}
                      {msg.role === "user"
                        ? "Rajesh Kumar Sharma"
                        : "Gemini 1.5 Pro"}
                    </p>
                  </div>
                  {msg.role === "user" && (
                    <div className="h-7 w-7 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[9px] font-bold text-amber-300">
                        RK
                      </span>
                    </div>
                  )}
                </div>
              ))}
              {/* Typing indicator */}
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <div className="h-5 w-5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                  <Bot className="h-3 w-3 text-primary" />
                </div>
                <div className="flex gap-0.5">
                  {["0ms", "150ms", "300ms"].map((delay) => (
                    <span
                      key={delay}
                      className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-bounce"
                      style={{ animationDelay: delay }}
                    />
                  ))}
                </div>
                <span>Gemini ready to assist... ~2.1s avg response time</span>
              </div>
            </div>

            {/* AI input */}
            <div
              className="bg-card border-t border-border p-3"
              data-ocid="technician.ai.input_area"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask Gemini about this job, IS 17900, spare parts..."
                  data-ocid="technician.ai.input"
                  className="flex-1 rounded border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
                />
                <Button
                  size="sm"
                  data-ocid="technician.ai.send_button"
                  className="h-8 w-8 p-0 bg-primary hover:bg-primary/90 shrink-0"
                >
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
              <p className="text-[9px] text-muted-foreground mt-1.5 text-center">
                Powered by Vertex AI Gemini · Google Cloud · Field-tuned for IS
                17900:2025
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
