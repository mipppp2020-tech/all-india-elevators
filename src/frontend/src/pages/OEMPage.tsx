import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Book,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck,
  FileText,
  Globe,
  IndianRupee,
  Key,
  Layers,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Server,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Webhook,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ActiveTab = "api" | "warranty" | "parts" | "reports" | "financials";

type OEMKey = "kone" | "otis" | "schindler" | "thyssenkrupp";

interface OEMProfile {
  id: OEMKey;
  name: string;
  gstin: string;
  apiKey: string;
  webhookUrl: string;
  lastSync: string;
  status: "ACTIVE" | "WARNING" | "INACTIVE";
  city: string;
  contactName: string;
  contactEmail: string;
}

// ─── OEM Profiles ─────────────────────────────────────────────────────────────

const OEM_PROFILES: Record<OEMKey, OEMProfile> = {
  kone: {
    id: "kone",
    name: "KONE India",
    gstin: "27AABCK1234F1ZX",
    apiKey: "KONE-LF-2024-API-K7P2M8N3",
    webhookUrl: "https://api.kone.in/aiec/webhooks/v2",
    lastSync: "15 Apr 2026, 14:17",
    status: "ACTIVE",
    city: "Mumbai",
    contactName: "Rohit Mahajan",
    contactEmail: "rohit.mahajan@kone.com",
  },
  otis: {
    id: "otis",
    name: "Otis India",
    gstin: "27AABCO4567G2ZY",
    apiKey: "OTIS-LF-2024-API-X9P3N7K2",
    webhookUrl: "https://webhook.otis.com/aiec/notify",
    lastSync: "15 Apr 2026, 13:45",
    status: "ACTIVE",
    city: "Mumbai",
    contactName: "Anil Kapoor",
    contactEmail: "anil.kapoor@otis.com",
  },
  schindler: {
    id: "schindler",
    name: "Schindler India",
    gstin: "29AABCS7890H3ZZ",
    apiKey: "SCHN-LF-2024-API-Q2M8P4K6",
    webhookUrl: "https://api.schindler.in/platform/aiec",
    lastSync: "15 Apr 2026, 12:30",
    status: "ACTIVE",
    city: "Bengaluru",
    contactName: "Pradeep Verma",
    contactEmail: "pradeep.verma@schindler.com",
  },
  thyssenkrupp: {
    id: "thyssenkrupp",
    name: "ThyssenKrupp India",
    gstin: "07AABCT2345I4ZW",
    apiKey: "TKRP-LF-2024-API-R5N1Q9L7",
    webhookUrl: "https://webhook.thyssenkrupp.in/aiec",
    lastSync: "15 Apr 2026, 11:00",
    status: "WARNING",
    city: "New Delhi",
    contactName: "Sunita Joshi",
    contactEmail: "sunita.joshi@thyssenkrupp.com",
  },
};

// ─── Webhook Endpoints ────────────────────────────────────────────────────────

const WEBHOOK_ENDPOINTS = [
  {
    method: "POST",
    path: "/api/v1/warranty-jobs/push",
    status: "ACTIVE",
    statusOk: true,
    uptime: "99.97%",
    latency: "234ms",
    lastCall: "2 min ago",
  },
  {
    method: "POST",
    path: "/api/v1/parts-sync/catalog",
    status: "ACTIVE",
    statusOk: true,
    uptime: "99.91%",
    latency: "187ms",
    lastCall: "15 min ago",
  },
  {
    method: "GET",
    path: "/api/v1/completion-reports/{jobId}",
    status: "ACTIVE",
    statusOk: true,
    uptime: "99.99%",
    latency: "89ms",
    lastCall: "4 hours ago",
  },
  {
    method: "POST",
    path: "/api/v1/payment-webhooks",
    status: "WARNING",
    statusOk: false,
    uptime: "97.3%",
    latency: "892ms",
    lastCall: "38 min ago",
    issue: "High latency detected",
  },
];

const WEBHOOK_EVENTS = [
  {
    time: "14:32:01",
    method: "POST",
    endpoint: "warranty-job",
    code: 201,
    label: "201 CREATED",
    detail: "warranty-job-id: WJ-2025-0234",
    latency: "247ms",
  },
  {
    time: "14:17:44",
    method: "POST",
    endpoint: "parts-sync",
    code: 200,
    label: "200 OK",
    detail: "187 parts updated",
    latency: "189ms",
  },
  {
    time: "10:05:12",
    method: "GET",
    endpoint: "completion-report",
    code: 200,
    label: "200 OK",
    detail: "JOB-2024-0831",
    latency: "91ms",
  },
];

// ─── Warranty Jobs ─────────────────────────────────────────────────────────────

const ACTIVE_WARRANTY_JOBS = [
  {
    id: "WJ-2025-0234",
    elevator: "KONE-B12-E3",
    issue: "Motor overhaul",
    priority: "CRITICAL",
    technician: "Rajesh Sharma",
    status: "WORK_IN_PROGRESS",
    date: "Jan 12",
    coverage: "Full Warranty",
  },
  {
    id: "WJ-2025-0228",
    elevator: "KONE-K-E1",
    issue: "Brake adjustment",
    priority: "HIGH",
    technician: "Amit Patel",
    status: "ASSIGNED",
    date: "Jan 10",
    coverage: "Parts Only",
  },
  {
    id: "WJ-2025-0219",
    elevator: "KONE-N-E2",
    issue: "Door sensor",
    priority: "MEDIUM",
    technician: "Priya Singh",
    status: "CLOSED",
    date: "Jan 8",
    coverage: "Full Warranty",
  },
];

const MATCHED_TECHNICIANS = [
  {
    name: "Anand Verma Kumar",
    cert: "IS 17900 L3 Cert | KONE Certified",
    distance: "3.2km",
    rating: "4.9",
    avail: "Available Now",
    eta: "8 min",
    top: true,
  },
  {
    name: "Deepak Pillai",
    cert: "IS 17900 L2 Cert | KONE Certified",
    distance: "5.1km",
    rating: "4.7",
    avail: "Available Now",
    eta: "13 min",
    top: false,
  },
  {
    name: "Suresh Kumar",
    cert: "IS 17900 L2 Cert",
    distance: "7.8km",
    rating: "4.5",
    avail: "In 30 min",
    eta: "38 min",
    top: false,
  },
];

// ─── Parts Catalog ─────────────────────────────────────────────────────────────

const PARTS_CATALOG = [
  {
    sku: "KONE-BRAKE-001",
    name: "Brake Lining Set",
    brand: "KONE",
    category: "Safety",
    stock: 24,
    oemPrice: 2800,
    platformPrice: 3024,
    lastSync: "15 min ago",
    lowStock: false,
  },
  {
    sku: "KONE-OIL-32",
    name: "Hydraulic Oil 32G (5L)",
    brand: "KONE",
    category: "Consumable",
    stock: 158,
    oemPrice: 787,
    platformPrice: 850,
    lastSync: "15 min ago",
    lowStock: false,
  },
  {
    sku: "KONE-ROPE-12",
    name: "Steel Rope 12mm (100m)",
    brand: "KONE",
    category: "Structural",
    stock: 8,
    oemPrice: 12500,
    platformPrice: 13500,
    lastSync: "15 min ago",
    lowStock: true,
  },
  {
    sku: "KONE-MTR-V5",
    name: "Traction Motor V5",
    brand: "KONE",
    category: "Core Component",
    stock: 2,
    oemPrice: 85000,
    platformPrice: 91800,
    lastSync: "1 hour ago",
    lowStock: true,
  },
];

const PURCHASE_ORDERS = [
  {
    id: "PO-2025-047",
    sku: "KONE-BRAKE-001",
    partName: "Brake Lining Set",
    qty: 12,
    supplier: "KONE Direct",
    total: 33600,
    eta: "Jan 18",
    status: "Awaiting Approval",
  },
  {
    id: "PO-2025-044",
    sku: "KONE-ROPE-12",
    partName: "Steel Rope 12mm (100m)",
    qty: 4,
    supplier: "KONE Direct",
    total: 50000,
    eta: "Jan 22",
    status: "Approved",
  },
];

// ─── Completion Reports ────────────────────────────────────────────────────────

const COMPLETION_REPORTS = [
  {
    jobId: "JOB-2024-0831",
    elevator: "KONE-B12-E3",
    technician: "Rajesh Sharma",
    date: "Jan 10",
    laborHours: "3.5 hrs",
    partsCount: 2,
    partsValue: 1490,
    docusignId: "DS-2024-89KL7MP",
    building: "DLF Cyber City Tower A",
    client: "Ananya Krishnamurthy",
    startTime: "09:15",
    endTime: "12:45",
    rate: "₹850/hr",
    laborCost: 2975,
    parts: [
      { sku: "KONE-BRAKE-001", name: "Brake Lining Set", qty: 1, cost: 3024 },
      { sku: "KONE-OIL-32", name: "Hydraulic Oil 32G (5L)", qty: 1, cost: 850 },
    ],
    checklistScore: "49/49 (100%)",
    checklistSections: [
      "Safety Checks",
      "Mechanical",
      "Electrical",
      "Door System",
      "Emergency Systems",
    ],
    docusignTime: "Jan 10, 2024 at 13:02 IST",
    techCert: "BIS-AM-2024, OEM-KN-2024",
  },
  {
    jobId: "JOB-2024-0824",
    elevator: "KONE-K-E1",
    technician: "Anand Verma",
    date: "Jan 8",
    laborHours: "2.0 hrs",
    partsCount: 1,
    partsValue: 850,
    docusignId: "DS-2024-88JK6LP",
    building: "Prestige Meridian Park West",
    client: "Suresh Patel",
    startTime: "10:00",
    endTime: "12:00",
    rate: "₹850/hr",
    laborCost: 1700,
    parts: [
      { sku: "KONE-OIL-32", name: "Hydraulic Oil 32G (5L)", qty: 1, cost: 850 },
    ],
    checklistScore: "47/49 (96%)",
    checklistSections: [
      "Safety Checks",
      "Mechanical",
      "Electrical",
      "Door System",
    ],
    docusignTime: "Jan 8, 2024 at 12:15 IST",
    techCert: "BIS-AM-2024, OEM-KN-2023",
  },
];

// ─── Financials Data ──────────────────────────────────────────────────────────

const PAYOUT_HISTORY = [
  {
    period: "Jan 1–10",
    jobs: 21,
    gross: 189000,
    fees: 5400,
    net: 183600,
    razorpayId: "rpay_OEM_K_N9P",
    status: "PAID",
  },
  {
    period: "Dec 21–31",
    jobs: 18,
    gross: 162000,
    fees: 4620,
    net: 157380,
    razorpayId: "rpay_OEM_K_M8O",
    status: "PAID",
  },
  {
    period: "Dec 11–20",
    jobs: 15,
    gross: 135000,
    fees: 3850,
    net: 131150,
    razorpayId: "rpay_OEM_K_L7N",
    status: "PAID",
  },
];

const ROUTING_FEE_STRUCTURE = [
  {
    type: "Standard jobs",
    fee: 250,
    cgst: 22.5,
    sgst: 22.5,
    gst: 45,
    total: 295,
    thisMonth: { count: 34, amount: 8500 },
  },
  {
    type: "Emergency jobs",
    fee: 450,
    cgst: 40.5,
    sgst: 40.5,
    gst: 81,
    total: 531,
    thisMonth: { count: 9, amount: 4050 },
  },
  {
    type: "AMC jobs",
    fee: 180,
    cgst: 16.2,
    sgst: 16.2,
    gst: 32.4,
    total: 212.4,
    thisMonth: { count: 4, amount: 720 },
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatINR(v: number) {
  return `₹${v.toLocaleString("en-IN")}`;
}

function maskApiKey(key: string) {
  const parts = key.split("-");
  return `****-****-****-${parts[parts.length - 1]}`;
}

function MethodBadge({ method }: { method: string }) {
  const map: Record<string, string> = {
    POST: "bg-primary/15 text-primary border-primary/30",
    GET: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    PUT: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    DELETE: "bg-red-500/15 text-red-400 border-red-500/30",
  };
  return (
    <span
      className={cn(
        "text-[10px] font-bold font-mono border rounded px-2 py-0.5",
        map[method] ?? "bg-muted text-muted-foreground border-border",
      )}
    >
      {method}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    CRITICAL: "text-red-400 border-red-500/30 bg-red-500/10",
    HIGH: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    MEDIUM: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    LOW: "text-muted-foreground border-border bg-muted/30",
  };
  return (
    <span
      className={cn(
        "text-[10px] font-bold font-mono border rounded px-1.5 py-0.5",
        map[priority],
      )}
    >
      {priority}
    </span>
  );
}

function JobStatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    WORK_IN_PROGRESS:
      "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    ASSIGNED: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    CLOSED: "bg-muted text-muted-foreground border-border",
    PUSHED: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    MATCHED: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  };
  return (
    <span
      className={cn(
        "text-[10px] font-semibold font-mono border rounded px-1.5 py-0.5 whitespace-nowrap",
        map[status] ?? "bg-muted text-muted-foreground border-border",
      )}
    >
      {status === "CLOSED" ? "CLOSED ✓" : status.replace(/_/g, " ")}
    </span>
  );
}

// ─── OEM Selector Header ──────────────────────────────────────────────────────

function OEMSelectorHeader({
  selected,
  onSelect,
}: { selected: OEMKey; onSelect: (k: OEMKey) => void }) {
  const [open, setOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [rotating, setRotating] = useState(false);
  const profile = OEM_PROFILES[selected];

  function handleRotate() {
    setRotating(true);
    setTimeout(() => setRotating(false), 1500);
  }

  return (
    <div className="border-b border-border bg-card px-6 py-5 shrink-0">
      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/15 border border-primary/30">
            <Server className="h-4.5 w-4.5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-xl text-foreground">
                ALL INDIA ELEVATORS COMPANY — OEM Partner Portal
              </h1>
              <Badge
                variant="outline"
                className="text-[10px] font-mono bg-primary/5 border-primary/30 text-primary"
              >
                API + Dashboard Access
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              REST API v2.0 · Firebase Firestore · DPDPA 2023 Compliant ·
              HMAC-SHA256
            </p>
          </div>
        </div>
      </div>

      {/* OEM selector + profile */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
        {/* Dropdown selector */}
        <div className="relative">
          <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1.5">
            Current OEM Partner
          </p>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            data-ocid="oem.selector.dropdown"
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted/60 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full shrink-0",
                  profile.status === "ACTIVE"
                    ? "bg-emerald-400 animate-pulse"
                    : profile.status === "WARNING"
                      ? "bg-amber-400 animate-pulse"
                      : "bg-muted-foreground",
                )}
              />
              <span className="text-sm font-semibold text-foreground">
                {profile.name}
              </span>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform",
                open && "rotate-180",
              )}
            />
          </button>
          {open && (
            <div
              className="absolute z-20 top-full mt-1 w-full rounded-lg border border-border bg-card shadow-lg overflow-hidden"
              data-ocid="oem.selector.menu"
            >
              {(Object.keys(OEM_PROFILES) as OEMKey[]).map((key) => {
                const p = OEM_PROFILES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onSelect(key);
                      setOpen(false);
                    }}
                    data-ocid={`oem.selector.option.${key}`}
                    className={cn(
                      "w-full flex items-center gap-2 px-3 py-2.5 text-left hover:bg-muted/50 transition-colors",
                      selected === key && "bg-primary/10",
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full shrink-0",
                        p.status === "ACTIVE"
                          ? "bg-emerald-400"
                          : p.status === "WARNING"
                            ? "bg-amber-400"
                            : "bg-muted-foreground",
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground">
                        {p.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-mono truncate">
                        {p.city}
                      </p>
                    </div>
                    {selected === key && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary ml-auto shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Profile card */}
        <div className="rounded-xl border border-border bg-muted/20 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-0.5">
                Company
              </p>
              <p className="text-xs font-bold text-foreground">
                {profile.name}
              </p>
              <p className="text-[10px] text-muted-foreground font-mono">
                GSTIN: {profile.gstin}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-0.5">
                API Key
              </p>
              <div className="flex items-center gap-1.5">
                <p className="text-[11px] text-foreground font-mono">
                  {showApiKey ? profile.apiKey : maskApiKey(profile.apiKey)}
                </p>
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Toggle API key visibility"
                >
                  {showApiKey ? (
                    <EyeOff className="h-3 w-3" />
                  ) : (
                    <Eye className="h-3 w-3" />
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={handleRotate}
                data-ocid="oem.profile.rotate_key_button"
                className="flex items-center gap-1 mt-1 text-[10px] text-primary hover:text-primary/80 font-mono transition-colors"
              >
                <RotateCcw
                  className={cn("h-2.5 w-2.5", rotating && "animate-spin")}
                />
                {rotating ? "Rotating…" : "Rotate API Key"}
              </button>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-0.5">
                Webhook URL
              </p>
              <p className="text-[11px] text-foreground font-mono truncate max-w-[180px]">
                {profile.webhookUrl}
              </p>
              <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                OAuth2: warranty:write, parts:read
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-0.5">
                Last Sync
              </p>
              <p className="text-[11px] text-emerald-400 font-mono">
                {profile.lastSync}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    profile.status === "ACTIVE"
                      ? "bg-emerald-400 animate-pulse"
                      : "bg-amber-400 animate-pulse",
                  )}
                />
                <span
                  className={cn(
                    "text-[10px] font-mono",
                    profile.status === "ACTIVE"
                      ? "text-emerald-400"
                      : "text-amber-400",
                  )}
                >
                  {profile.status === "ACTIVE"
                    ? "API Active"
                    : "High Latency Warning"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {[
          {
            label: "Total Jobs This Month",
            value: "47",
            color: "text-foreground",
            sub: "Jan 2026",
          },
          {
            label: "Gross OEM Value",
            value: "₹4,23,500",
            color: "text-primary",
            sub: "All jobs combined",
          },
          {
            label: "Platform Routing Fees",
            value: "₹12,100",
            color: "text-amber-400",
            sub: "Std + Emergency + AMC",
          },
          {
            label: "Net OEM Payout",
            value: "₹4,11,400",
            color: "text-emerald-400",
            sub: "₹65,000 pending",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-border bg-background/50 p-3"
          >
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              {kpi.label}
            </p>
            <p
              className={cn("font-display text-xl font-bold mt-0.5", kpi.color)}
            >
              {kpi.value}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tab 1: API Integration ───────────────────────────────────────────────────

function ApiIntegrationTab({ oemKey }: { oemKey: OEMKey }) {
  const profile = OEM_PROFILES[oemKey];
  const [testSent, setTestSent] = useState(false);
  const [testLoading, setTestLoading] = useState(false);

  function handleTestWebhook() {
    setTestLoading(true);
    setTimeout(() => {
      setTestLoading(false);
      setTestSent(true);
    }, 1200);
  }

  return (
    <div className="space-y-6">
      {/* Webhook Endpoints Table */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Webhook Endpoints Status
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Method",
                    "Endpoint Path",
                    "Status",
                    "Uptime",
                    "Avg Latency",
                    "Last Call",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {WEBHOOK_ENDPOINTS.map((ep, i) => (
                  <tr
                    key={ep.path}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`oem.webhook_endpoint.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <MethodBadge method={ep.method} />
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                      {ep.path}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {ep.statusOk ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                        )}
                        <span
                          className={cn(
                            "text-[11px] font-mono",
                            ep.statusOk ? "text-emerald-400" : "text-amber-400",
                          )}
                        >
                          {ep.status} {ep.statusOk ? "🟢" : "⚠️"}
                        </span>
                      </div>
                      {ep.issue && (
                        <p className="text-[10px] text-amber-400/80 font-mono mt-0.5">
                          "{ep.issue}"
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground">
                      {ep.uptime}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3 font-mono text-[11px]",
                        ep.statusOk
                          ? "text-foreground"
                          : "text-amber-400 font-semibold",
                      )}
                    >
                      {ep.latency}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                      {ep.lastCall}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-[10px] h-6 px-2 border-border"
                        data-ocid={`oem.test_endpoint.${i + 1}`}
                      >
                        Test
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Auth + Test Webhook */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Auth section */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
            Authentication
          </h3>
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Key className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-foreground">
                  API Key (Bearer token) + HMAC-SHA256
                </p>
                <p className="text-[11px] text-muted-foreground font-mono mt-0.5">
                  Method: Authorization: Bearer &lt;API_KEY&gt;
                </p>
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground font-mono">
                  API Key
                </span>
                <span className="text-[11px] text-foreground font-mono">
                  {maskApiKey(profile.apiKey)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground font-mono">
                  Signature
                </span>
                <span className="text-[11px] text-foreground font-mono">
                  HMAC-SHA256 verification
                </span>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">
                  OAuth2 Scopes
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "warranty:write",
                    "parts:read",
                    "reports:read",
                    "payments:read",
                  ].map((scope) => (
                    <span
                      key={scope}
                      className="text-[10px] font-mono border rounded px-1.5 py-0.5 bg-primary/10 border-primary/25 text-primary"
                    >
                      {scope}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full border-primary/30 text-primary hover:bg-primary/10 font-mono text-xs"
              data-ocid="oem.auth.rotate_key_button"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Rotate API Key
            </Button>
          </div>
        </div>

        {/* Test webhook */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
            Test Webhook
          </h3>
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            <p className="text-xs text-muted-foreground">
              Send a test payload to your registered webhook URL to verify
              connectivity.
            </p>
            <div className="rounded-lg bg-[#0A0F1E] border border-border p-3 overflow-x-auto">
              <pre className="text-[11px] text-sky-300 font-mono leading-5">{`POST ${profile.webhookUrl}
Content-Type: application/json
X-AIEC-Signature: sha256=...

{
  "event": "warranty.job.created",
  "jobId": "WJ-TEST-0001",
  "timestamp": "2026-04-15T14:32:00Z"
}`}</pre>
            </div>
            {testSent ? (
              <div
                className="flex items-start gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25"
                data-ocid="oem.test_webhook.success_state"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-emerald-400 font-mono font-semibold">
                    201 CREATED — Webhook delivered
                  </p>
                  <p className="text-[11px] text-muted-foreground font-mono mt-0.5">
                    Response time: 231ms · Endpoint: {profile.webhookUrl}
                  </p>
                </div>
              </div>
            ) : (
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs"
                onClick={handleTestWebhook}
                disabled={testLoading}
                data-ocid="oem.test_webhook.send_button"
              >
                <Send className="h-3.5 w-3.5 mr-2" />
                {testLoading ? "Sending test payload…" : "Send Test Webhook"}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* API Usage Stats */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          API Usage Statistics
        </h3>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            {[
              { label: "Calls Today", value: "4,247" },
              { label: "This Month", value: "98,421" },
              { label: "Rate Limit", value: "10,000/day" },
              { label: "Success Rate", value: "99.8%" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                  {stat.label}
                </p>
                <p className="font-display text-xl font-bold text-primary mt-0.5">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-muted-foreground font-mono">
                Daily usage: 4,247 / 10,000 calls
              </span>
              <span className="text-[11px] text-primary font-mono font-semibold">
                42%
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted/50 border border-border overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: "42%" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Webhook Events */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Recent Webhook Events
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="divide-y divide-border">
            {WEBHOOK_EVENTS.map((evt, i) => (
              <div
                key={evt.time}
                className="flex items-center gap-4 px-4 py-3 hover:bg-muted/20 transition-colors"
                data-ocid={`oem.webhook_event.${i + 1}`}
              >
                <span className="font-mono text-[11px] text-muted-foreground whitespace-nowrap w-16 shrink-0">
                  {evt.time}
                </span>
                <MethodBadge method={evt.method} />
                <span className="font-mono text-[11px] text-foreground shrink-0">
                  {evt.endpoint}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-bold font-mono border rounded px-2 py-0.5 shrink-0",
                    evt.code === 201
                      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                      : "bg-sky-500/15 text-sky-400 border-sky-500/30",
                  )}
                >
                  {evt.label}
                </span>
                <span className="text-[11px] text-muted-foreground font-mono flex-1 truncate min-w-0">
                  {evt.detail}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                  {evt.latency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 2: Warranty Jobs ─────────────────────────────────────────────────────

function WarrantyTab() {
  const [issuetype, setIssuetype] = useState("Motor Failure");
  const [pushed, setPushed] = useState(false);
  const [matching, setMatching] = useState(false);
  const [matched, setMatched] = useState(false);

  function handlePush() {
    setPushed(true);
    setMatching(true);
    setTimeout(() => {
      setMatching(false);
      setMatched(true);
    }, 2000);
  }

  const issueTypes = [
    "Motor Failure",
    "Brake Issue",
    "Door Malfunction",
    "Control System",
    "Other",
  ];

  return (
    <div className="space-y-6">
      {/* Info badges */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/25">
          <Zap className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="text-xs text-primary font-mono font-semibold">
            Flat routing fee per job: Standard ₹250 · Emergency ₹450 · AMC ₹180
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
          <span className="text-xs text-emerald-300 font-mono font-semibold">
            Auto-match IS 17900 L2/L3 certified + OEM-certified technician
          </span>
        </div>
      </div>

      {/* Push form + auto-match */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
            Push New Warranty Job
          </h3>
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            {/* Elevator */}
            <div>
              <label
                htmlFor="wf-elevator"
                className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider block mb-1"
              >
                Elevator (KONE Assets)
              </label>
              <select
                id="wf-elevator"
                className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                data-ocid="oem.warranty_form.elevator_select"
              >
                <option>KONE-B12-E3 — DLF Cyber City Tower A</option>
                <option>KONE-K-E1 — Prestige Meridian Park West</option>
                <option>KONE-N-E2 — Oberoi International Centre</option>
                <option>KONE-MH-E4 — Embassy TechVillage</option>
              </select>
            </div>
            {/* Issue type */}
            <div>
              <label
                htmlFor="wf-issue-type"
                className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider block mb-1"
              >
                Issue Type
              </label>
              <select
                id="wf-issue-type"
                value={issuetype}
                onChange={(e) => setIssuetype(e.target.value)}
                className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                data-ocid="oem.warranty_form.issue_type_select"
              >
                {issueTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            {/* Issue description */}
            <div>
              <label
                htmlFor="wf-description"
                className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider block mb-1"
              >
                Issue Description
              </label>
              <textarea
                id="wf-description"
                rows={2}
                placeholder="Describe the issue in detail…"
                defaultValue={`${issuetype} — KONE warranty claim`}
                className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                data-ocid="oem.warranty_form.description_input"
              />
            </div>
            {/* Priority + coverage */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="wf-priority"
                  className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider block mb-1"
                >
                  Priority
                </label>
                <select
                  id="wf-priority"
                  className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="oem.warranty_form.priority_select"
                >
                  <option>CRITICAL</option>
                  <option>HIGH</option>
                  <option>MEDIUM</option>
                  <option>LOW</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="wf-coverage"
                  className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider block mb-1"
                >
                  Warranty Coverage
                </label>
                <select
                  id="wf-coverage"
                  className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="oem.warranty_form.coverage_select"
                >
                  <option>Full Warranty</option>
                  <option>Parts Only</option>
                  <option>Labour Only</option>
                </select>
              </div>
            </div>
            {/* Expected parts (auto-populated) */}
            <div>
              <p className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider mb-1">
                Expected Parts (auto-populated)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {issuetype === "Motor Failure" &&
                  ["KONE-MTR-V5", "KONE-OIL-32"].map((p) => (
                    <span
                      key={p}
                      className="text-[11px] font-mono border rounded px-2 py-0.5 bg-primary/10 border-primary/25 text-primary"
                    >
                      {p}
                    </span>
                  ))}
                {issuetype === "Brake Issue" &&
                  ["KONE-BRAKE-001"].map((p) => (
                    <span
                      key={p}
                      className="text-[11px] font-mono border rounded px-2 py-0.5 bg-primary/10 border-primary/25 text-primary"
                    >
                      {p}
                    </span>
                  ))}
                {issuetype === "Door Malfunction" &&
                  ["KONE-DSS-001", "KONE-DCM-001"].map((p) => (
                    <span
                      key={p}
                      className="text-[11px] font-mono border rounded px-2 py-0.5 bg-primary/10 border-primary/25 text-primary"
                    >
                      {p}
                    </span>
                  ))}
                {(issuetype === "Control System" || issuetype === "Other") && (
                  <span className="text-[11px] text-muted-foreground font-mono">
                    — Will be determined on-site —
                  </span>
                )}
              </div>
            </div>

            {pushed ? (
              <div
                className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25"
                data-ocid="oem.warranty_push.success_state"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span className="text-xs text-emerald-300 font-mono">
                  Job pushed: WJ-2025-0234 · Routing fee ₹250 queued · Matching
                  technicians…
                </span>
              </div>
            ) : (
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
                onClick={handlePush}
                data-ocid="oem.warranty_form.push_button"
              >
                <ArrowUpRight className="h-3.5 w-3.5 mr-2" /> Push Warranty Job
              </Button>
            )}
          </div>
        </div>

        {/* Auto-match technician */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
            {matched ? "Matched Technicians" : "Auto-Match Technician"}
          </h3>
          {!pushed && (
            <div
              className="rounded-xl border border-border bg-card p-6 flex flex-col items-center justify-center text-center min-h-[200px]"
              data-ocid="oem.tech_match.empty_state"
            >
              <UserCheck className="h-8 w-8 text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                Push a warranty job to trigger auto-matching
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1 font-mono">
                IS 17900 L2/L3 + OEM-certified · 10km radius
              </p>
            </div>
          )}
          {matching && (
            <div
              className="rounded-xl border border-primary/20 bg-primary/5 p-6 flex flex-col items-center justify-center text-center min-h-[200px]"
              data-ocid="oem.tech_match.loading_state"
            >
              <RefreshCw className="h-6 w-6 text-primary animate-spin mb-2" />
              <p className="text-sm text-primary font-mono">
                Matching certified technicians within 10km…
              </p>
              <p className="text-[11px] text-muted-foreground mt-1.5 font-mono">
                Checking IS 17900 L3 cert · KONE OEM cert · Rating ≥ 4.5
              </p>
            </div>
          )}
          {matched && (
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="px-4 py-2.5 border-b border-border bg-emerald-500/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-xs text-emerald-400 font-mono font-semibold">
                    3 technicians matched within 10km
                  </span>
                </div>
                <Button
                  size="sm"
                  className="h-7 px-3 text-[11px] bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
                  data-ocid="oem.tech_match.auto_select_button"
                >
                  Auto-select Highest Ranked
                </Button>
              </div>
              <div className="divide-y divide-border">
                {MATCHED_TECHNICIANS.map((tech, i) => (
                  <div
                    key={tech.name}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3",
                      tech.top && "bg-primary/5",
                    )}
                    data-ocid={`oem.matched_tech.${i + 1}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-semibold text-foreground">
                          {tech.name}
                        </span>
                        {tech.top && (
                          <span className="text-[10px] font-mono border rounded px-1.5 py-0.5 bg-primary/15 border-primary/30 text-primary">
                            TOP MATCH
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground font-mono mt-0.5">
                        {tech.cert}
                      </p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="text-[11px] text-muted-foreground font-mono">
                          {tech.distance}
                        </span>
                        <span className="text-[11px] text-amber-400 font-mono">
                          ⭐ {tech.rating}
                        </span>
                        <span className="text-[11px] text-emerald-400 font-mono">
                          {tech.avail}
                        </span>
                        <span className="text-[11px] text-muted-foreground font-mono">
                          ETA: {tech.eta}
                        </span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 px-3 text-[11px] border-border hover:bg-muted/50 shrink-0 font-mono"
                      data-ocid={`oem.select_tech.${i + 1}`}
                    >
                      Select
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active warranty jobs table */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Active Warranty Jobs
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Job ID",
                    "Elevator",
                    "Issue",
                    "Priority",
                    "Technician",
                    "Status",
                    "Date",
                    "Coverage",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ACTIVE_WARRANTY_JOBS.map((job, i) => (
                  <tr
                    key={job.id}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`oem.warranty_job.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold whitespace-nowrap">
                      {job.id}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground whitespace-nowrap">
                      {job.elevator}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground">
                      {job.issue}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <PriorityBadge priority={job.priority} />
                    </td>
                    <td className="px-4 py-3 text-[11px] text-foreground font-medium whitespace-nowrap">
                      {job.technician}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <JobStatusBadge status={job.status} />
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {job.date}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-mono border rounded px-1.5 py-0.5 bg-muted/40 border-border text-foreground whitespace-nowrap">
                        {job.coverage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 3: Parts Sync ────────────────────────────────────────────────────────

function PartsTab() {
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState("15 min ago");

  function handleSync() {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSync("just now");
    }, 1800);
  }

  const lowStockCount = PARTS_CATALOG.filter((p) => p.lowStock).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/25">
            <TrendingUp className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-xs text-primary font-mono font-semibold">
              AIEC earns 8% margin on all OEM parts sold through the platform
            </span>
          </div>
          {lowStockCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/25">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="text-xs text-amber-300 font-mono font-semibold">
                {lowStockCount} items below minimum threshold
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-muted/30">
            <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="text-[11px] text-muted-foreground font-mono">
              Last sync: {lastSync}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-primary/30 text-primary hover:bg-primary/10"
            onClick={handleSync}
            disabled={syncing}
            data-ocid="oem.parts_sync.sync_button"
          >
            <RefreshCw
              className={cn("h-3.5 w-3.5 mr-1.5", syncing && "animate-spin")}
            />
            {syncing ? "Syncing…" : "Sync Now"}
          </Button>
        </div>
      </div>

      {/* Parts catalog table */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Parts Catalog — KONE India
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "SKU",
                    "Part Name",
                    "Brand",
                    "Category",
                    "Stock",
                    "OEM Price",
                    "Platform Price (+8%)",
                    "Last Sync",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PARTS_CATALOG.map((part, i) => (
                  <tr
                    key={part.sku}
                    className={cn(
                      "hover:bg-muted/20 transition-colors",
                      part.lowStock && "bg-amber-500/5",
                    )}
                    data-ocid={`oem.parts_catalog.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold whitespace-nowrap">
                      {part.sku}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-foreground font-medium max-w-[160px] truncate">
                      {part.name}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted-foreground whitespace-nowrap">
                      {part.brand}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-mono border rounded px-1.5 py-0.5 bg-muted/40 border-border text-foreground">
                        {part.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[11px]">
                      <span
                        className={cn(
                          "font-semibold",
                          part.lowStock ? "text-amber-400" : "text-foreground",
                        )}
                      >
                        {part.stock} units
                      </span>
                      {part.lowStock && (
                        <AlertTriangle className="h-3 w-3 text-amber-400 inline ml-1" />
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground text-right whitespace-nowrap">
                      {formatINR(part.oemPrice)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-emerald-400 font-semibold text-right whitespace-nowrap">
                      {formatINR(part.platformPrice)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {part.lastSync}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-6 px-2 text-[10px] font-mono",
                          part.lowStock
                            ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
                            : "border-border text-foreground hover:bg-muted/50",
                        )}
                        data-ocid={`oem.parts_action.${i + 1}`}
                      >
                        {part.lowStock ? "Reorder" : "Update Stock"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Auto-purchase orders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground font-mono">
            Auto-Purchase Orders
          </h3>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-7 px-3 text-[11px] font-mono"
            data-ocid="oem.parts.generate_po_button"
          >
            <Plus className="h-3 w-3 mr-1.5" /> Generate PO
          </Button>
        </div>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "PO ID",
                    "SKU",
                    "Qty",
                    "Supplier",
                    "Total",
                    "ETA",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PURCHASE_ORDERS.map((po, i) => (
                  <tr
                    key={po.id}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`oem.purchase_order.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold">
                      {po.id}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                      {po.sku}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground text-right">
                      Qty: {po.qty}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-foreground">
                      {po.supplier}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground font-semibold text-right whitespace-nowrap">
                      {formatINR(po.total)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {po.eta}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "text-[10px] font-mono border rounded px-1.5 py-0.5",
                          po.status === "Approved"
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
                            : "bg-amber-500/10 border-amber-500/25 text-amber-400",
                        )}
                      >
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 4: Completion Reports ─────────────────────────────────────────────────

function ReportsTab() {
  const [expandedReport, setExpandedReport] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs text-muted-foreground font-mono">
            API:{" "}
            <span className="text-sky-400 ml-1">
              GET /api/v1/completion-reports/{"{jobId}"}
            </span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            DocuSign signed · Puppeteer PDF · IS 17900:2025 checklist included
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-muted/50"
            data-ocid="oem.reports.export_csv_button"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" /> Export CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-muted/50"
            data-ocid="oem.reports.export_zip_button"
          >
            <Package className="h-3.5 w-3.5 mr-1.5" /> Export ZIP
          </Button>
        </div>
      </div>

      {/* Reports table */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Completion Reports
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Job ID",
                    "Elevator",
                    "Technician",
                    "Date",
                    "Labor Hours",
                    "Parts Used",
                    "Signature",
                    "Report",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPLETION_REPORTS.map((report, i) => (
                  <>
                    <tr
                      key={report.jobId}
                      className="hover:bg-muted/20 transition-colors"
                      data-ocid={`oem.completion_report.${i + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold whitespace-nowrap">
                        {report.jobId}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-foreground whitespace-nowrap">
                        {report.elevator}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-foreground font-medium whitespace-nowrap">
                        {report.technician}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                        {report.date}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-foreground whitespace-nowrap">
                        {report.laborHours}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted-foreground whitespace-nowrap">
                        {report.partsCount} items (
                        {formatINR(report.partsValue)})
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span className="text-[10px] font-mono text-emerald-400">
                            {report.docusignId}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 px-2 text-[10px] border-border"
                          data-ocid={`oem.report_download.${i + 1}`}
                        >
                          <Download className="h-3 w-3 mr-1" /> PDF
                        </Button>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedReport(
                              expandedReport === report.jobId
                                ? null
                                : report.jobId,
                            )
                          }
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          data-ocid={`oem.report_expand.${i + 1}`}
                          aria-label="Expand report"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              expandedReport === report.jobId && "rotate-180",
                            )}
                          />
                        </button>
                      </td>
                    </tr>
                    {expandedReport === report.jobId && (
                      <tr key={`${report.jobId}-detail`}>
                        <td colSpan={9} className="p-0">
                          <div className="border-t border-border bg-muted/20 p-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                              {/* Job header */}
                              <div className="space-y-2">
                                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest font-semibold">
                                  Job Details
                                </p>
                                {[
                                  ["Job ID", report.jobId],
                                  ["Date", report.date],
                                  ["Elevator", report.elevator],
                                  ["Building", report.building],
                                  ["Client", report.client],
                                  ["Tech Cert", report.techCert],
                                ].map(([label, val]) => (
                                  <div
                                    key={label}
                                    className="flex items-start justify-between gap-3"
                                  >
                                    <span className="text-[11px] text-muted-foreground font-mono shrink-0">
                                      {label}
                                    </span>
                                    <span className="text-[11px] text-foreground font-mono text-right">
                                      {val}
                                    </span>
                                  </div>
                                ))}
                              </div>
                              {/* Labor + Parts */}
                              <div className="space-y-3">
                                <div>
                                  <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1.5">
                                    Labor Section
                                  </p>
                                  <div className="space-y-1">
                                    {[
                                      ["Start Time", report.startTime],
                                      ["End Time", report.endTime],
                                      ["Elapsed", report.laborHours],
                                      ["Rate", report.rate],
                                      [
                                        "Labor Cost",
                                        formatINR(report.laborCost),
                                      ],
                                    ].map(([label, val]) => (
                                      <div
                                        key={label}
                                        className="flex items-center justify-between"
                                      >
                                        <span className="text-[11px] text-muted-foreground font-mono">
                                          {label}
                                        </span>
                                        <span className="text-[11px] text-foreground font-mono">
                                          {val}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1.5">
                                    Parts Used
                                  </p>
                                  <div className="space-y-1">
                                    {report.parts.map((p) => (
                                      <div
                                        key={p.sku}
                                        className="flex items-center justify-between text-[11px]"
                                      >
                                        <span className="text-muted-foreground font-mono">
                                          {p.sku} × {p.qty}
                                        </span>
                                        <span className="text-foreground font-mono">
                                          {formatINR(p.cost)}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              {/* Checklist + Signature */}
                              <div className="space-y-3">
                                <div>
                                  <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1.5">
                                    IS 17900 Checklist
                                  </p>
                                  <p className="text-sm font-bold text-emerald-400 font-mono">
                                    {report.checklistScore}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 mt-2">
                                    {report.checklistSections.map((s) => (
                                      <span
                                        key={s}
                                        className="flex items-center gap-1 text-[10px] font-mono border rounded px-1.5 py-0.5 bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
                                      >
                                        <CheckCircle2 className="h-2.5 w-2.5" />{" "}
                                        {s}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1.5">
                                    Digital Signature
                                  </p>
                                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3 space-y-1.5">
                                    <div className="flex items-center gap-1.5">
                                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                                      <span className="text-[11px] text-emerald-400 font-mono font-semibold">
                                        DocuSign Certified
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-muted-foreground font-mono">
                                      ID: {report.docusignId}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground font-mono">
                                      Signed: {report.docusignTime}
                                    </p>
                                    <div className="border-t border-border pt-1.5 space-y-0.5">
                                      <p className="text-[11px] text-foreground font-mono">
                                        Client: {report.client}
                                      </p>
                                      <p className="text-[11px] text-foreground font-mono">
                                        Technician: {report.technician}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 5: Financials ────────────────────────────────────────────────────────

function FinancialsTab() {
  const totalRoutingFees = 8500 + 4050 + 720;

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          {
            label: "Total Jobs This Month",
            value: "47",
            color: "text-foreground",
          },
          {
            label: "Gross OEM Value",
            value: "₹4,23,500",
            color: "text-primary",
          },
          {
            label: "Platform Routing Fees",
            value: "₹12,100",
            color: "text-amber-400",
          },
          {
            label: "Net OEM Payout",
            value: "₹4,11,400",
            color: "text-emerald-400",
          },
          { label: "Pending", value: "₹65,000", color: "text-amber-400" },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">
              {c.label}
            </p>
            <p className={cn("font-display text-xl font-bold", c.color)}>
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Routing fee structure */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Routing Fee Structure
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Job Type",
                    "Base Fee",
                    "CGST (9%)",
                    "SGST (9%)",
                    "Total GST",
                    "Total/Job",
                    "This Month",
                    "Amount",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ROUTING_FEE_STRUCTURE.map((row, i) => (
                  <tr
                    key={row.type}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`oem.fee_structure.${i + 1}`}
                  >
                    <td className="px-4 py-3 text-[11px] text-foreground font-medium">
                      {row.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground text-right">
                      ₹{row.fee}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground text-right">
                      ₹{row.cgst}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground text-right">
                      ₹{row.sgst}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground text-right">
                      ₹{row.gst}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-primary font-semibold text-right">
                      ₹{row.total}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground text-right">
                      {row.thisMonth.count} jobs
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-emerald-400 font-semibold text-right whitespace-nowrap">
                      {formatINR(row.thisMonth.amount)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-primary/5 font-semibold border-t border-primary/20">
                  <td
                    className="px-4 py-3 text-[11px] text-foreground font-bold font-mono"
                    colSpan={6}
                  >
                    TOTAL THIS MONTH (34 Std + 9 Emergency + 4 AMC)
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-foreground font-bold text-right">
                    47 jobs
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-primary font-bold text-right whitespace-nowrap">
                    {formatINR(totalRoutingFees)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground font-mono mt-2">
          GST: CGST + SGST (intra-state Maharashtra) · All invoices via Razorpay
          + Puppeteer PDF
        </p>
      </div>

      {/* Payout history */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          Payout History — KONE India · GSTIN: 27AABCK1234F1ZX
        </h3>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Period",
                    "Jobs Count",
                    "Gross Amount",
                    "Routing Fees",
                    "Net Payout",
                    "Razorpay ID",
                    "Status",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-2.5 font-mono text-muted-foreground font-semibold uppercase tracking-wider text-[10px] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PAYOUT_HISTORY.map((p, i) => (
                  <tr
                    key={p.period}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`oem.payout.${i + 1}`}
                  >
                    <td className="px-4 py-3 text-[11px] text-foreground font-medium whitespace-nowrap">
                      {p.period}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground text-right">
                      {p.jobs} jobs
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-foreground font-semibold text-right whitespace-nowrap">
                      {formatINR(p.gross)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-amber-400 text-right whitespace-nowrap">
                      −{formatINR(p.fees)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-emerald-400 font-bold text-right whitespace-nowrap">
                      {formatINR(p.net)}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {p.razorpayId}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-[10px] font-semibold font-mono border rounded px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                        PAID ✓
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-6 px-2 text-[10px] border-border"
                        data-ocid={`oem.payout_invoice.${i + 1}`}
                      >
                        <Download className="h-3 w-3 mr-1" /> Invoice
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* GST Summary */}
      <div className="rounded-xl border border-border bg-muted/20 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 font-mono">
          GST Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-2">
            <IndianRupee className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] text-muted-foreground font-mono">
                Routing fees taxed at 18%
              </p>
              <p className="text-[11px] text-foreground font-mono">
                CGST 9% + SGST 9% (intra-state)
              </p>
              <p className="text-[10px] text-muted-foreground font-mono">
                IGST 18% for inter-state
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <FileCheck className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] text-muted-foreground font-mono">
                Razorpay split payouts
              </p>
              <p className="text-[11px] text-foreground font-mono">
                Automated 10-day settlement cycle
              </p>
              <p className="text-[10px] text-muted-foreground font-mono">
                PDF invoices via Puppeteer
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] text-muted-foreground font-mono">
                DPDPA 2023 compliant
              </p>
              <p className="text-[11px] text-foreground font-mono">
                All financial data encrypted
              </p>
              <p className="text-[10px] text-muted-foreground font-mono">
                Immutable audit trail
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tab Definitions ──────────────────────────────────────────────────────────

const TABS: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
  { id: "api", label: "API Integration", icon: Code2 },
  { id: "warranty", label: "Warranty Jobs", icon: ShieldCheck },
  { id: "parts", label: "Parts Sync", icon: Package },
  { id: "reports", label: "Completion Reports", icon: FileText },
  { id: "financials", label: "Routing Fees & Financials", icon: TrendingUp },
];

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function OEMPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("api");
  const [selectedOEM, setSelectedOEM] = useState<OEMKey>("kone");

  return (
    <div
      className="flex flex-col min-h-full bg-background"
      data-ocid="oem.page"
    >
      {/* OEM Selector + Profile Header */}
      <OEMSelectorHeader selected={selectedOEM} onSelect={setSelectedOEM} />

      {/* Tabs */}
      <div className="border-b border-border bg-card px-6 shrink-0">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-ocid={`oem.tab.${tab.id}`}
                className={cn(
                  "flex items-center gap-2 px-3 py-3 text-xs font-medium font-mono border-b-2 transition-colors whitespace-nowrap",
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          {activeTab === "api" && <ApiIntegrationTab oemKey={selectedOEM} />}
          {activeTab === "warranty" && <WarrantyTab />}
          {activeTab === "parts" && <PartsTab />}
          {activeTab === "reports" && <ReportsTab />}
          {activeTab === "financials" && <FinancialsTab />}
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-card/60 px-6 py-4 mt-auto">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://docs.aiec.in/oem/api/v2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-mono transition-colors"
                data-ocid="oem.footer.api_docs_link"
              >
                <Book className="h-3.5 w-3.5" /> API Documentation
              </a>
              <Separator orientation="vertical" className="h-4" />
              <a
                href="https://docs.aiec.in/oem/webhooks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-mono transition-colors"
                data-ocid="oem.footer.webhook_guide_link"
              >
                <Webhook className="h-3.5 w-3.5" /> Webhook Setup Guide
              </a>
              <Separator orientation="vertical" className="h-4" />
              <a
                href="mailto:oem-integration@aiec.in"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-mono transition-colors"
                data-ocid="oem.footer.contact_link"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Contact Integration
                Team
              </a>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
              <Activity className="h-3 w-3 text-emerald-400" />
              <span>
                All systems operational · API v2.0 · DPDPA 2023 · IS 17900:2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
