import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Brain,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  CloudLightning,
  Code2,
  Database,
  Download,
  Eye,
  Factory,
  FileCheck,
  FileText,
  HardHat,
  IndianRupee,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Star,
  TrendingUp,
  Users,
  Wifi,
  WifiOff,
  Wrench,
  X,
  Zap,
} from "lucide-react";

// ─── Platform Stats ───────────────────────────────────────────────────────────

const PLATFORM_STATS = [
  {
    label: "Global Market",
    value: "USD 33.45B",
    sub: "Elevator maintenance TAM",
    color: "text-amber-400",
    border: "border-amber-500/20",
  },
  {
    label: "Active Jobs",
    value: "1,247",
    sub: "Jobs in progress right now",
    color: "text-emerald-400",
    border: "border-emerald-500/20",
    live: true,
  },
  {
    label: "Technicians Online",
    value: "342",
    sub: "Certified field engineers",
    color: "text-blue-400",
    border: "border-blue-500/20",
    live: true,
  },
  {
    label: "Buildings Connected",
    value: "2,891",
    sub: "Across Mumbai, Pune, Delhi",
    color: "text-purple-400",
    border: "border-purple-500/20",
  },
  {
    label: "Standard Commission",
    value: "15%",
    sub: "Per standard job",
    color: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  {
    label: "Emergency Commission",
    value: "18%",
    sub: "< 15 min SLA jobs",
    color: "text-red-400",
    border: "border-red-500/20",
  },
  {
    label: "AMC Commission",
    value: "12%",
    sub: "Annual maintenance contracts",
    color: "text-teal-400",
    border: "border-teal-500/20",
  },
  {
    label: "BIS Deadline",
    value: "Dec 2025",
    sub: "IS 17900:2025 mandatory",
    color: "text-orange-400",
    border: "border-orange-500/20",
  },
];

// ─── 11-State Job Lifecycle (exact spec order) ────────────────────────────────

const JOB_STATES = [
  {
    key: "REQUESTED",
    label: "Requested",
    icon: FileText,
    desc: "Client raises job via 5-step wizard or QR code",
    actor: "Client",
    actorColor: "text-amber-400",
    color: "text-slate-300",
    bg: "bg-slate-500/15 border-slate-500/30",
    pulse: false,
    ml: false,
  },
  {
    key: "ASSIGNED",
    label: "Assigned",
    icon: Users,
    desc: "Platform auto-matches nearest certified technician",
    actor: "System",
    actorColor: "text-blue-400",
    color: "text-blue-400",
    bg: "bg-blue-500/15 border-blue-500/30",
    pulse: false,
    ml: false,
  },
  {
    key: "EN_ROUTE",
    label: "En Route",
    icon: MapPin,
    desc: "Technician accepted, GPS tracking live",
    actor: "Technician",
    actorColor: "text-blue-300",
    color: "text-amber-400",
    bg: "bg-amber-500/15 border-amber-500/30",
    pulse: true,
    ml: false,
  },
  {
    key: "ON_SITE",
    label: "On Site",
    icon: Building2,
    desc: "QR code site check-in confirmed",
    actor: "Technician",
    actorColor: "text-blue-300",
    color: "text-orange-400",
    bg: "bg-orange-500/15 border-orange-500/30",
    pulse: true,
    ml: false,
  },
  {
    key: "PPE_CHECK",
    label: "PPE Check",
    icon: HardHat,
    desc: "YOLOv8 helmet + harness verification",
    actor: "ML System",
    actorColor: "text-red-400",
    color: "text-teal-400",
    bg: "bg-teal-500/15 border-teal-500/30",
    pulse: false,
    ml: true,
  },
  {
    key: "IS17900_CHECK",
    label: "IS17900 Check",
    icon: ShieldCheck,
    desc: "BIS IS 17900:2025 checklist completion",
    actor: "Technician",
    actorColor: "text-blue-300",
    color: "text-cyan-400",
    bg: "bg-cyan-500/15 border-cyan-500/30",
    pulse: false,
    ml: false,
    compliance: true,
  },
  {
    key: "WORK_IN_PROGRESS",
    label: "Work In Progress",
    icon: Wrench,
    desc: "Active repair/maintenance execution",
    actor: "Technician",
    actorColor: "text-blue-300",
    color: "text-indigo-400",
    bg: "bg-indigo-500/15 border-indigo-500/30",
    pulse: true,
    ml: false,
  },
  {
    key: "WORK_COMPLETE",
    label: "Work Complete",
    icon: FileCheck,
    desc: "Tech logs work; client digital signature",
    actor: "Client + Tech",
    actorColor: "text-lime-400",
    color: "text-lime-400",
    bg: "bg-lime-500/15 border-lime-500/30",
    pulse: false,
    ml: false,
  },
  {
    key: "PAYMENT_PENDING",
    label: "Payment Pending",
    icon: IndianRupee,
    desc: "GST invoice generated; Razorpay pre-auth",
    actor: "System",
    actorColor: "text-blue-400",
    color: "text-yellow-400",
    bg: "bg-yellow-500/15 border-yellow-500/30",
    pulse: false,
    ml: false,
  },
  {
    key: "PAYMENT_RELEASED",
    label: "Payment Released",
    icon: BadgeCheck,
    desc: "Razorpay split payout; commission deducted",
    actor: "System",
    actorColor: "text-blue-400",
    color: "text-green-400",
    bg: "bg-green-500/15 border-green-500/30",
    pulse: false,
    ml: false,
  },
  {
    key: "CLOSED",
    label: "Closed",
    icon: Lock,
    desc: "Audit trail sealed; immutable record",
    actor: "System",
    actorColor: "text-blue-400",
    color: "text-zinc-400",
    bg: "bg-zinc-500/15 border-zinc-500/30",
    pulse: false,
    ml: false,
  },
];

// ─── Competitor Benchmarking (exact spec columns) ─────────────────────────────

type CompetitorRow = {
  company: string;
  is17900: boolean | "partial";
  digitalFirst: boolean | "partial";
  multiOEM: boolean | "partial";
  assetLite: boolean | "partial";
  aiSafety: boolean | "partial";
  realtimeTracking: boolean | "partial";
  gstBilling: boolean | "partial";
  commissionBased: boolean | "partial";
  isLiftOS?: boolean;
};

const COMPETITOR_DATA: CompetitorRow[] = [
  {
    company: "ALL INDIA ELEVATORS CO.",
    is17900: true,
    digitalFirst: true,
    multiOEM: true,
    assetLite: true,
    aiSafety: true,
    realtimeTracking: true,
    gstBilling: true,
    commissionBased: true,
    isLiftOS: true,
  },
  {
    company: "KONE",
    is17900: false,
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: "partial",
    realtimeTracking: "partial",
    gstBilling: false,
    commissionBased: false,
  },
  {
    company: "Otis",
    is17900: false,
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: "partial",
    realtimeTracking: "partial",
    gstBilling: false,
    commissionBased: false,
  },
  {
    company: "BuildOps",
    is17900: false,
    digitalFirst: true,
    multiOEM: false,
    assetLite: false,
    aiSafety: false,
    realtimeTracking: "partial",
    gstBilling: false,
    commissionBased: false,
  },
  {
    company: "FieldBoss",
    is17900: false,
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: false,
    realtimeTracking: false,
    gstBilling: false,
    commissionBased: false,
  },
  {
    company: "LiftKeeper",
    is17900: "partial",
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: false,
    realtimeTracking: false,
    gstBilling: false,
    commissionBased: false,
  },
  {
    company: "ElevatorPlus",
    is17900: "partial",
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: false,
    realtimeTracking: "partial",
    gstBilling: "partial",
    commissionBased: false,
  },
  {
    company: "QuikAllot",
    is17900: false,
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: "partial",
    aiSafety: false,
    realtimeTracking: "partial",
    gstBilling: "partial",
    commissionBased: "partial",
  },
  {
    company: "FieldForceTracker",
    is17900: false,
    digitalFirst: "partial",
    multiOEM: false,
    assetLite: false,
    aiSafety: false,
    realtimeTracking: "partial",
    gstBilling: false,
    commissionBased: false,
  },
];

// ─── Compliance Standards ─────────────────────────────────────────────────────

const COMPLIANCE_STANDARDS = [
  {
    id: "IS17900",
    label: "IS 17900:2025",
    sub: "BIS — Mandatory from December 2025",
    detail:
      "Bureau of Indian Standards elevator safety standard. Full checklist enforcement built into every job workflow — gates cannot be bypassed.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    urgent: true,
    icon: ShieldCheck,
  },
  {
    id: "DPDPA",
    label: "DPDPA 2023",
    sub: "Digital Personal Data Protection Act",
    detail:
      "Data stored in Firebase asia-south1, encrypted at rest, immutable audit trail, explicit consent flows per DPDPA requirements.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    urgent: false,
    icon: Lock,
  },
  {
    id: "GST",
    label: "GST Act",
    sub: "CGST + SGST / IGST calculations",
    detail:
      "Intra-state: CGST 9% + SGST 9%. Inter-state: IGST 18%. Auto-generated GST invoices via Razorpay + Puppeteer PDF.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    urgent: false,
    icon: IndianRupee,
  },
  {
    id: "MahaLiftAct",
    label: "Maharashtra Lift Act",
    sub: "State lift laws compliance",
    detail:
      "Maharashtra Lifts (Installation, Use, Operation, Maintenance) Rules — periodic inspection tracking and certificate management.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/30",
    urgent: false,
    icon: FileCheck,
  },
  {
    id: "NBC",
    label: "National Building Code 2016",
    sub: "NBC India — structural compliance",
    detail:
      "Bureau of Indian Standards NBC 2016 Part 8 Section 5 — elevator specifications, safety requirements, and installation standards.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/30",
    urgent: false,
    icon: Building2,
  },
];

// ─── Tech Stack ───────────────────────────────────────────────────────────────

const TECH_STACK_GROUPS = [
  {
    label: "Technician Mobile",
    icon: Smartphone,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    items: [
      "Flutter 3.x",
      "Riverpod",
      "Hive (offline-first)",
      "Google Maps SDK",
      "FCM",
      "local_auth",
      "camera / image_picker",
    ],
  },
  {
    label: "Admin Dashboard",
    icon: LayoutDashboard,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/30",
    items: [
      "Next.js 14 App Router",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Firestore real-time",
      "Recharts",
    ],
  },
  {
    label: "Client Portal",
    icon: Building2,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    items: [
      "Next.js 14 + PWA",
      "Google Maps JS API",
      "DocuSign API",
      "qrcode.react",
    ],
  },
  {
    label: "Backend",
    icon: Server,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    items: [
      "Firebase Cloud Functions v2 (TypeScript)",
      "Firestore multi-tenant RBAC",
      "Firebase Auth",
      "Firebase Storage",
      "FCM",
      "Twilio",
      "Cloud Scheduler",
    ],
  },
  {
    label: "AI / ML",
    icon: Brain,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/30",
    items: [
      "FastAPI + YOLOv8 (Cloud Run)",
      "BigQuery ML — predictive",
      "Vertex AI Gemini — assistant",
      "Google Cloud Vision OCR",
    ],
  },
  {
    label: "Payments",
    icon: IndianRupee,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/30",
    items: [
      "Razorpay orders",
      "Razorpay payouts",
      "Razorpay escrow",
      "Razorpay invoices",
      "GST CGST+SGST / IGST",
      "Puppeteer PDF generation",
    ],
  },
  {
    label: "Compliance & Observability",
    icon: ShieldCheck,
    color: "text-orange-400",
    bg: "bg-orange-500/10 border-orange-500/30",
    items: [
      "DocuSign",
      "Sentry",
      "Cloud Logging / Monitoring",
      "Mixpanel",
      "BigQuery",
    ],
  },
  {
    label: "Hosting",
    icon: CloudLightning,
    color: "text-teal-400",
    bg: "bg-teal-500/10 border-teal-500/30",
    items: [
      "Vercel — admin",
      "Firebase Hosting — client",
      "Play / App Store — Flutter",
      "Cloud Run — ML services",
    ],
  },
];

// ─── Business Model ───────────────────────────────────────────────────────────

const TRADITIONAL_MODEL = [
  "Owns and manages physical assets",
  "Maintains field technician payroll",
  "Procures and stores spare parts inventory",
  "Carries liability for all elevator failures",
  "Slow regulatory compliance updates",
  "No real-time tracking or ML safety",
];

const LIFTOS_MODEL = [
  "Zero physical asset ownership",
  "Technicians are independent contractors",
  "No inventory — client-owned assets only",
  "Liability gates enforced via IS 17900:2025",
  "Compliance enforced at platform level",
  "YOLOv8 safety + BigQuery ML predictive",
];

// ─── Revenue Streams ──────────────────────────────────────────────────────────

const REVENUE_STREAMS = [
  {
    icon: IndianRupee,
    title: "Job Commission",
    desc: "15% standard · 18% emergency · 12% AMC",
    detail:
      "Primary revenue driver. Commission deducted server-side at Razorpay payout split.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    comingSoon: false,
    badge: "PRIMARY",
    badgeCls: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  },
  {
    icon: LayoutDashboard,
    title: "SaaS Subscription",
    desc: "Admin and client seat licenses",
    detail:
      "Monthly/annual per-seat pricing for enterprise building portfolios and admin users.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/30",
    comingSoon: false,
    badge: "SAAS",
    badgeCls: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  },
  {
    icon: Shield,
    title: "Compliance Vault",
    desc: "Per-elevator compliance monitoring fee",
    detail:
      "IS 17900 certificates, inspection records, insurance docs — stored, versioned, audited.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    comingSoon: false,
    badge: "COMPLIANCE",
    badgeCls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  },
  {
    icon: TrendingUp,
    title: "Lead Generation",
    desc: "Building owner acquisition fees",
    detail:
      "Warm qualified leads for elevator companies — buildings with compliance gaps surfaced proactively.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    comingSoon: false,
    badge: "LEADS",
    badgeCls: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  },
  {
    icon: BadgeCheck,
    title: "Insurance Referral",
    desc: "Elevator insurance partnerships",
    detail:
      "Referral fee for connecting building owners to elevator insurance policies. Zero risk model.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/30",
    comingSoon: false,
    badge: "REFERRAL",
    badgeCls: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
  },
  {
    icon: Factory,
    title: "Spare Parts Marketplace",
    desc: "8% margin — B2B2C order flow",
    detail:
      "Platform does not own inventory. 8% margin on each part order. Auto-purchase order via OEM API.",
    color: "text-zinc-400",
    bg: "bg-zinc-500/15 border-zinc-500/30",
    comingSoon: true,
    badge: "COMING SOON",
    badgeCls: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40",
  },
];

// ─── System Guarantees (9 per spec) ──────────────────────────────────────────

const SYSTEM_GUARANTEES = [
  {
    icon: Eye,
    title: "ML-Enforced Safety",
    desc: "YOLOv8 PPE detection — no human override possible. Job blocked on fail.",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/30",
    tag: "NO OVERRIDE",
    tagCls: "bg-red-500/20 text-red-300",
  },
  {
    icon: IndianRupee,
    title: "Financial Consistency",
    desc: "All payment calculations server-side only. Zero client trust for financial data.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    tag: "SERVER-SIDE",
    tagCls: "bg-emerald-500/20 text-emerald-300",
  },
  {
    icon: WifiOff,
    title: "Offline Resilience",
    desc: "Flutter Hive local storage + delta sync. Full job execution without internet.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
    tag: "HIVE SYNC",
    tagCls: "bg-blue-500/20 text-blue-300",
  },
  {
    icon: FileCheck,
    title: "Immutable Audit Trail",
    desc: "All 11 state transitions logged permanently. Tamper-proof. DPDPA-compliant.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    tag: "IMMUTABLE",
    tagCls: "bg-amber-500/20 text-amber-300",
  },
  {
    icon: Lock,
    title: "RBAC",
    desc: "Role-based access control: Admin / Client / Technician — strict isolation.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/30",
    tag: "3 ROLES",
    tagCls: "bg-purple-500/20 text-purple-300",
  },
  {
    icon: RefreshCw,
    title: "Failure Tolerance",
    desc: "ML service downtime → job paused not bypassed. Payment retry queues. Graceful degradation.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/30",
    tag: "RETRY QUEUE",
    tagCls: "bg-cyan-500/20 text-cyan-300",
  },
  {
    icon: Server,
    title: "Server-Side Validation",
    desc: "All business logic in Firebase Cloud Functions v2. Client input never trusted.",
    color: "text-orange-400",
    bg: "bg-orange-500/10 border-orange-500/30",
    tag: "ZERO CLIENT TRUST",
    tagCls: "bg-orange-500/20 text-orange-300",
  },
  {
    icon: BadgeCheck,
    title: "Compliance Enforcement",
    desc: "IS 17900:2025 checklist gated — job cannot reach WORK_COMPLETE without passing.",
    color: "text-teal-400",
    bg: "bg-teal-500/10 border-teal-500/30",
    tag: "MANDATORY GATE",
    tagCls: "bg-teal-500/20 text-teal-300",
  },
  {
    icon: Database,
    title: "Multi-Tenancy & Data Sovereignty",
    desc: "Per-org Firestore isolation. Firebase asia-south1. DPDPA 2023. Encrypted at rest.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/30",
    tag: "ASIA-SOUTH1",
    tagCls: "bg-indigo-500/20 text-indigo-300",
  },
];

// ─── Four-sided marketplace cards ─────────────────────────────────────────────

const MARKETPLACE_CARDS = [
  {
    icon: Building2,
    title: "Building Owners / Facility Managers",
    tagline: "Full Control Over Your Lifts",
    platform: "Web + Mobile PWA",
    color: "border-amber-500/40 bg-amber-500/5",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    iconColor: "text-amber-400",
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    features: [
      "Book jobs via 5-step booking wizard",
      "Emergency one-tap booking (<15 min SLA)",
      "Live job tracking with 11-state timeline",
      "Manage compliance — IS 17900:2025 vault",
      "Pay invoices via Razorpay integration",
      "QR code job raising from any elevator",
      "AMC contract management and renewal",
    ],
    cta: "Book a Service",
    path: "/client",
    ocid: "landing.marketplace.client_cta",
    comingSoon: false,
  },
  {
    icon: HardHat,
    title: "Field Technicians",
    tagline: "Earn More, Work Smarter",
    platform: "Flutter Mobile (offline-first)",
    color: "border-blue-500/40 bg-blue-500/5",
    iconBg: "bg-blue-500/15 border-blue-500/30",
    iconColor: "text-blue-400",
    badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    features: [
      "Receive and accept jobs via FCM push",
      "YOLOv8 ML-enforced PPE safety check",
      "IS 17900:2025 compliance checklist",
      "Log work with digital signatures",
      "Offline-first — Hive delta sync engine",
      "Manage earnings and Razorpay payouts",
      "Vertex AI Gemini field assistant (Hindi/EN)",
    ],
    cta: "Join as Technician",
    path: "/technician",
    ocid: "landing.marketplace.technician_cta",
    comingSoon: false,
  },
  {
    icon: LayoutDashboard,
    title: "Platform Admins",
    tagline: "Total Operational Control",
    platform: "Next.js 14 Dashboard",
    color: "border-purple-500/40 bg-purple-500/5",
    iconBg: "bg-purple-500/15 border-purple-500/30",
    iconColor: "text-purple-400",
    badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    features: [
      "Orchestrate all platform operations",
      "Monitor 10 live KPI metrics in real-time",
      "Kanban dispatch board with job assignment",
      "View GST financial breakdowns per job",
      "Override job states + immutable audit trail",
      "Predictive ML maintenance alerts",
      "Payout management and OEM integration",
    ],
    cta: "See Admin Demo",
    path: "/admin",
    ocid: "landing.marketplace.admin_cta",
    comingSoon: false,
  },
  {
    icon: Factory,
    title: "Elevator OEMs (API + Portal)",
    tagline: "Expand Your Service Network",
    platform: "REST API + Portal",
    color: "border-emerald-500/40 bg-emerald-500/5",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    iconColor: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    features: [
      "Push warranty jobs via REST API",
      "Sync spare parts catalog to marketplace",
      "Access job completion reports + photos",
      "Flat routing fee: ₹500/warranty job",
      "Auto-match to OEM-certified technicians",
      "8% margin on spare parts marketplace",
    ],
    extra: "KONE · Otis · Schindler · ThyssenKrupp · Johnson",
    cta: "API Access",
    path: "/",
    ocid: "landing.marketplace.oem_cta",
    comingSoon: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function CompCell({ val }: { val: boolean | "partial" }) {
  if (val === true)
    return <CheckCircle2 className="mx-auto h-5 w-5 text-emerald-400" />;
  if (val === "partial")
    return (
      <span className="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-[10px] font-bold text-amber-400">
        ~
      </span>
    );
  return <X className="mx-auto h-5 w-5 text-red-500/60" />;
}

// ─── LandingPage ──────────────────────────────────────────────────────────────

function navigateTo(path: string) {
  const pathToTab: Record<string, string> = {
    "/": "landing",
    "/admin": "admin",
    "/client": "client",
    "/technician": "technician",
    "/compliance": "compliance",
    "/oem": "oem",
    "/technicians": "directory",
  };
  const tab = pathToTab[path] ?? "landing";
  const url = new URL(window.location.href);
  if (tab === "landing") url.searchParams.delete("tab");
  else url.searchParams.set("tab", tab);
  window.history.pushState({}, "", url.toString());
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      data-ocid="landing.page"
    >
      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 1 — HERO                                                    */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
        data-ocid="landing.hero.section"
      >
        {/* Subtle grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.28 0.018 260 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(0.28 0.018 260 / 0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-liftos.dim_1600x900.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[700px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.72 0.16 55 / 0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-28 text-center">
          {/* Hero Logo */}
          <div className="mb-6 inline-flex items-center gap-3">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-xl border overflow-hidden"
              style={{
                background: "oklch(0.72 0.16 55 / 0.2)",
                borderColor: "oklch(0.72 0.16 55 / 0.5)",
              }}
            >
              <svg
                viewBox="0 0 48 48"
                width="44"
                height="44"
                aria-label="AIEC logo"
                role="img"
              >
                <title>ALL INDIA ELEVATORS COMPANY logo</title>
                <rect
                  x="6"
                  y="4"
                  width="36"
                  height="40"
                  rx="2"
                  fill="none"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="2.5"
                />
                <line
                  x1="24"
                  y1="4"
                  x2="24"
                  y2="44"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="2"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="8"
                  fill="none"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="1.5"
                />
                <circle cx="24" cy="24" r="2" fill="oklch(0.72 0.16 55)" />
                <path
                  d="M24 17 L24 31 M17 24 L31 24 M18.9 18.9 L29.1 29.1 M29.1 18.9 L18.9 29.1"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
                <polyline
                  points="12,10 9,14 12,18"
                  fill="none"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <polyline
                  points="36,30 39,34 36,38"
                  fill="none"
                  stroke="oklch(0.72 0.16 55)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="text-left">
              <span className="font-display text-2xl font-black tracking-tight text-foreground block leading-tight">
                ALL INDIA ELEVATORS
              </span>
              <span className="font-display text-2xl font-black tracking-tight text-foreground block leading-tight">
                COMPANY
              </span>
            </div>
          </div>

          {/* Compliance badge row */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            {[
              {
                label: "IS 17900:2025 Compliant",
                cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
              },
              {
                label: "DPDPA 2023",
                cls: "border-blue-500/40 bg-blue-500/10 text-blue-300",
              },
              {
                label: "GST Act",
                cls: "border-amber-500/40 bg-amber-500/10 text-amber-300",
              },
              {
                label: "BIS Certified",
                cls: "border-purple-500/40 bg-purple-500/10 text-purple-300",
              },
            ].map((b) => (
              <Badge
                key={b.label}
                variant="outline"
                className={cn("px-3 py-1 text-xs font-semibold", b.cls)}
              >
                <BadgeCheck className="mr-1.5 h-3 w-3" />
                {b.label}
              </Badge>
            ))}
          </div>

          <h1 className="mx-auto mb-5 max-w-4xl font-display text-5xl font-black leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Powering{" "}
            <span style={{ color: "oklch(0.72 0.16 55)" }}>India's</span>
            <br />
            Elevator Service Economy
          </h1>

          <p className="mx-auto mb-3 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Aggregator + Asset-Lite SaaS platform for the{" "}
            <span className="font-semibold text-foreground">
              USD 33.45B global elevator maintenance market
            </span>
          </p>

          <p className="mx-auto mb-8 font-mono text-xs tracking-wider text-muted-foreground/70">
            Flutter · Firebase · Next.js 14 · Razorpay · YOLOv8 · Vertex AI ·
            BigQuery
          </p>

          {/* CTAs */}
          <div className="mb-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="btn-primary h-12 gap-2 px-8 text-base font-bold"
              onClick={() => navigateTo("/client")}
              data-ocid="landing.book_service_button"
            >
              <Phone className="h-4 w-4" />
              Book a Service
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-border bg-transparent px-8 text-base font-semibold text-foreground hover:bg-muted"
              onClick={() => navigateTo("/admin")}
              data-ocid="landing.admin_dashboard_button"
            >
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Admin Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-purple-500/40 bg-purple-500/10 px-8 text-base font-semibold text-purple-300 hover:bg-purple-500/20"
              onClick={() => navigateTo("/compliance")}
              data-ocid="landing.view_demo_button"
            >
              <Eye className="mr-2 h-4 w-4" />
              View Demo
            </Button>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "50,000+ Elevators Serviced", icon: "🏗️" },
              { label: "99.2% Safety Pass Rate", icon: "✅" },
              { label: "₹12Cr+ Payouts Processed", icon: "💰" },
              { label: "IS 17900 Mandatory Dec 2025", icon: "🛡️" },
            ].map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-semibold text-foreground backdrop-blur-sm"
                style={{ borderColor: "oklch(0.72 0.16 55 / 0.3)" }}
              >
                <span>{pill.icon}</span>
                <span>{pill.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-60">
          <div className="h-8 w-px bg-border" />
          <div className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — LIVE PLATFORM STATS                                     */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="border-y border-border bg-card py-10"
        data-ocid="landing.stats.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Live Platform Metrics
            </span>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {PLATFORM_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center",
                  stat.border,
                  "bg-card/60",
                )}
                data-ocid={`landing.stats.item.${i + 1}`}
              >
                {"live" in stat && stat.live && (
                  <span className="mb-0.5 flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Live
                  </span>
                )}
                <span
                  className={cn("font-display text-2xl font-black", stat.color)}
                >
                  {stat.value}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </span>
                <span className="text-[9px] text-muted-foreground/60">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — FOUR-SIDED MARKETPLACE                                  */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-muted/20 py-24"
        data-ocid="landing.marketplace.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-border bg-muted/40 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground"
            >
              Four-Sided Marketplace
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              One Platform.{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Four Stakeholders.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Every participant in India's elevator services value chain —
              digitized, orchestrated, and monetized.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {MARKETPLACE_CARDS.map((card, i) => (
              <Card
                key={card.title}
                className={cn(
                  "relative border transition-smooth hover:-translate-y-1 hover:shadow-xl",
                  card.color,
                )}
                data-ocid={`landing.marketplace.item.${i + 1}`}
              >
                {card.comingSoon && (
                  <div className="absolute right-4 top-4">
                    <Badge
                      variant="outline"
                      className="border-emerald-500/40 bg-emerald-500/10 text-[10px] font-mono text-emerald-300"
                    >
                      Coming Soon — API Access
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="mb-4 flex items-start gap-4">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                        card.iconBg,
                      )}
                    >
                      <card.icon className={cn("h-6 w-6", card.iconColor)} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-black text-foreground">
                        {card.title}
                      </h3>
                      <div
                        className="mt-0.5 text-sm font-semibold"
                        style={{ color: "oklch(0.72 0.16 55)" }}
                      >
                        {card.tagline}
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "mt-1.5 text-[10px] font-mono",
                          card.badge,
                        )}
                      >
                        {card.platform}
                      </Badge>
                    </div>
                  </div>

                  <ul className="mb-4 space-y-2">
                    {card.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          className={cn("h-4 w-4 shrink-0", card.iconColor)}
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {"extra" in card && card.extra && (
                    <p className="mb-4 font-mono text-xs text-muted-foreground/70">
                      {card.extra}
                    </p>
                  )}

                  <Button
                    size="sm"
                    variant="outline"
                    className={cn("border", card.color, "hover:bg-card")}
                    onClick={() => !card.comingSoon && navigateTo(card.path)}
                    disabled={card.comingSoon}
                    data-ocid={card.ocid}
                  >
                    {card.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 4 — 11-STATE JOB LIFECYCLE FLOW DIAGRAM                     */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-background py-24"
        data-ocid="landing.lifecycle.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs uppercase tracking-widest text-amber-400"
            >
              Core Differentiator
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Complete 11-State Job Lifecycle —{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Server-Enforced
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Every transition server-side validated. Immutable audit trail. No
              liability gaps.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground">
              <Shield className="h-3.5 w-3.5 text-amber-400" />
              Server-enforced transitions — no client shortcuts possible
            </div>
          </div>

          {/* Actor legend */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
            {[
              { label: "Client", color: "text-amber-400", dot: "bg-amber-400" },
              {
                label: "Technician",
                color: "text-blue-300",
                dot: "bg-blue-400",
              },
              {
                label: "System (Auto)",
                color: "text-blue-400",
                dot: "bg-blue-500",
              },
              { label: "ML System", color: "text-red-400", dot: "bg-red-500" },
              {
                label: "Client + Tech",
                color: "text-lime-400",
                dot: "bg-lime-500",
              },
            ].map((actor) => (
              <span
                key={actor.label}
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <span className={cn("h-2 w-2 rounded-full", actor.dot)} />
                <span className={actor.color}>{actor.label}</span>
              </span>
            ))}
            <span className="ml-2 flex items-center gap-1 rounded border border-red-500/30 bg-red-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-red-400">
              ML = No human override
            </span>
          </div>

          {/* Flow diagram */}
          <div className="overflow-x-auto pb-4">
            <div className="flex min-w-max items-start gap-0">
              {JOB_STATES.map((state, i) => (
                <div key={state.key} className="flex items-center">
                  <div
                    className="flex w-[115px] flex-col items-center px-1"
                    data-ocid={`landing.lifecycle.item.${i + 1}`}
                  >
                    {/* State icon circle */}
                    <div className="relative mb-2">
                      <div
                        className={cn(
                          "flex h-13 w-13 h-12 w-12 items-center justify-center rounded-full border-2",
                          state.bg,
                          state.pulse && "animate-pulse",
                        )}
                      >
                        <state.icon className={cn("h-5 w-5", state.color)} />
                      </div>
                      {state.ml && (
                        <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[8px] font-black text-white shadow">
                          ML
                        </div>
                      )}
                      {"compliance" in state && state.compliance && (
                        <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-teal-500 text-[7px] font-black text-white shadow">
                          BIS
                        </div>
                      )}
                    </div>

                    {/* State badge */}
                    <Badge
                      variant="outline"
                      className={cn(
                        "mb-1 px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase tracking-wide",
                        state.bg,
                        state.color,
                      )}
                    >
                      {state.label}
                    </Badge>

                    {/* Description */}
                    <p className="mb-1 text-center text-[9px] leading-tight text-muted-foreground">
                      {state.desc}
                    </p>

                    {/* Actor */}
                    <span
                      className={cn(
                        "font-mono text-[8px] font-bold uppercase",
                        state.actorColor,
                      )}
                    >
                      ↑ {state.actor}
                    </span>
                  </div>

                  {/* Connector arrow */}
                  {i < JOB_STATES.length - 1 && (
                    <div className="mb-8 flex items-center">
                      <div className="h-px w-2 bg-border" />
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* State key */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm text-muted-foreground">
              Terminal exception branches:
            </span>
            {[
              {
                label: "CANCELLED",
                cls: "bg-rose-500/15 text-rose-400 border-rose-500/30",
              },
              {
                label: "DISPUTED",
                cls: "bg-red-600/15 text-red-400 border-red-600/30",
              },
            ].map((s) => (
              <Badge
                key={s.label}
                variant="outline"
                className={cn("font-mono text-[10px]", s.cls)}
              >
                {s.label}
              </Badge>
            ))}
            <span className="text-xs text-muted-foreground">
              — accessible via admin override from any non-terminal state
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 5 — COMPETITOR BENCHMARKING TABLE                           */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-card py-24"
        data-ocid="landing.competitive.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs uppercase tracking-widest text-purple-400"
            >
              Competitive Moat
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Why AIEC Wins{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>in India</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              KONE, Otis, BuildOps, FieldBoss, LiftKeeper, ElevatorPlus,
              QuikAllot, FieldForceTracker — none built for India's regulatory,
              payment, and field reality.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table
              className="w-full min-w-[960px] text-sm"
              data-ocid="landing.competitive.table"
            >
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Company
                  </th>
                  {[
                    "IS 17900:2025",
                    "Digital-first",
                    "Multi-OEM",
                    "Asset-lite model",
                    "AI safety checks",
                    "Real-time tracking",
                    "GST billing",
                    "Commission-based",
                  ].map((col) => (
                    <th
                      key={col}
                      className="px-3 py-4 text-center text-[10px] font-semibold uppercase tracking-widest text-muted-foreground"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPETITOR_DATA.map((row, ri) => (
                  <tr
                    key={row.company}
                    className={cn(
                      "border-b border-border transition-colors last:border-0",
                      row.isLiftOS
                        ? "bg-amber-500/5 hover:bg-amber-500/8"
                        : "hover:bg-card/50",
                    )}
                    data-ocid={`landing.competitive.row.${ri + 1}`}
                  >
                    <td className="px-5 py-3.5">
                      {row.isLiftOS ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
                          <Zap className="h-3 w-3" />
                          {row.company}
                        </span>
                      ) : (
                        <span className="text-sm font-medium text-foreground">
                          {row.company}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.is17900} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.digitalFirst} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.multiOEM} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.assetLite} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.aiSafety} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.realtimeTracking} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.gstBilling} />
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <CompCell val={row.commissionBased} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> ✓ Full
              support
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500/20 text-[9px] font-bold text-amber-400">
                ~
              </span>
              Partial / limited
            </span>
            <span className="flex items-center gap-1.5">
              <X className="h-3.5 w-3.5 text-red-500/60" /> ✗ Not supported
            </span>
            <span className="ml-4 text-muted-foreground/60">
              Based on public documentation as of 2024. AIEC represents intended
              platform scope.
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 6 — COMPLIANCE STANDARDS                                    */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-muted/20 py-24"
        data-ocid="landing.compliance.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-widest text-emerald-400"
            >
              Regulatory Compliance
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Built for India's{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Legal Reality
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Five compliance standards enforced at the platform level — not
              optional checkboxes. Mandatory gates.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPLIANCE_STANDARDS.map((std, i) => (
              <div
                key={std.id}
                className={cn(
                  "rounded-xl border p-5 transition-smooth hover:-translate-y-1",
                  std.bg,
                  std.urgent && "ring-2 ring-amber-500/40",
                )}
                data-ocid={`landing.compliance.item.${i + 1}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg border",
                        std.bg,
                      )}
                    >
                      <std.icon className={cn("h-5 w-5", std.color)} />
                    </div>
                    <span
                      className={cn(
                        "font-display text-base font-black",
                        std.color,
                      )}
                    >
                      {std.label}
                    </span>
                  </div>
                  {std.urgent && (
                    <Badge
                      variant="outline"
                      className="border-amber-500/40 bg-amber-500/15 text-[9px] font-bold text-amber-300"
                    >
                      URGENT
                    </Badge>
                  )}
                </div>
                <p className="mb-2 text-sm font-semibold text-foreground">
                  {std.sub}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {std.detail}
                </p>
              </div>
            ))}

            {/* Compliance CTA card */}
            <div
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-5 text-center"
              data-ocid="landing.compliance.cta_card"
            >
              <ShieldCheck className="mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="mb-3 text-sm font-semibold text-foreground">
                View Full Compliance Hub
              </p>
              <p className="mb-4 text-xs text-muted-foreground">
                IS 17900:2025 status per elevator, certificate tracker, audit
                log
              </p>
              <Button
                size="sm"
                variant="outline"
                className="border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                onClick={() => navigateTo("/compliance")}
                data-ocid="landing.compliance.view_hub_button"
              >
                Compliance Hub
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 7 — TECH STACK SHOWCASE                                     */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-background py-24"
        data-ocid="landing.techstack.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs uppercase tracking-widest text-blue-400"
            >
              Technology Stack
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Production-Grade.{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                No Shortcuts.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Locked tech stack — every choice optimized for India's field
              reality, compliance requirements, and enterprise scale.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK_GROUPS.map((group, i) => (
              <div
                key={group.label}
                className={cn(
                  "rounded-xl border p-4 transition-smooth hover:-translate-y-1",
                  group.bg,
                )}
                data-ocid={`landing.techstack.item.${i + 1}`}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg border",
                      group.bg,
                    )}
                  >
                    <group.icon className={cn("h-4 w-4", group.color)} />
                  </div>
                  <span
                    className={cn(
                      "font-display text-sm font-bold",
                      group.color,
                    )}
                  >
                    {group.label}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-1.5 font-mono text-[11px] text-muted-foreground"
                    >
                      <Code2 className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 8 — BUSINESS MODEL (Aggregator + Asset-lite comparison)     */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section className="bg-card py-24" data-ocid="landing.bizmodel.section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs uppercase tracking-widest text-amber-400"
            >
              Business Model
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Zero Assets.{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Pure Software Margin.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Aggregator + Asset-lite model: Platform owns brand, algorithm,
              compliance, and data. No inventory, no payroll, no physical asset
              procurement.
            </p>
          </div>

          {/* Traditional vs AIEC comparison */}
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            {/* Traditional */}
            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/15">
                  <X className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-red-400">
                    Traditional Model
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    KONE · Otis · Legacy service cos
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {TRADITIONAL_MODEL.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500/70" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                <p className="font-mono text-xs text-red-400">
                  Gross margin: 15–30% (capex-heavy, payroll-heavy)
                </p>
              </div>
            </div>

            {/* AIEC */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15">
                  <Zap className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-amber-400">
                    AIEC Aggregator Model
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Uber-like · Platform owns algorithm + data
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {LIFTOS_MODEL.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/10 p-3">
                <p className="font-mono text-xs text-amber-400">
                  Gross margin: 70%+ (pure software, zero capex)
                </p>
              </div>
            </div>
          </div>

          {/* Commission model */}
          <div className="rounded-xl border border-border bg-muted/20 p-6">
            <h3 className="mb-5 font-display text-lg font-bold text-foreground">
              Commission Structure
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {[
                {
                  label: "Standard Jobs",
                  rate: "15%",
                  desc: "Repair · Maintenance",
                  color: "text-amber-400",
                  bg: "bg-amber-500/10 border-amber-500/30",
                },
                {
                  label: "Emergency Jobs",
                  rate: "18%",
                  desc: "< 15 min SLA",
                  color: "text-red-400",
                  bg: "bg-red-500/10 border-red-500/30",
                },
                {
                  label: "AMC Contract Jobs",
                  rate: "12%",
                  desc: "Annual maintenance",
                  color: "text-blue-400",
                  bg: "bg-blue-500/10 border-blue-500/30",
                },
                {
                  label: "OEM Warranty Jobs",
                  rate: "₹500",
                  desc: "Flat routing fee",
                  color: "text-emerald-400",
                  bg: "bg-emerald-500/10 border-emerald-500/30",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={cn("rounded-lg border p-4 text-center", item.bg)}
                >
                  <div
                    className={cn(
                      "mb-1 font-display text-3xl font-black",
                      item.color,
                    )}
                  >
                    {item.rate}
                  </div>
                  <div className="mb-0.5 text-sm font-semibold text-foreground">
                    {item.label}
                  </div>
                  <div className="font-mono text-[10px] text-muted-foreground">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 9 — REVENUE STREAMS                                         */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-muted/20 py-24"
        data-ocid="landing.revenue.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-widest text-emerald-400"
            >
              Revenue Model
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Six Revenue Streams.{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                One Platform.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Diversified revenue model built for scale — from job commissions
              to compliance subscriptions and marketplace margins.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REVENUE_STREAMS.map((stream, i) => (
              <div
                key={stream.title}
                className={cn(
                  "relative rounded-xl border p-5 transition-smooth hover:-translate-y-1",
                  stream.bg,
                  stream.comingSoon && "opacity-70",
                )}
                data-ocid={`landing.revenue.item.${i + 1}`}
              >
                {stream.comingSoon && (
                  <div className="absolute right-3 top-3">
                    <Badge
                      variant="outline"
                      className="border-zinc-500/30 bg-zinc-500/20 text-[9px] font-mono text-zinc-400"
                    >
                      Coming Soon
                    </Badge>
                  </div>
                )}
                <div className="mb-4 flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                      stream.bg,
                    )}
                  >
                    <stream.icon className={cn("h-5 w-5", stream.color)} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className={cn(
                          "font-display text-base font-bold",
                          stream.color,
                        )}
                      >
                        {stream.title}
                      </h3>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "mt-1 text-[9px] font-mono",
                        stream.badgeCls,
                      )}
                    >
                      {stream.badge}
                    </Badge>
                  </div>
                </div>
                <p className="mb-2 text-sm font-semibold text-foreground">
                  {stream.desc}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {stream.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 10 — SYSTEM GUARANTEES (9 per spec)                         */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-background py-24"
        data-ocid="landing.guarantees.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-red-500/30 bg-red-500/10 px-3 py-1 text-xs uppercase tracking-widest text-red-400"
            >
              Non-Negotiable
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              9 System Guarantees —{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Enforced in Code
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              These are not aspirations. They are architectural constraints
              enforced at every layer of the stack.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SYSTEM_GUARANTEES.map((g, i) => (
              <div
                key={g.title}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-5 transition-smooth hover:-translate-y-1",
                  g.bg,
                )}
                data-ocid={`landing.guarantee.item.${i + 1}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                        g.bg,
                      )}
                    >
                      <g.icon className={cn("h-5 w-5", g.color)} />
                    </div>
                    <div
                      className={cn("font-display text-sm font-bold", g.color)}
                    >
                      {g.title}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase",
                      g.tagCls,
                    )}
                  >
                    {g.tag}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 11 — PWA MOBILE INDICATOR                                   */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section className="bg-card py-24" data-ocid="landing.pwa.section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs uppercase tracking-widest text-blue-400"
            >
              Progressive Web App
            </Badge>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Install on Any Device.{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Works Offline.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Client Portal is a full PWA — installable from any browser, works
              offline, receives push notifications.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* PWA Badge */}
            <div
              className="flex flex-col items-center gap-4 rounded-xl border border-blue-500/30 bg-blue-500/5 p-6 text-center transition-smooth hover:-translate-y-1"
              data-ocid="landing.pwa.install_card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/15">
                <Download className="h-7 w-7 text-blue-400" />
              </div>
              <div>
                <Badge
                  variant="outline"
                  className="mb-2 border-blue-500/40 bg-blue-500/15 px-3 py-1 font-mono text-xs font-bold text-blue-300"
                >
                  Available as PWA
                </Badge>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Install on Home Screen
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Add to iOS / Android home screen. No App Store required for
                  clients.
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
                <Smartphone className="h-3.5 w-3.5" />
                Install prompt on visit
              </div>
            </div>

            {/* Offline capable */}
            <div
              className="flex flex-col items-center gap-4 rounded-xl border border-teal-500/30 bg-teal-500/5 p-6 text-center transition-smooth hover:-translate-y-1"
              data-ocid="landing.pwa.offline_card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-500/30 bg-teal-500/15">
                <WifiOff className="h-7 w-7 text-teal-400" />
              </div>
              <div>
                <Badge
                  variant="outline"
                  className="mb-2 border-teal-500/40 bg-teal-500/15 px-3 py-1 font-mono text-xs font-bold text-teal-300"
                >
                  Offline-Capable
                </Badge>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Works Without Internet
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Hive local storage + service worker. Technician app runs full
                  job execution offline.
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-300">
                <Wifi className="h-3.5 w-3.5" />
                Delta sync on reconnect
              </div>
            </div>

            {/* FCM Push */}
            <div
              className="flex flex-col items-center gap-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 text-center transition-smooth hover:-translate-y-1"
              data-ocid="landing.pwa.push_card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/15">
                <Bell className="h-7 w-7 text-amber-400" />
              </div>
              <div>
                <Badge
                  variant="outline"
                  className="mb-2 border-amber-500/40 bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300"
                >
                  FCM Push Notifications
                </Badge>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Real-Time Alerts
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Job assignments, state changes, payment releases — FCM push to
                  PWA and Flutter.
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
                <Bell className="h-3.5 w-3.5" />
                Firebase Cloud Messaging
              </div>
            </div>

            {/* Platform availability */}
            <div
              className="flex flex-col gap-4 rounded-xl border border-purple-500/30 bg-purple-500/5 p-6 transition-smooth hover:-translate-y-1"
              data-ocid="landing.pwa.platforms_card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15">
                <Star className="h-7 w-7 text-purple-400" />
              </div>
              <Badge
                variant="outline"
                className="w-fit border-purple-500/40 bg-purple-500/15 px-3 py-1 font-mono text-xs font-bold text-purple-300"
              >
                Multi-Platform
              </Badge>
              <ul className="space-y-2.5">
                {[
                  {
                    label: "Client Portal PWA",
                    sub: "Any browser → install",
                    icon: "🌐",
                  },
                  {
                    label: "Flutter (Android / iOS)",
                    sub: "Play Store · App Store",
                    icon: "📱",
                  },
                  {
                    label: "Admin Dashboard (Web)",
                    sub: "Next.js 14 · Vercel",
                    icon: "🖥️",
                  },
                  {
                    label: "OEM API Portal",
                    sub: "REST API · Coming Soon",
                    icon: "🔌",
                  },
                ].map((p) => (
                  <li key={p.label} className="flex items-start gap-2">
                    <span className="mt-0.5 text-sm">{p.icon}</span>
                    <div>
                      <div className="text-xs font-semibold text-foreground">
                        {p.label}
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        {p.sub}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* PWA install banner mockup */}
          <div className="mt-8 flex items-center justify-center">
            <div
              className="flex max-w-md items-center gap-4 rounded-2xl border border-blue-500/30 bg-card p-4 shadow-lg"
              style={{
                boxShadow:
                  "0 0 0 1px oklch(0.5 0.18 240 / 0.2), 0 4px 20px oklch(0.72 0.16 55 / 0.1)",
              }}
              data-ocid="landing.pwa.install_banner"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-black"
                style={{
                  background: "oklch(0.72 0.16 55 / 0.2)",
                  color: "oklch(0.72 0.16 55)",
                }}
              >
                L
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-foreground">
                  Add AIEC to Home Screen
                </div>
                <div className="text-xs text-muted-foreground">
                  Install this app for quick access — offline capable
                </div>
              </div>
              <Button
                size="sm"
                className="btn-primary shrink-0 text-xs"
                data-ocid="landing.pwa.add_to_homescreen_button"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Install
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 12 — CTA FOOTER                                             */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-muted/20 py-24"
        data-ocid="landing.cta.section"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.72 0.16 55 / 0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="mb-4 font-display text-4xl font-black tracking-tight text-foreground md:text-5xl">
              Ready to Power Your{" "}
              <span style={{ color: "oklch(0.72 0.16 55)" }}>
                Elevator Operations?
              </span>
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Explore each portal with realistic Indian demo data — 50 seeded
              jobs, Mumbai/Pune/Delhi buildings, GSTINs, and 20 certified
              technicians.
            </p>
          </div>

          <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Admin Dashboard",
                desc: "10 live KPIs · 50 seeded jobs · Financial breakdown · GST",
                path: "/admin",
                icon: LayoutDashboard,
                ocid: "landing.cta.admin_button",
                accent: "text-purple-400",
                border:
                  "border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10",
              },
              {
                title: "Client Portal",
                desc: "5-step booking wizard · Emergency 1-tap · Live tracking",
                path: "/client",
                icon: Building2,
                ocid: "landing.cta.client_button",
                accent: "text-amber-400",
                border:
                  "border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10",
              },
              {
                title: "Technician App",
                desc: "PPE flow · IS 17900 checklist · Earnings wallet",
                path: "/technician",
                icon: HardHat,
                ocid: "landing.cta.technician_button",
                accent: "text-blue-400",
                border: "border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10",
              },
              {
                title: "OEM Portal",
                desc: "Warranty job API · Parts sync · Completion reports",
                path: "/",
                icon: Factory,
                ocid: "landing.cta.oem_button",
                accent: "text-emerald-400",
                border:
                  "border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10",
                comingSoon: true,
              },
            ].map((nav) => (
              <button
                key={nav.title}
                type="button"
                className={cn(
                  "group flex flex-col rounded-xl border p-5 text-left transition-smooth hover:-translate-y-1 hover:shadow-lg",
                  nav.border,
                )}
                onClick={() => navigateTo(nav.path)}
                data-ocid={nav.ocid}
              >
                <div className="mb-3 flex items-center justify-between">
                  <nav.icon className={cn("h-7 w-7", nav.accent)} />
                  {"comingSoon" in nav && nav.comingSoon && (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-[9px] text-emerald-400"
                    >
                      Soon
                    </Badge>
                  )}
                </div>
                <h3 className="mb-1 font-display text-base font-bold text-foreground">
                  {nav.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {nav.desc}
                </p>
                <div
                  className="mt-4 flex items-center gap-1 text-xs font-semibold"
                  style={{ color: "oklch(0.72 0.16 55)" }}
                >
                  Explore{" "}
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Regulatory badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              {
                label: "IS 17900:2025",
                cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
              },
              {
                label: "DPDPA 2023",
                cls: "bg-blue-500/15 text-blue-300 border-blue-500/30",
              },
              {
                label: "GST Act",
                cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
              },
              {
                label: "Maharashtra Lift Act",
                cls: "bg-purple-500/15 text-purple-300 border-purple-500/30",
              },
              {
                label: "NBC 2016",
                cls: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
              },
            ].map((b) => (
              <Badge
                key={b.label}
                variant="outline"
                className={cn("font-mono text-xs", b.cls)}
              >
                <BadgeCheck className="mr-1.5 h-3.5 w-3.5" />
                {b.label}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────────── */}
      <footer
        className="border-t border-border bg-card py-14"
        data-ocid="landing.footer.section"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="mb-3 flex items-center gap-2">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden"
                  style={{
                    background: "oklch(0.72 0.16 55 / 0.2)",
                  }}
                >
                  <svg
                    viewBox="0 0 48 48"
                    width="32"
                    height="32"
                    role="img"
                    aria-label="AIEC logo"
                  >
                    <title>ALL INDIA ELEVATORS COMPANY</title>
                    <rect
                      x="6"
                      y="4"
                      width="36"
                      height="40"
                      rx="2"
                      fill="none"
                      stroke="oklch(0.72 0.16 55)"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="24"
                      y1="4"
                      x2="24"
                      y2="44"
                      stroke="oklch(0.72 0.16 55)"
                      strokeWidth="2"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="8"
                      fill="none"
                      stroke="oklch(0.72 0.16 55)"
                      strokeWidth="1.5"
                    />
                    <circle cx="24" cy="24" r="2" fill="oklch(0.72 0.16 55)" />
                    <path
                      d="M24 17 L24 31 M17 24 L31 24 M18.9 18.9 L29.1 29.1 M29.1 18.9 L18.9 29.1"
                      stroke="oklch(0.72 0.16 55)"
                      strokeWidth="1"
                      strokeOpacity="0.7"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-display text-sm font-black text-foreground block leading-tight">
                    ALL INDIA ELEVATORS
                  </span>
                  <span className="font-display text-sm font-black text-foreground block leading-tight">
                    COMPANY
                  </span>
                </div>
              </div>
              <p className="mb-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Powering India's Elevator Service Economy. Aggregator +
                Asset-Lite model. Zero physical assets. Pure software margin.
              </p>
              <p className="mb-4 font-mono text-xs text-muted-foreground/70">
                Stack: Flutter · Firebase · Next.js 14 · Razorpay · YOLOv8 ·
                Vertex AI · BigQuery
              </p>
              <p className="mb-4 font-mono text-xs text-muted-foreground/70">
                Model: Aggregator + Asset-Lite · Zero physical assets · Pure
                software margin
              </p>
              <Badge
                variant="outline"
                className="border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[10px] font-mono font-bold uppercase text-amber-400"
              >
                Visual Prototype · Investor Preview
              </Badge>
            </div>

            {/* Platform links */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Platform
              </p>
              <ul className="space-y-2">
                {[
                  { label: "Admin Dashboard", path: "/admin" },
                  { label: "Client Portal", path: "/client" },
                  { label: "Technician View", path: "/technician" },
                  { label: "Compliance Hub", path: "/compliance" },
                  { label: "OEM Portal", path: "/" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      onClick={() => navigateTo(link.path)}
                      data-ocid={`landing.footer_link.${link.label.toLowerCase().replace(/\s/g, "_")}`}
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compliance */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Regulatory
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    label: "IS 17900:2025",
                    cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
                  },
                  {
                    label: "DPDPA 2023",
                    cls: "bg-blue-500/15 text-blue-300 border-blue-500/30",
                  },
                  {
                    label: "GST Act",
                    cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
                  },
                  {
                    label: "Maharashtra Lift Act",
                    cls: "bg-purple-500/15 text-purple-300 border-purple-500/30",
                  },
                  {
                    label: "NBC 2016",
                    cls: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
                  },
                ].map((b) => (
                  <Badge
                    key={b.label}
                    variant="outline"
                    className={cn("font-mono text-[10px]", b.cls)}
                  >
                    <BadgeCheck className="mr-1 h-3 w-3" />
                    {b.label}
                  </Badge>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                Demo data only — not production deployed
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
            <span>
              © {new Date().getFullYear()} ALL INDIA ELEVATORS COMPANY. All
              rights reserved.
            </span>
            <span>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2 hover:text-foreground/80"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
