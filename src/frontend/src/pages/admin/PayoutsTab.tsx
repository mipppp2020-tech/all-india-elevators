import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { jobs, payoutRecords, technicians } from "@/data/mockData";
import { useJobs, usePayoutSummary, useTechnicians } from "@/lib/useCanister";
import type { PayoutRecord } from "@/types";
import { JobType } from "@/types";
import {
  AlertCircle,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  DollarSign,
  Filter,
  RefreshCw,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// Summary computed from live data or mock fallback
function computePayoutSummary(records: PayoutRecord[]) {
  const totalPending = records
    .filter((p) => p.status === "PENDING")
    .reduce((s, p) => s + p.netPayout, 0);
  const pendingTechs = new Set(
    records.filter((p) => p.status === "PENDING").map((p) => p.technicianId),
  ).size;
  const paidThisMonth = records
    .filter((p) => p.status === "PAID")
    .reduce((s, p) => s + p.netPayout, 0);
  const failedAmount = records
    .filter((p) => p.status === "FAILED")
    .reduce((s, p) => s + p.netPayout, 0);
  const failedCount = records.filter((p) => p.status === "FAILED").length;
  return {
    totalPending,
    pendingTechs,
    paidThisMonth,
    failedAmount,
    failedCount,
  };
}

function PayoutStatusBadge({ status }: { status: PayoutRecord["status"] }) {
  const map: Record<PayoutRecord["status"], { cls: string; label: string }> = {
    PENDING: {
      cls: "border-amber-500/30 text-amber-400 bg-amber-500/10",
      label: "PENDING",
    },
    PROCESSING: {
      cls: "border-blue-500/30 text-blue-400 bg-blue-500/10",
      label: "PROCESSING",
    },
    PAID: {
      cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
      label: "PAID",
    },
    FAILED: {
      cls: "border-red-500/30 text-red-400 bg-red-500/10",
      label: "FAILED",
    },
  };
  const m = map[status];
  return (
    <Badge
      variant="outline"
      className={`text-[9px] font-mono px-1.5 py-0 ${m.cls} flex items-center gap-1`}
    >
      {status === "PAID" && <CheckCircle className="h-2.5 w-2.5" />}
      {status === "FAILED" && <XCircle className="h-2.5 w-2.5" />}
      {status === "PENDING" && <Clock className="h-2.5 w-2.5" />}
      {m.label}
    </Badge>
  );
}

// Commission breakdown row (expandable)
function CommissionBreakdown({ payout }: { payout: PayoutRecord }) {
  const tech = technicians.find((t) => t.id === payout.technicianId);
  const techJobs = jobs.filter((j) => j.technicianId === payout.technicianId);
  const stdJobs = techJobs.filter((j) => j.type === JobType.STANDARD);
  const emgJobs = techJobs.filter((j) => j.type === JobType.EMERGENCY);
  const amcJobs = techJobs.filter((j) => j.type === JobType.AMC);

  const stdBase = stdJobs.reduce((s, j) => s + j.financials.baseAmount, 0);
  const emgBase = emgJobs.reduce((s, j) => s + j.financials.baseAmount, 0);
  const amcBase = amcJobs.reduce((s, j) => s + j.financials.baseAmount, 0);

  const tds = Math.round(payout.commissionDeducted * 0.02);

  return (
    <tr className="bg-muted/10">
      <td />
      <td colSpan={10} className="px-4 py-3">
        <div className="space-y-2">
          <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest font-bold mb-2">
            Commission Breakdown — {payout.technicianName}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              {
                type: "Standard",
                count: stdJobs.length,
                base: stdBase,
                rate: 0.85,
                color: "border-border",
              },
              {
                type: "Emergency",
                count: emgJobs.length,
                base: emgBase,
                rate: 0.82,
                color: "border-red-500/20",
              },
              {
                type: "AMC",
                count: amcJobs.length,
                base: amcBase,
                rate: 0.88,
                color: "border-amber-500/20",
              },
            ].map((row) => (
              <div
                key={row.type}
                className={`p-2 rounded border ${row.color} bg-muted/10 font-mono text-[10px]`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-muted-foreground/60 uppercase text-[9px]">
                    {row.type}
                  </span>
                  <span className="text-muted-foreground">
                    {row.count} jobs
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground/60">
                    Base × {(row.rate * 100).toFixed(0)}%
                  </span>
                  <span className="text-foreground font-semibold">
                    ₹{Math.round(row.base * row.rate).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-[10px] font-mono pt-1.5 border-t border-border/40">
            <div>
              <span className="text-muted-foreground/60">TDS @ 2%: </span>
              <span className="text-amber-400">
                -₹{tds.toLocaleString("en-IN")}
              </span>
              {tech?.certificationStatus === "ACTIVE" && (
                <span className="text-muted-foreground/40 ml-1">
                  (registered)
                </span>
              )}
            </div>
            <div>
              <span className="text-muted-foreground/60">Net: </span>
              <span className="text-teal-400 font-bold">
                ₹{payout.netPayout.toLocaleString("en-IN")}
              </span>
            </div>
            {payout.razorpayPayoutId && (
              <div>
                <span className="text-muted-foreground/60">Razorpay: </span>
                <span className="text-blue-400">{payout.razorpayPayoutId}</span>
              </div>
            )}
          </div>
        </div>
      </td>
    </tr>
  );
}

// ─── Live payout summary panel from backend ───────────────────────────────────
function LivePayoutSummaryPanel() {
  const { data: liveJobs } = useJobs();
  const { data: liveTechnicians } = useTechnicians();

  // Backend Technician.id is bigint; pick first tech id for summary if available
  const firstTechId: bigint | null =
    liveTechnicians && liveTechnicians.length > 0
      ? (liveTechnicians[0].id as unknown as bigint)
      : null;
  const { data: payoutSummaryData } = usePayoutSummary(firstTechId);

  if (payoutSummaryData) {
    return (
      <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
        <p className="text-[9px] font-mono text-emerald-400/80 uppercase tracking-widest font-bold mb-1.5 flex items-center gap-2">
          <TrendingUp className="h-3 w-3" />
          Live Backend Payout Summary
        </p>
        <div className="grid grid-cols-3 gap-3 text-[10px] font-mono">
          <div>
            <p className="text-muted-foreground/60">Pending</p>
            <p className="text-amber-400 font-bold">
              ₹
              {(Number(payoutSummaryData.pendingPaise) / 100).toLocaleString(
                "en-IN",
              )}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Available</p>
            <p className="text-emerald-400 font-bold">
              ₹
              {(Number(payoutSummaryData.availablePaise) / 100).toLocaleString(
                "en-IN",
              )}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Total</p>
            <p className="text-foreground font-bold">
              ₹
              {(Number(payoutSummaryData.totalPaise) / 100).toLocaleString(
                "en-IN",
              )}
            </p>
          </div>
        </div>
        <p className="text-[9px] font-mono text-muted-foreground/40 mt-1">
          {liveJobs?.length ?? 0} jobs loaded · {liveTechnicians?.length ?? 0}{" "}
          technicians
        </p>
      </div>
    );
  }
  return null;
}

export default function PayoutsTab() {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [techFilter, setTechFilter] = useState("ALL");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  // Use mock payout records (no direct listPaymentRecords for all-techs endpoint in backend)
  const sourceRecords = payoutRecords;

  const PAYOUT_SUMMARY = computePayoutSummary(sourceRecords);

  const filtered = sourceRecords.filter((p) => {
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    const matchTech = techFilter === "ALL" || p.technicianName === techFilter;
    return matchStatus && matchTech;
  });

  const paidRecords = sourceRecords.filter((p) => p.status === "PAID");

  const selectedTotal = filtered
    .filter((p) => selected.has(p.id))
    .reduce((s, p) => s + p.netPayout, 0);

  const standardJobs = jobs.filter((j) => j.type === JobType.STANDARD).length;
  const emergencyJobs = jobs.filter((j) => j.type === JobType.EMERGENCY).length;
  const amcJobs = jobs.filter((j) => j.type === JobType.AMC).length;

  const uniqueTechs = Array.from(
    new Set(sourceRecords.map((p) => p.technicianName)),
  );

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((p) => p.id)));
  };

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      data-ocid="admin.payouts_tab"
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20">
          <CreditCard className="h-4 w-4 text-teal-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-display font-bold text-foreground">
            Technician Payout Management
          </p>
          <p className="text-[10px] font-mono text-muted-foreground">
            Razorpay split payouts · Commission deduction · TDS @ 2%
            (registered) · GST compliance
          </p>
        </div>
      </div>

      {/* Live backend payout summary (if available) */}
      <LivePayoutSummaryPanel />

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <Card className="p-3 border bg-amber-500/10 border-amber-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-xl font-display font-bold text-amber-400">
                ₹{(PAYOUT_SUMMARY.totalPending / 1000).toFixed(1)}K
              </p>
              <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide">
                Total Pending Payouts
              </p>
            </div>
          </div>
          <p className="text-[9px] font-mono text-muted-foreground/60">
            {PAYOUT_SUMMARY.pendingTechs} technicians awaiting payment
          </p>
        </Card>

        <Card className="p-3 border bg-emerald-500/10 border-emerald-500/20">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xl font-display font-bold text-emerald-400">
                ₹{(PAYOUT_SUMMARY.paidThisMonth / 100000).toFixed(2)}L
              </p>
              <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide">
                Paid This Month
              </p>
            </div>
          </div>
          <p className="text-[9px] font-mono text-muted-foreground/60">
            {paidRecords.length} transactions settled via Razorpay
          </p>
        </Card>

        <Card className="p-3 border bg-red-500/10 border-red-500/20">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="h-4 w-4 text-red-400 shrink-0" />
            <div>
              <p className="text-xl font-display font-bold text-red-400">
                ₹{(PAYOUT_SUMMARY.failedAmount / 1000).toFixed(1)}K
              </p>
              <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide">
                Failed Payouts
              </p>
            </div>
          </div>
          <p className="text-[9px] font-mono text-muted-foreground/60">
            {PAYOUT_SUMMARY.failedCount} failed transactions — retry pending
          </p>
        </Card>
      </div>

      {/* Commission breakdown by type */}
      <Card className="p-3 bg-card border-border mb-4">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest font-bold mb-3">
          Commission Structure by Job Type
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              type: "Standard",
              commission: "15%",
              techCut: "85%",
              count: standardJobs,
              color: "text-foreground",
              border: "border-border bg-muted/10",
            },
            {
              type: "Emergency",
              commission: "18%",
              techCut: "82%",
              count: emergencyJobs,
              color: "text-red-400",
              border: "border-red-500/20 bg-red-500/5",
            },
            {
              type: "AMC",
              commission: "12%",
              techCut: "88%",
              count: amcJobs,
              color: "text-amber-400",
              border: "border-amber-500/20 bg-amber-500/5",
            },
          ].map((item) => (
            <div
              key={item.type}
              className={`p-2.5 rounded-lg border ${item.border} text-center`}
            >
              <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide">
                {item.type}
              </p>
              <p
                className={`text-xl font-display font-bold ${item.color} mt-0.5`}
              >
                {item.commission}
              </p>
              <p className="text-[9px] font-mono text-muted-foreground/60">
                Platform
              </p>
              <p className="text-[10px] font-mono text-teal-400 font-bold mt-1">
                {item.techCut} tech
              </p>
              <p className="text-[9px] font-mono text-muted-foreground/40">
                {item.count} jobs
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/40 text-[9px] font-mono text-muted-foreground/60">
          <span>
            TDS @ 2% deducted for registered technicians (PAN verified)
          </span>
          <Badge
            variant="outline"
            className="border-teal-500/30 text-teal-400 text-[8px] font-mono"
          >
            GST-COMPLIANT
          </Badge>
        </div>
      </Card>

      {/* Filters + bulk action */}
      <div className="flex flex-wrap gap-2 mb-3 items-center">
        <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs font-mono bg-card border border-border rounded px-2.5 py-1.5 text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
          data-ocid="admin.payouts.status_select"
        >
          {[
            ["ALL", "All Statuses"],
            ["PENDING", "Pending"],
            ["PROCESSING", "Processing"],
            ["PAID", "Paid"],
            ["FAILED", "Failed"],
          ].map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
        <select
          value={techFilter}
          onChange={(e) => setTechFilter(e.target.value)}
          className="text-xs font-mono bg-card border border-border rounded px-2.5 py-1.5 text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
          data-ocid="admin.payouts.technician_select"
        >
          <option value="ALL">All Technicians</option>
          {uniqueTechs.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <div className="ml-auto flex items-center gap-2">
          {selected.size > 0 && (
            <>
              <p className="text-[10px] font-mono text-teal-400">
                {selected.size} selected · ₹
                {selectedTotal.toLocaleString("en-IN")} queued
              </p>
              <Button
                size="sm"
                className="text-[10px] font-mono h-8 bg-teal-500/20 border border-teal-500/40 text-teal-400 hover:bg-teal-500/30"
                data-ocid="admin.payouts.process_button"
              >
                <CreditCard className="h-3 w-3 mr-1.5" />
                Process {selected.size} Payouts
              </Button>
            </>
          )}
          <Button
            size="sm"
            className="text-[10px] font-mono h-8 bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30"
            data-ocid="admin.payouts.pay_all_pending"
          >
            <DollarSign className="h-3 w-3 mr-1.5" />
            Pay All Pending
          </Button>
        </div>
      </div>

      {/* Payout table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/10">
                <th className="px-3 py-2.5 w-8">
                  <input
                    type="checkbox"
                    checked={
                      selected.size === filtered.length && filtered.length > 0
                    }
                    onChange={toggleAll}
                    className="h-3 w-3 rounded border-border"
                    data-ocid="admin.payouts.select_all"
                  />
                </th>
                <th className="px-2 py-2.5 w-6" />
                {[
                  { label: "Technician", cls: "" },
                  { label: "Job ID", cls: "" },
                  { label: "Gross Amt", cls: "text-right" },
                  {
                    label: "Commission",
                    cls: "text-right hidden md:table-cell",
                  },
                  { label: "Rate", cls: "text-center hidden md:table-cell" },
                  {
                    label: "GST on Comm",
                    cls: "text-right hidden lg:table-cell",
                  },
                  {
                    label: "TDS @ 2%",
                    cls: "text-right hidden lg:table-cell",
                  },
                  { label: "Net Payout", cls: "text-right" },
                  { label: "Razorpay ID", cls: "hidden xl:table-cell" },
                  { label: "Status", cls: "" },
                  { label: "Paid At", cls: "hidden lg:table-cell" },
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
              {filtered.map((payout, idx) => {
                const tds = Math.round(payout.commissionDeducted * 0.02);
                const isExpanded = expanded.has(payout.id);
                return (
                  <>
                    <tr
                      key={payout.id}
                      className={`border-b border-border/40 hover:bg-muted/10 transition-colors ${selected.has(payout.id) ? "bg-primary/5" : ""} ${payout.status === "FAILED" ? "bg-red-500/5" : ""}`}
                      data-ocid={`admin.payout.item.${idx + 1}`}
                    >
                      <td className="px-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={selected.has(payout.id)}
                          onChange={() => {
                            const n = new Set(selected);
                            n.has(payout.id)
                              ? n.delete(payout.id)
                              : n.add(payout.id);
                            setSelected(n);
                          }}
                          className="h-3 w-3 rounded border-border"
                        />
                      </td>
                      <td className="px-2 py-2.5">
                        <button
                          type="button"
                          onClick={() => toggleExpand(payout.id)}
                          className="text-muted-foreground/50 hover:text-foreground transition-colors"
                          aria-label="Expand breakdown"
                          data-ocid={`admin.payout.expand.${idx + 1}`}
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-3 w-3" />
                          ) : (
                            <ChevronRight className="h-3 w-3" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5">
                        <p className="text-[11px] text-foreground font-semibold">
                          {payout.technicianName}
                        </p>
                        <p className="text-[9px] font-mono text-muted-foreground/50">
                          {payout.technicianId}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[10px] text-primary font-bold whitespace-nowrap">
                        {payout.jobNumber.replace("LOS-2025-", "LFT-")}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] text-foreground font-semibold">
                        ₹{payout.grossAmount.toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] text-amber-400 hidden md:table-cell">
                        ₹{payout.commissionDeducted.toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono text-[10px] text-muted-foreground hidden md:table-cell">
                        {(payout.commissionRate * 100).toFixed(0)}%
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] text-muted-foreground hidden lg:table-cell">
                        ₹{payout.gstOnCommission.toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] text-orange-400 hidden lg:table-cell">
                        ₹{tds.toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] text-teal-400 font-bold">
                        ₹{payout.netPayout.toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[9px] text-muted-foreground/50 hidden xl:table-cell truncate max-w-[140px]">
                        {payout.razorpayPayoutId || (
                          <span className="italic text-muted-foreground/30">
                            —
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        <PayoutStatusBadge status={payout.status} />
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap hidden lg:table-cell">
                        {payout.paidAt ? (
                          new Date(payout.paidAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                          })
                        ) : (
                          <span className="text-muted-foreground/30">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {(payout.status === "PENDING" ||
                          payout.status === "FAILED") && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className={`h-6 px-2 text-[9px] font-mono ${payout.status === "FAILED" ? "text-red-400 hover:text-red-300" : "text-teal-400 hover:text-teal-300"}`}
                            data-ocid={`admin.payout.${payout.status === "FAILED" ? "retry" : "pay"}_button.${idx + 1}`}
                          >
                            {payout.status === "FAILED" ? (
                              <>
                                <RefreshCw className="h-2.5 w-2.5 mr-1" />
                                Retry
                              </>
                            ) : (
                              <>
                                <CreditCard className="h-2.5 w-2.5 mr-1" />
                                Pay
                              </>
                            )}
                          </Button>
                        )}
                      </td>
                    </tr>
                    {isExpanded && (
                      <CommissionBreakdown
                        key={`exp-${payout.id}`}
                        payout={payout}
                      />
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div
            className="py-10 text-center"
            data-ocid="admin.payouts.empty_state"
          >
            <AlertCircle className="h-8 w-8 mx-auto mb-2 text-muted-foreground/20" />
            <p className="text-sm font-mono text-muted-foreground">
              No payouts match your filters
            </p>
          </div>
        )}

        <div className="px-4 py-2.5 border-t border-border flex items-center justify-between bg-muted/10 flex-wrap gap-2">
          <p className="text-[9px] font-mono text-muted-foreground">
            {filtered.length} payouts shown
            {selected.size > 0 && (
              <span className="text-primary ml-2">
                · {selected.size} selected · ₹
                {selectedTotal.toLocaleString("en-IN")} queued
              </span>
            )}
          </p>
          <p className="text-[9px] font-mono text-muted-foreground/50">
            Razorpay Split Payout · Instant bank transfer · TDS @ 2%
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
