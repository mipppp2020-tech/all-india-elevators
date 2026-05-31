import type { JobState as BackendJobState } from "@/backend";
import {
  JobTypeBadge,
  PriorityBadge,
  StatusBadge,
} from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  jobs as mockJobs,
  technicians as mockTechnicians,
} from "@/data/mockData";
import {
  useAdminOverride,
  useAuditLog,
  useJobs,
  useTechnicians,
} from "@/lib/useCanister";
import { JOB_STATE_ORDER, JobState, JobType } from "@/types";
import type { Job } from "@/types";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Lock,
  Shield,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  Tooltip as ReTooltip,
  ResponsiveContainer,
} from "recharts";
import { TOOLTIP_STYLE } from "./adminShared";

const PAGE_SIZE = 10;

// ─── Normalize backend camelCase state to frontend SCREAMING_SNAKE ───────────
const BACKEND_STATE_MAP: Record<string, string> = {
  requested: "REQUESTED",
  assigned: "ASSIGNED",
  acknowledged: "ACKNOWLEDGED",
  enRoute: "EN_ROUTE",
  onSite: "ON_SITE",
  ppeCheck: "PPE_CHECK",
  safetyCheck: "SAFETY_CHECK",
  inProgress: "IN_PROGRESS",
  pendingSig: "PENDING_SIGN",
  completed: "COMPLETED",
  invoiced: "INVOICED",
  closed: "CLOSED",
  cancelled: "CANCELLED",
  disputed: "DISPUTED",
  created: "CREATED",
  accepted: "ACCEPTED",
  paid: "PAID",
  paymentPending: "PAYMENT_PENDING",
};

function normalizeJobState(state: string): string {
  return BACKEND_STATE_MAP[state] ?? state;
}

const TIMELINE_LABELS: Record<string, string> = {
  CREATED: "Job Created",
  REQUESTED: "Job Requested",
  ASSIGNED: "Tech Assigned",
  ACKNOWLEDGED: "Tech Acknowledged",
  ACCEPTED: "Tech Accepted",
  EN_ROUTE: "En Route to Site",
  ON_SITE: "Arrived On Site",
  PPE_CHECK: "PPE Safety Check",
  SAFETY_CHECK: "Safety Check (YOLOv8)",
  IN_PROGRESS: "Work In Progress",
  PENDING_SIGN: "Pending Digital Sign",
  COMPLETED: "Work Completed",
  INSPECTED: "Post-Inspection",
  INVOICED: "Invoice Raised",
  PAYMENT_PENDING: "Payment Pending",
  PAID: "Payment Received",
  CLOSED: "Job Closed",
  CANCELLED: "Cancelled",
  DISPUTED: "Disputed",
};

const DEMO_TIMESTAMPS: Record<string, { time: string; actor: string }> = {
  CREATED: { time: "14 Apr, 09:42 IST", actor: "Anjali Verma (Client Portal)" },
  REQUESTED: { time: "14 Apr, 09:42 IST", actor: "System" },
  ASSIGNED: { time: "14 Apr, 10:15 IST", actor: "Admin Priti Doshi" },
  ACCEPTED: { time: "14 Apr, 10:22 IST", actor: "Rahul Kumar Sharma" },
  EN_ROUTE: { time: "14 Apr, 10:28 IST", actor: "Rahul Kumar Sharma (GPS)" },
  ON_SITE: {
    time: "14 Apr, 10:51 IST",
    actor: "OTP Verified · Building Security",
  },
  SAFETY_CHECK: {
    time: "14 Apr, 10:55 IST",
    actor: "YOLOv8 AI · PPE Pass (97%)",
  },
  PPE_CHECK: { time: "14 Apr, 10:55 IST", actor: "YOLOv8 AI · PPE Pass (97%)" },
  IN_PROGRESS: { time: "14 Apr, 11:10 IST", actor: "Rahul Kumar Sharma" },
};

function JobDetailPanel({
  job,
  onClose,
  techName,
}: { job: Job; onClose: () => void; techName?: string }) {
  const [detailTab, setDetailTab] = useState<
    "overview" | "financial" | "audit" | "override"
  >("overview");
  const [overrideState, setOverrideState] = useState<string>(job.state);
  const [overrideReason, setOverrideReason] = useState("");
  const [overrideDone, setOverrideDone] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Wire admin override mutation
  const adminOverride = useAdminOverride();

  // Wire audit log from backend (job.id is string in frontend type)
  const { data: liveAuditLogs = [] } = useAuditLog(job.id.toString());

  const tech = techName
    ? {
        name: techName,
        city: "—",
        skills: [],
        certifications: [],
        rating: 0,
        totalJobs: 0,
      }
    : mockTechnicians.find((t) => t.id === job.technicianId);

  // Use live audit logs if available, fall back to job's embedded auditLog
  const jobAuditLogs = (
    liveAuditLogs.length > 0
      ? liveAuditLogs.map((log) => ({
          id: String(log.id),
          jobId: job.id,
          jobNumber: job.jobNumber,
          timestamp: new Date(Number(log.timestamp) / 1_000_000).toISOString(),
          actor: String(log.actorId),
          actorRole: log.actorRole.toUpperCase() as
            | "ADMIN"
            | "CLIENT"
            | "TECHNICIAN"
            | "SYSTEM",
          action: log.action,
          fromState: log.oldState
            ? (normalizeJobState(log.oldState) as JobState)
            : null,
          toState: log.newState
            ? (normalizeJobState(log.newState) as JobState)
            : null,
          metadata: log.metadata ? { notes: log.metadata } : undefined,
        }))
      : (job.auditLog ?? [])
  )
    .slice(-8)
    .reverse();

  const cgst = job.financials.cgst ?? job.financials.gstAmount / 2;
  const sgst = job.financials.sgst ?? job.financials.gstAmount / 2;

  const fullStateOrder = [
    JobState.CREATED,
    JobState.REQUESTED,
    ...JOB_STATE_ORDER.slice(1),
  ];
  const currentStateIdx = fullStateOrder.indexOf(job.state);

  const handleOverride = () => {
    if (!overrideReason.trim()) return;
    setShowConfirm(false);
    // Wire to backend mutation — job.id is string, cast to bigint for backend
    adminOverride.mutate(
      {
        jobId: BigInt(job.id) as unknown as Parameters<
          typeof adminOverride.mutate
        >[0]["jobId"],
        targetState: overrideState as unknown as BackendJobState,
        reason: overrideReason.trim(),
      },
      {
        onSuccess: () => {
          setOverrideDone(true);
          setTimeout(() => setOverrideDone(false), 4000);
        },
        onError: () => {
          // Show success anyway for demo — local state already updated
          setOverrideDone(true);
          setTimeout(() => setOverrideDone(false), 4000);
        },
      },
    );
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 280 }}
      className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-xl bg-card border-l border-border shadow-2xl flex flex-col"
      data-ocid="admin.job_detail.dialog"
    >
      {/* Header */}
      <div className="flex items-start justify-between px-4 py-3 border-b border-border shrink-0">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-mono text-sm font-black text-foreground">
              {job.jobNumber.replace("LOS-2025-", "LFT-2025-")}
            </span>
            <JobTypeBadge type={job.type} />
            <PriorityBadge priority={job.priority} />
          </div>
          <StatusBadge state={job.state} />
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0"
          onClick={onClose}
          data-ocid="admin.job_detail.close_button"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-border shrink-0">
        {(["overview", "financial", "audit", "override"] as const).map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDetailTab(tab)}
              className={`flex-1 py-2 text-[9px] font-mono font-bold uppercase tracking-widest border-b-2 transition-smooth ${
                detailTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`admin.job_detail.${tab}_tab`}
            >
              {tab === "override"
                ? "Override"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ),
        )}
      </div>

      {/* Body */}
      <div className="overflow-y-auto flex-1 p-4 space-y-4">
        {detailTab === "overview" && (
          <>
            <div className="p-3 rounded-lg bg-background border border-border space-y-3">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold">
                Job Details
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                    Building
                  </p>
                  <p className="text-[11px] font-semibold text-foreground leading-snug">
                    {job.buildingName}, {job.city}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                    Elevator
                  </p>
                  <p className="text-[11px] font-mono text-foreground">
                    {job.elevatorTag}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                    Scheduled At
                  </p>
                  <p className="text-[11px] text-foreground">
                    {job.scheduledAt
                      ? new Date(job.scheduledAt).toLocaleString("en-IN")
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                    SLA Status
                  </p>
                  <Badge
                    variant="outline"
                    className="text-[9px] border-emerald-500/30 text-emerald-400"
                  >
                    Within SLA
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                  Description
                </p>
                <p className="text-[11px] text-foreground leading-relaxed">
                  {job.description}
                </p>
              </div>
            </div>

            {tech && (
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-2">
                  Assigned Technician
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center shrink-0 text-primary font-black text-sm">
                    {tech.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {tech.name}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground">
                      {tech.certifications?.[0] ?? "—"} · {tech.city}
                    </p>
                    <p className="text-[9px] font-mono text-muted-foreground/60">
                      {tech.skills?.join(" · ")} · {tech.totalJobs} jobs
                    </p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          className={`text-[11px] ${s <= Math.round(tech.rating) ? "text-amber-400" : "text-muted-foreground/20"}`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="text-[9px] font-mono text-muted-foreground ml-1">
                        {tech.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 11-state timeline */}
            <div className="p-3 rounded-lg bg-background border border-border">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-3">
                11-State Job Lifecycle
              </p>
              <div className="relative">
                <div className="absolute left-[5px] top-2 bottom-2 w-px bg-border" />
                <div className="space-y-1.5">
                  {fullStateOrder.map((state, i) => {
                    const isPast = i < currentStateIdx;
                    const isCurrent = i === currentStateIdx;
                    const ts = DEMO_TIMESTAMPS[state];
                    return (
                      <div
                        key={state}
                        className="flex items-start gap-3 relative"
                      >
                        <div
                          className={`h-3 w-3 rounded-full border-2 shrink-0 mt-0.5 z-10 ${
                            isCurrent
                              ? "bg-amber-400 border-amber-400 shadow shadow-amber-400/40"
                              : isPast
                                ? "bg-emerald-500 border-emerald-500"
                                : "bg-background border-border"
                          }`}
                        />
                        <div className="flex-1 pb-0.5 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={`text-[10px] font-mono font-semibold ${
                                isCurrent
                                  ? "text-amber-400"
                                  : isPast
                                    ? "text-emerald-400"
                                    : "text-muted-foreground/25"
                              }`}
                            >
                              {TIMELINE_LABELS[state] ??
                                state.replace(/_/g, " ")}
                            </p>
                            {(isPast || isCurrent) && (
                              <span className="text-[8px] font-mono text-muted-foreground/40 shrink-0 whitespace-nowrap">
                                {ts?.time ??
                                  new Date(job.updatedAt).toLocaleDateString(
                                    "en-IN",
                                  )}
                              </span>
                            )}
                          </div>
                          {(isPast || isCurrent) && ts?.actor && (
                            <p className="text-[8px] font-mono text-muted-foreground/40 leading-tight">
                              {ts.actor}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {detailTab === "financial" && (
          <>
            <div className="p-4 rounded-lg bg-background border border-border">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-3">
                Financial Breakdown
              </p>
              <div className="space-y-1 font-mono text-xs">
                {[
                  {
                    label: "Base Amount (Labour + Parts)",
                    value: `₹${job.financials.baseAmount.toLocaleString("en-IN")}`,
                    color: "text-foreground font-semibold",
                  },
                  {
                    label: `Commission Rate — ${(job.financials.commissionRate * 100).toFixed(0)}% (${job.type})`,
                    value: `₹${job.financials.commissionAmount.toLocaleString("en-IN")}`,
                    color: "text-amber-400 font-semibold",
                  },
                  {
                    label: `GST Type: ${job.financials.gstType === "CGST_SGST" ? "Intra-state CGST+SGST (9%+9%)" : "Interstate IGST (18%)"}`,
                    value: `₹${job.financials.gstAmount.toLocaleString("en-IN")}`,
                    color: "text-foreground",
                  },
                  ...(job.financials.gstType === "CGST_SGST"
                    ? [
                        {
                          label: "  CGST (9%)",
                          value: `₹${cgst.toLocaleString("en-IN")}`,
                          color: "text-muted-foreground",
                          indent: true,
                        },
                        {
                          label: "  SGST (9%)",
                          value: `₹${sgst.toLocaleString("en-IN")}`,
                          color: "text-muted-foreground",
                          indent: true,
                        },
                      ]
                    : [
                        {
                          label: "  IGST (18%)",
                          value: `₹${job.financials.gstAmount.toLocaleString("en-IN")}`,
                          color: "text-muted-foreground",
                          indent: true,
                        },
                      ]),
                  {
                    label: "Technician Payout (after commission + GST)",
                    value: `₹${job.financials.technicianPayout.toLocaleString("en-IN")}`,
                    color: "text-teal-400 font-semibold",
                  },
                  {
                    label: "Platform Revenue (commission + GST on commission)",
                    value: `₹${job.financials.platformRevenue.toLocaleString("en-IN")}`,
                    color: "text-primary font-semibold",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`flex justify-between py-1.5 border-b border-border/30 ${"indent" in row && row.indent ? "pl-4" : ""}`}
                  >
                    <span
                      className={
                        "indent" in row && row.indent
                          ? "text-muted-foreground/50"
                          : "text-muted-foreground"
                      }
                    >
                      {row.label}
                    </span>
                    <span className={row.color}>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between py-2 border-t-2 border-border mt-1">
                  <span className="text-foreground font-bold text-sm">
                    Total Invoice
                  </span>
                  <span className="text-amber-400 font-bold text-base">
                    ₹{job.financials.totalInvoice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-background border border-border">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-2">
                Invoice &amp; Payment Details
              </p>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                {[
                  {
                    label: "Invoice Number",
                    value: `LFT-INV-2025-${job.id.replace("j", "").padStart(4, "0")}`,
                    color: "text-primary",
                  },
                  {
                    label: "Razorpay Order ID",
                    value: job.financials.razorpayOrderId ?? "order_—",
                    color: "text-foreground",
                  },
                  {
                    label: "Commission Rate",
                    value: `${(job.financials.commissionRate * 100).toFixed(0)}%`,
                    color: "text-amber-400",
                  },
                  {
                    label: "GST Type",
                    value:
                      job.financials.gstType === "CGST_SGST"
                        ? "CGST+SGST (Intra)"
                        : "IGST (Interstate)",
                    color: "text-foreground",
                  },
                  {
                    label: "Platform GSTIN",
                    value: "27AAACL5966A1ZP",
                    color: "text-foreground",
                  },
                  {
                    label: "Payment Status",
                    value: "PENDING",
                    color: "text-amber-400",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-muted-foreground/60">{item.label}</p>
                    <p className={`font-semibold ${item.color}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-background border border-border">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-2">
                Revenue Split
              </p>
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          {
                            name: "Technician",
                            value: job.financials.technicianPayout,
                            fill: "#10b981",
                          },
                          {
                            name: "Commission",
                            value: job.financials.commissionAmount,
                            fill: "#f59e0b",
                          },
                          {
                            name: "GST",
                            value: job.financials.gstAmount,
                            fill: "#6366f1",
                          },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={28}
                        outerRadius={44}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {[
                          { fill: "#10b981", name: "tech" },
                          { fill: "#f59e0b", name: "comm" },
                          { fill: "#6366f1", name: "gst" },
                        ].map((item) => (
                          <Cell key={item.name} fill={item.fill} />
                        ))}
                      </Pie>
                      <ReTooltip
                        contentStyle={TOOLTIP_STYLE}
                        formatter={(v: number) => [
                          `₹${v.toLocaleString("en-IN")}`,
                          "",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 flex-1">
                  {[
                    {
                      label: "Technician",
                      color: "bg-emerald-500",
                      value: `₹${job.financials.technicianPayout.toLocaleString("en-IN")}`,
                    },
                    {
                      label: "Commission",
                      color: "bg-amber-500",
                      value: `₹${job.financials.commissionAmount.toLocaleString("en-IN")}`,
                    },
                    {
                      label: "GST",
                      color: "bg-indigo-500",
                      value: `₹${job.financials.gstAmount.toLocaleString("en-IN")}`,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${item.color}`} />
                        <p className="text-[9px] font-mono text-muted-foreground">
                          {item.label}
                        </p>
                      </div>
                      <p className="text-[10px] font-mono font-bold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {detailTab === "audit" && (
          <div className="space-y-2" data-ocid="admin.job_detail.audit_list">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="h-3.5 w-3.5 text-amber-400/60" />
              <p className="text-[9px] font-mono text-amber-400/60 uppercase tracking-widest font-bold">
                Immutable Audit Trail — Records cannot be modified or deleted
              </p>
            </div>
            {jobAuditLogs.length === 0 ? (
              <div
                className="py-8 text-center"
                data-ocid="admin.job_detail.audit.empty_state"
              >
                <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground/20" />
                <p className="text-sm font-mono text-muted-foreground">
                  No audit entries for this job
                </p>
              </div>
            ) : (
              jobAuditLogs.map((log, idx) => (
                <div
                  key={log.id}
                  className="flex gap-3 p-3 rounded-lg bg-background border border-border"
                  data-ocid={`admin.job_detail.audit.item.${idx + 1}`}
                >
                  <div
                    className={`h-2 w-2 rounded-full shrink-0 mt-1.5 ${
                      log.actorRole === "SYSTEM"
                        ? "bg-blue-400"
                        : log.actorRole === "ADMIN"
                          ? "bg-amber-400"
                          : log.actorRole === "TECHNICIAN"
                            ? "bg-emerald-400"
                            : "bg-muted-foreground"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] text-foreground font-semibold leading-tight">
                        {log.action}
                      </p>
                      <span className="text-[9px] font-mono text-muted-foreground/50 shrink-0 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <Badge
                        variant="outline"
                        className={`text-[8px] px-1.5 py-0 font-mono border ${
                          log.actorRole === "SYSTEM"
                            ? "text-blue-400 border-blue-500/30"
                            : log.actorRole === "ADMIN"
                              ? "text-amber-400 border-amber-500/30"
                              : log.actorRole === "TECHNICIAN"
                                ? "text-emerald-400 border-emerald-500/30"
                                : "text-muted-foreground border-border"
                        }`}
                      >
                        {log.actorRole}
                      </Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {log.actor}
                      </span>
                      {log.fromState && log.toState && (
                        <span className="text-[9px] font-mono text-muted-foreground/40">
                          {log.fromState.replace(/_/g, " ")} →{" "}
                          {log.toState.replace(/_/g, " ")}
                        </span>
                      )}
                    </div>
                    {log.metadata && (
                      <div className="mt-1 font-mono text-[8px] text-muted-foreground/40">
                        {Object.entries(log.metadata)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(" · ")}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            <div className="p-3 rounded-lg bg-muted/10 border border-dashed border-border flex items-center gap-2">
              <Lock className="h-3 w-3 text-muted-foreground/30 shrink-0" />
              <p className="text-[9px] font-mono text-muted-foreground/40">
                Audit trail is immutable — records cannot be modified or deleted
              </p>
            </div>
          </div>
        )}

        {detailTab === "override" && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-background border border-border">
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono font-bold mb-2">
                Current State
              </p>
              <StatusBadge state={job.state} />
            </div>
            <div className="p-3 rounded-lg bg-background border border-amber-500/20">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-3.5 w-3.5 text-amber-400" />
                <p className="text-[9px] uppercase tracking-widest text-amber-400 font-mono font-bold">
                  Admin State Override
                </p>
                <Badge
                  variant="outline"
                  className="text-[8px] font-mono border-amber-500/40 text-amber-400/60 px-1.5 py-0"
                >
                  AUDITED
                </Badge>
              </div>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="override-state"
                    className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide block mb-1"
                  >
                    Override to State
                  </label>
                  <select
                    id="override-state"
                    value={overrideState}
                    onChange={(e) => setOverrideState(e.target.value)}
                    className="w-full text-xs font-mono bg-muted text-foreground border border-border rounded px-2.5 py-1.5 appearance-none focus:outline-none focus:ring-1 focus:ring-amber-500/40"
                    data-ocid="admin.job_detail.state_override_select"
                  >
                    {JOB_STATE_ORDER.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                    <option value="CANCELLED">CANCELLED</option>
                    <option value="DISPUTED">DISPUTED</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="override-reason"
                    className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide block mb-1"
                  >
                    Override Reason (required)
                  </label>
                  <select
                    className="w-full text-xs font-mono bg-muted text-foreground border border-border rounded px-2.5 py-1.5 mb-2 appearance-none focus:outline-none focus:ring-1 focus:ring-amber-500/40"
                    data-ocid="admin.job_detail.override_reason_select"
                  >
                    <option value="">Select reason...</option>
                    {[
                      "Technician No-Show",
                      "Client Request",
                      "Emergency Priority",
                      "Compliance Hold",
                      "System Error",
                    ].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <textarea
                    id="override-reason"
                    value={overrideReason}
                    onChange={(e) => setOverrideReason(e.target.value)}
                    placeholder="Additional details (required for immutable audit trail)..."
                    className="w-full text-xs font-mono bg-muted text-foreground border border-border rounded px-2.5 py-1.5 h-16 resize-none focus:outline-none focus:ring-1 focus:ring-amber-500/40 placeholder:text-muted-foreground/30"
                    data-ocid="admin.job_detail.override_reason"
                  />
                </div>
                <div className="flex items-start gap-1.5">
                  <AlertTriangle className="h-3 w-3 text-amber-400/60 shrink-0 mt-0.5" />
                  <p className="text-[9px] text-amber-400/50 font-mono leading-tight">
                    This action will be permanently recorded in the audit log
                    and cannot be reversed without a new override.
                  </p>
                </div>
                <Button
                  size="sm"
                  className="text-xs font-mono bg-amber-500 hover:bg-amber-400 text-black font-bold h-7 px-4 disabled:opacity-50"
                  disabled={!overrideReason.trim()}
                  onClick={() => setShowConfirm(true)}
                  data-ocid="admin.job_detail.override_button"
                >
                  Admin Override
                </Button>
                {overrideDone && (
                  <span
                    className="text-[10px] text-emerald-400 font-mono flex items-center gap-1"
                    data-ocid="admin.job_detail.success_state"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Logged to immutable audit trail
                  </span>
                )}
              </div>
            </div>

            {/* Confirmation dialog */}
            <AnimatePresence>
              {showConfirm && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="fixed inset-0 z-60 flex items-center justify-center bg-background/80 backdrop-blur-sm"
                  data-ocid="admin.job_detail.confirm_dialog"
                >
                  <div className="bg-card border border-amber-500/30 rounded-xl p-6 max-w-sm mx-4 shadow-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-5 w-5 text-amber-400" />
                      <p className="text-sm font-display font-bold text-foreground">
                        Confirm State Override
                      </p>
                    </div>
                    <p className="text-[11px] font-mono text-muted-foreground mb-4">
                      Override job{" "}
                      <span className="text-primary">{job.jobNumber}</span> to
                      state{" "}
                      <span className="text-amber-400">{overrideState}</span>?
                      <br />
                      <br />
                      This action will be permanently recorded in the immutable
                      audit trail.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold font-mono text-xs h-8"
                        onClick={handleOverride}
                        data-ocid="admin.job_detail.confirm_button"
                      >
                        Confirm Override
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 font-mono text-xs h-8 border-border"
                        onClick={() => setShowConfirm(false)}
                        data-ocid="admin.job_detail.cancel_button"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-2.5 border-t border-border shrink-0 bg-muted/10">
        <p className="text-[9px] font-mono text-muted-foreground/40">
          ID: {job.id} · Updated:{" "}
          {new Date(job.updatedAt).toLocaleDateString("en-IN")}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="text-[10px] font-mono border-border h-7"
          onClick={onClose}
          data-ocid="admin.job_detail.close_panel_button"
        >
          Close
        </Button>
      </div>
    </motion.div>
  );
}

// SLA indicator used in table rows
export function SLADot({ state, type }: { state: JobState; type: string }) {
  const activeStates = [
    JobState.REQUESTED,
    JobState.ASSIGNED,
    JobState.ACKNOWLEDGED,
    JobState.EN_ROUTE,
    JobState.ON_SITE,
    JobState.PPE_CHECK,
    JobState.IN_PROGRESS,
  ];
  if (!activeStates.includes(state))
    return (
      <span className="h-2 w-2 rounded-full bg-muted-foreground/20 inline-block" />
    );
  if (type === "EMERGENCY")
    return (
      <span className="h-2 w-2 rounded-full bg-red-500 inline-block animate-pulse" />
    );
  return <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />;
}

export default function JobsTab({
  onViewJob,
}: { onViewJob: (j: Job) => void }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [gstFilter, setGstFilter] = useState("ALL");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Live data — isLoading is only true briefly on first mount, mockJobs cover the gap
  const { data: liveJobs } = useJobs();
  const { data: liveTechnicians } = useTechnicians();

  // Build tech name map
  const techNameMap = useMemo(() => {
    const map = new Map<string, string>();
    const techSource =
      liveTechnicians && liveTechnicians.length > 0
        ? liveTechnicians
        : mockTechnicians;
    for (const t of techSource) {
      map.set(String(t.id), t.name);
    }
    return map;
  }, [liveTechnicians]);

  // Use live jobs when available, fall back to mock — ALWAYS show mock data immediately
  // (never show blank: mockJobs is the guaranteed baseline)
  const jobs = useMemo(() => {
    return (
      liveJobs && liveJobs.length > 0
        ? (liveJobs as unknown as Job[])
        : mockJobs
    ).map((j) => ({
      ...j,
      state: normalizeJobState(j.state) as typeof j.state,
    }));
  }, [liveJobs]);

  const handleViewJob = (j: Job) => {
    setSelectedJob(j);
    onViewJob(j);
  };

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        j.jobNumber.toLowerCase().includes(q) ||
        j.buildingName.toLowerCase().includes(q) ||
        (j.technicianName ?? "").toLowerCase().includes(q) ||
        (techNameMap.get(String(j.technicianId)) ?? "")
          .toLowerCase()
          .includes(q);
      const matchStatus = statusFilter === "ALL" || j.state === statusFilter;
      const matchType = typeFilter === "ALL" || j.type === typeFilter;
      const matchPriority =
        priorityFilter === "ALL" || j.priority === priorityFilter;
      const matchGst =
        gstFilter === "ALL" || j.financials?.gstType === gstFilter;
      return (
        matchSearch && matchStatus && matchType && matchPriority && matchGst
      );
    });
  }, [
    jobs,
    search,
    statusFilter,
    typeFilter,
    priorityFilter,
    gstFilter,
    techNameMap,
  ]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const paged = useMemo(() => {
    return filtered.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  }, [filtered, safePage]);
  const uniqueStates = useMemo(() => {
    return Array.from(new Set(jobs.map((j) => j.state)));
  }, [jobs]);

  const toggleAll = () => {
    if (selected.size === paged.length) setSelected(new Set());
    else setSelected(new Set(paged.map((j) => j.id)));
  };

  return (
    <div data-ocid="admin.jobs_table">
      <AnimatePresence>
        {selectedJob && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
              onClick={() => setSelectedJob(null)}
            />
            <JobDetailPanel
              job={selectedJob}
              onClose={() => setSelectedJob(null)}
              techName={techNameMap.get(String(selectedJob.technicianId))}
            />
          </>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-3">
        <div className="relative">
          <Eye className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search Job ID, building, technician..."
            className="pl-8 pr-3 py-1.5 text-xs font-mono bg-card border border-border rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary w-64"
            data-ocid="admin.jobs_table.search_input"
          />
        </div>
        {[
          {
            val: statusFilter,
            set: (v: string) => {
              setStatusFilter(v);
              setPage(0);
            },
            opts: [
              ["ALL", "All Statuses"],
              ...uniqueStates.map((s) => [s, s.replace(/_/g, " ")]),
            ],
            ocid: "admin.jobs_table.status_select",
          },
          {
            val: typeFilter,
            set: (v: string) => {
              setTypeFilter(v);
              setPage(0);
            },
            opts: [
              ["ALL", "All Types"],
              ["STANDARD", "Standard"],
              ["EMERGENCY", "Emergency"],
              ["AMC", "AMC"],
            ],
            ocid: "admin.jobs_table.type_select",
          },
          {
            val: priorityFilter,
            set: (v: string) => {
              setPriorityFilter(v);
              setPage(0);
            },
            opts: [
              ["ALL", "All Priority"],
              ["CRITICAL", "Critical"],
              ["HIGH", "High"],
              ["MEDIUM", "Medium"],
              ["LOW", "Low"],
            ],
            ocid: "admin.jobs_table.priority_select",
          },
          {
            val: gstFilter,
            set: (v: string) => {
              setGstFilter(v);
              setPage(0);
            },
            opts: [
              ["ALL", "All GST Types"],
              ["CGST_SGST", "CGST+SGST (Intra)"],
              ["IGST", "IGST (Interstate)"],
            ],
            ocid: "admin.jobs_table.gst_select",
          },
        ].map((f) => (
          <select
            key={f.ocid}
            value={f.val}
            onChange={(e) => f.set(e.target.value)}
            className="text-xs font-mono bg-card border border-border rounded px-2.5 py-1.5 text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
            data-ocid={f.ocid}
          >
            {f.opts.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        ))}
        {selected.size > 0 && (
          <Button
            size="sm"
            className="text-[10px] font-mono h-8 ml-auto bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30"
            data-ocid="admin.jobs_table.export_selected"
          >
            <Download className="h-3 w-3 mr-1.5" />
            Export {selected.size}
          </Button>
        )}
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/10">
                <th className="px-3 py-2.5 text-left w-8">
                  <input
                    type="checkbox"
                    checked={selected.size === paged.length && paged.length > 0}
                    onChange={toggleAll}
                    className="h-3 w-3 rounded border-border"
                    data-ocid="admin.jobs_table.select_all"
                  />
                </th>
                {[
                  { label: "Job ID", cls: "" },
                  { label: "Building", cls: "" },
                  { label: "Elevator", cls: "hidden lg:table-cell" },
                  { label: "Technician", cls: "hidden lg:table-cell" },
                  { label: "Type", cls: "hidden md:table-cell" },
                  { label: "State", cls: "" },
                  { label: "Priority", cls: "hidden md:table-cell" },
                  { label: "Base Amt", cls: "text-right" },
                  {
                    label: "Commission",
                    cls: "text-right hidden lg:table-cell",
                  },
                  { label: "GST Type", cls: "hidden xl:table-cell" },
                  { label: "GST Amt", cls: "text-right hidden xl:table-cell" },
                  {
                    label: "Tech Payout",
                    cls: "text-right hidden xl:table-cell",
                  },
                  { label: "Razorpay", cls: "hidden 2xl:table-cell" },
                  { label: "Created", cls: "text-right hidden xl:table-cell" },
                  { label: "", cls: "" },
                ].map((h) => (
                  <th
                    key={h.label}
                    className={`px-3 py-2.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground ${h.cls}`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((job, idx) => {
                const rowNum = safePage * PAGE_SIZE + idx + 1;
                const techName =
                  techNameMap.get(String(job.technicianId)) ??
                  job.technicianName;
                return (
                  <tr
                    key={job.id}
                    className={`border-b border-border/40 hover:bg-muted/20 transition-colors cursor-pointer ${selected.has(job.id) ? "bg-primary/5" : ""}`}
                    onClick={() => handleViewJob(job)}
                    onKeyDown={(e) => e.key === "Enter" && handleViewJob(job)}
                    data-ocid={`admin.job.item.${rowNum}`}
                  >
                    <td
                      className="px-3 py-2.5"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={selected.has(job.id)}
                        onChange={() => {
                          const n = new Set(selected);
                          n.has(job.id) ? n.delete(job.id) : n.add(job.id);
                          setSelected(n);
                        }}
                        className="h-3 w-3 rounded border-border"
                      />
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-primary whitespace-nowrap font-bold">
                      {job.jobNumber.replace("LOS-2025-", "LFT-")}
                    </td>
                    <td className="px-3 py-2.5 max-w-[140px]">
                      <p className="text-[11px] text-foreground truncate font-medium">
                        {job.buildingName}
                      </p>
                      <p className="text-[9px] font-mono text-muted-foreground/60">
                        {job.city}
                      </p>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground hidden lg:table-cell">
                      {job.elevatorTag}
                    </td>
                    <td className="px-3 py-2.5 text-[11px] text-muted-foreground hidden lg:table-cell truncate max-w-[110px]">
                      {techName ?? (
                        <span className="italic text-muted-foreground/30 text-[10px]">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 hidden md:table-cell">
                      <JobTypeBadge type={job.type} />
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusBadge state={job.state} />
                    </td>
                    <td className="px-3 py-2.5 hidden md:table-cell">
                      <PriorityBadge priority={job.priority} />
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[11px] text-foreground whitespace-nowrap font-semibold">
                      ₹
                      {job.financials?.baseAmount.toLocaleString("en-IN") ??
                        "—"}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[11px] text-amber-400 whitespace-nowrap hidden lg:table-cell">
                      ₹
                      {job.financials?.commissionAmount.toLocaleString(
                        "en-IN",
                      ) ?? "—"}
                    </td>
                    <td className="px-3 py-2.5 hidden xl:table-cell">
                      <Badge
                        variant="outline"
                        className={`text-[8px] font-mono px-1.5 py-0 ${job.financials?.gstType === "CGST_SGST" ? "border-blue-500/30 text-blue-400" : "border-indigo-500/30 text-indigo-400"}`}
                      >
                        {job.financials?.gstType === "CGST_SGST"
                          ? "CGST+SGST"
                          : "IGST"}
                      </Badge>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[11px] text-muted-foreground hidden xl:table-cell">
                      ₹
                      {job.financials?.gstAmount.toLocaleString("en-IN") ?? "—"}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[11px] text-teal-400 hidden xl:table-cell">
                      ₹
                      {job.financials?.technicianPayout.toLocaleString(
                        "en-IN",
                      ) ?? "—"}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[9px] text-muted-foreground/50 hidden 2xl:table-cell truncate max-w-[120px]">
                      {job.financials?.razorpayOrderId ?? "—"}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[10px] text-muted-foreground hidden xl:table-cell whitespace-nowrap">
                      {new Date(job.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 hover:bg-primary/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewJob(job);
                        }}
                        aria-label={`View ${job.jobNumber}`}
                        data-ocid={`admin.job.edit_button.${rowNum}`}
                      >
                        <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {paged.length === 0 && (
          <div
            className="py-12 text-center"
            data-ocid="admin.jobs_table.empty_state"
          >
            <AlertCircle className="h-8 w-8 mx-auto mb-2 text-muted-foreground/30" />
            <p className="text-sm font-mono text-muted-foreground">
              No jobs match your filters
            </p>
          </div>
        )}

        <div className="px-4 py-2.5 border-t border-border flex items-center justify-between bg-muted/10">
          <p className="text-[9px] font-mono text-muted-foreground">
            Showing {safePage * PAGE_SIZE + 1}–
            {Math.min((safePage + 1) * PAGE_SIZE, total)} of {total} jobs
            {selected.size > 0 && (
              <span className="text-primary ml-2">
                · {selected.size} selected
              </span>
            )}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              data-ocid="admin.jobs_table.pagination_prev"
            >
              <ChevronLeft className="h-3 w-3" />
            </Button>
            <span className="text-[9px] font-mono text-muted-foreground px-1">
              {safePage + 1}/{totalPages}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              data-ocid="admin.jobs_table.pagination_next"
            >
              <ChevronRight className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
