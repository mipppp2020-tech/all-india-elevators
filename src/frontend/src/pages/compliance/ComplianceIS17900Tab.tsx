import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllElevators, useJobs } from "@/lib/useCanister";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  Filter,
  Search,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Elevator } from "../../backend";
import { ComplianceStatus } from "../../backend";
import {
  ELEVATOR_ROWS,
  IS17900_CHECKLIST,
  PASS_ITEMS,
  TOTAL_ITEMS,
} from "./complianceData";

// ─── Compliance Score Circle ──────────────────────────────────────────────────

function ComplianceScoreCircle({
  pass,
  total,
}: { pass: number; total: number }) {
  const pct = Math.round((pass / total) * 100);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32 shrink-0">
        <svg
          viewBox="0 0 128 128"
          className="w-full h-full -rotate-90"
          aria-label={`Compliance score ${pct}%`}
        >
          <title>Compliance Score {pct}%</title>
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="oklch(0.25 0.02 240)"
            strokeWidth="10"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="oklch(0.65 0.18 145)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-black text-2xl text-emerald-400">
            {pct}%
          </span>
          <span className="text-xs text-muted-foreground font-mono">PASS</span>
        </div>
      </div>
      <div className="space-y-2">
        <div>
          <p className="font-display font-bold text-3xl text-foreground">
            {pass}
            <span className="text-muted-foreground font-normal text-xl">
              /{total}
            </span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Clauses COMPLIANT
          </p>
        </div>
        <div className="flex gap-3">
          <span className="flex items-center gap-1 text-xs text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {pass} PASS
          </span>
          <span className="flex items-center gap-1 text-xs text-red-400">
            <XCircle className="h-3.5 w-3.5" />
            {total - pass} FAIL
          </span>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    COMPLIANT: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    NON_COMPLIANT: "border-red-500/30 text-red-400 bg-red-500/10",
    PENDING: "border-amber-500/30 text-amber-400 bg-amber-500/10",
    OVERDUE: "border-red-500/30 text-red-500 bg-red-500/10 animate-pulse",
    ACTIVE: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    SUSPENDED: "border-red-500/30 text-red-400 bg-red-500/10",
    EXPIRED: "border-red-500/30 text-red-400 bg-red-500/10",
  };
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[9px] font-mono px-1.5",
        map[status] ?? "border-border text-muted-foreground",
      )}
    >
      {status}
    </Badge>
  );
}

// ─── Tab Component ─────────────────────────────────────────────────────────────

// Map ComplianceStatus enum to display string
function complianceStatusLabel(status: ComplianceStatus): string {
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

export function ComplianceIS17900Tab() {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(["S1"]),
  );
  const [expandedElevator, setExpandedElevator] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [brandFilter, setBrandFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  // ── Live backend data ───────────────────────────────────────────────────────
  // Fetch all elevators across all buildings
  const { data: liveElevators = [], isLoading: elevatorsLoading } =
    useAllElevators();
  const { data: liveJobs = [] } = useJobs();

  // Elevators with non-compliant or expired status that could block job closure
  const blockingElevators = useMemo(
    () =>
      liveElevators.filter(
        (e: Elevator) =>
          e.complianceStatus === ComplianceStatus.nonCompliant ||
          e.complianceStatus === ComplianceStatus.expired,
      ),
    [liveElevators],
  );

  // Jobs that reference a blocking elevator (would be blocked from closure)
  const blockedJobCount = useMemo(
    () =>
      liveJobs.filter((j) =>
        blockingElevators.some((e) => e.id === j.elevatorId),
      ).length,
    [liveJobs, blockingElevators],
  );

  // Summary counts from live data (fallback to static counts if no live data)
  const liveTotal = liveElevators.length || 30;
  const liveCompliant =
    liveElevators.length > 0
      ? liveElevators.filter(
          (e: Elevator) => e.complianceStatus === ComplianceStatus.compliant,
        ).length
      : 21;
  const livePending =
    liveElevators.length > 0
      ? liveElevators.filter(
          (e: Elevator) =>
            e.complianceStatus === ComplianceStatus.pendingInspection,
        ).length
      : 6;
  const liveNonCompliant =
    liveElevators.length > 0
      ? liveElevators.filter(
          (e: Elevator) =>
            e.complianceStatus === ComplianceStatus.nonCompliant ||
            e.complianceStatus === ComplianceStatus.expired,
        ).length
      : 3;

  const failItems = IS17900_CHECKLIST.flatMap((s) => s.items).filter(
    (i) => i.result === "FAIL",
  );

  const brands = useMemo(
    () => Array.from(new Set(ELEVATOR_ROWS.map((r) => r.brand))),
    [],
  );

  const filteredRows = useMemo(
    () =>
      ELEVATOR_ROWS.filter((r) => {
        const statusMatch = statusFilter === "ALL" || r.status === statusFilter;
        const brandMatch = brandFilter === "ALL" || r.brand === brandFilter;
        const searchMatch =
          !search ||
          r.elevatorId.toLowerCase().includes(search.toLowerCase()) ||
          r.building.toLowerCase().includes(search.toLowerCase());
        return statusMatch && brandMatch && searchMatch;
      }),
    [statusFilter, brandFilter, search],
  );

  function toggleSection(id: string) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* BIS Mandatory Banner */}
      <div
        className="rounded-lg border border-amber-500/30 bg-amber-500/8 px-4 py-3 flex items-center gap-3"
        data-ocid="is17900.bis_banner"
      >
        <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
        <p className="text-sm text-amber-300 font-semibold">
          BIS Mandatory since Dec 2025 — IS 17900:2025 certification required
          for all passenger and freight lifts.{" "}
          <span className="font-mono text-amber-400">
            {liveNonCompliant} elevators require action.
          </span>
        </p>
      </div>

      {/* IS 17900 Enforcement Gate — blocking items */}
      {(blockingElevators.length > 0 || failItems.length > 0) && (
        <div
          className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-3"
          data-ocid="is17900.enforcement_gate"
        >
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-400 shrink-0" />
            <p className="font-display font-bold text-sm text-red-400">
              IS 17900 Enforcement Gate — Job Closure Blocked
            </p>
          </div>
          <p className="text-xs text-red-300/80">
            The following elevators have incomplete mandatory IS 17900:2025
            checklist items. Jobs on these elevators{" "}
            <strong className="text-red-300">cannot be closed</strong> until all
            mandatory clauses pass.
            {blockedJobCount > 0 && (
              <span className="ml-1 font-semibold text-red-300">
                {blockedJobCount} job{blockedJobCount > 1 ? "s" : ""} currently
                blocked.
              </span>
            )}
          </p>
          {/* Live blocking elevators from backend */}
          {blockingElevators.map((elev: Elevator) => (
            <div
              key={String(elev.id)}
              className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2.5"
            >
              <XCircle className="h-4 w-4 text-red-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-red-200 font-mono">
                  ELV-{String(elev.id).padStart(3, "0")} · {elev.manufacturer}{" "}
                  {elev.model}
                </p>
                <p className="text-xs text-red-300/70 mt-0.5">
                  Status: {complianceStatusLabel(elev.complianceStatus)} ·
                  Serial: {elev.serialNumber}
                </p>
              </div>
              <Badge
                variant="outline"
                className="border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono shrink-0"
              >
                BLOCKS CLOSURE
              </Badge>
            </div>
          ))}
          {/* Static checklist FAIL items (from IS17900 inspection data) */}
          {failItems.length > 0 && (
            <div className="mt-2">
              <p className="text-xs font-semibold text-red-300 mb-2">
                Specific Failing Clauses (IS 17900:2025):
              </p>
              {failItems.map((item) => (
                <div
                  key={item.clause}
                  className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2 mb-1.5"
                >
                  <span className="font-mono text-xs text-red-300 shrink-0 mt-0.5 w-16">
                    {item.clause}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-red-200">
                      {item.description}
                    </p>
                    <p className="text-xs text-red-300/70 mt-0.5">
                      {item.requirement}
                    </p>
                    {item.remarks && (
                      <p className="text-xs text-red-400 mt-1 italic">
                        Note: {item.remarks}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <Badge
                      variant="outline"
                      className="border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono"
                    >
                      FAIL
                    </Badge>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Inspector: {item.inspector}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Summary stats — live from backend */}
      <div
        className="grid grid-cols-2 sm:grid-cols-5 gap-3"
        data-ocid="is17900.summary_stats"
      >
        {elevatorsLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))
          : [
              {
                label: "Total Elevators",
                value: String(liveTotal),
                cls: "border-border bg-card",
              },
              {
                label: "Compliant",
                value: String(liveCompliant),
                cls: "border-emerald-500/30 bg-emerald-500/5",
              },
              {
                label: "Pending Audit",
                value: String(livePending),
                cls: "border-amber-500/30 bg-amber-500/5",
              },
              {
                label: "Non-Compliant",
                value: String(liveNonCompliant),
                cls: "border-red-500/30 bg-red-500/5",
              },
              {
                label: "Next BIS Deadline",
                value: "Dec 2025",
                cls: "border-primary/30 bg-primary/5",
              },
            ].map((s) => (
              <div
                key={s.label}
                className={cn("rounded-lg border p-3 text-center", s.cls)}
              >
                <p className="font-display font-bold text-xl text-foreground">
                  {s.value}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {s.label}
                </p>
              </div>
            ))}
      </div>

      {/* Elevator Table with Filters */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="is17900.elevator_table"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              Elevator IS 17900:2025 Status
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {filteredRows.length} of {ELEVATOR_ROWS.length} elevators · Click
              row to expand checklist
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search elevator / building..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="is17900.search_input"
                className="h-7 pl-8 pr-3 rounded border border-input bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-52"
              />
            </div>
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            {(
              [
                "ALL",
                "COMPLIANT",
                "NON_COMPLIANT",
                "PENDING",
                "OVERDUE",
              ] as const
            ).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                data-ocid={`is17900.filter.${s.toLowerCase()}`}
                className={cn(
                  "rounded px-2 py-1 text-[10px] font-semibold transition-colors",
                  statusFilter === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
              >
                {s === "ALL" ? "All" : s.replace("_", " ")}
              </button>
            ))}
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              data-ocid="is17900.brand_select"
              className="h-7 rounded border border-input bg-background text-[10px] text-foreground px-2 focus:outline-none"
            >
              <option value="ALL">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[1000px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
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
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => (
                <>
                  <tr
                    key={row.id}
                    className={cn(
                      "border-b border-border/50 hover:bg-muted/10 transition-colors cursor-pointer",
                      row.status === "NON_COMPLIANT" && "bg-red-900/5",
                      row.status === "OVERDUE" && "bg-red-900/8",
                      expandedElevator === row.id && "bg-muted/20",
                    )}
                    onClick={() =>
                      setExpandedElevator(
                        expandedElevator === row.id ? null : row.id,
                      )
                    }
                    onKeyDown={(e) =>
                      (e.key === "Enter" || e.key === " ") &&
                      setExpandedElevator(
                        expandedElevator === row.id ? null : row.id,
                      )
                    }
                    data-ocid={`is17900.elevator_row.${idx + 1}`}
                  >
                    <td className="px-3 py-2.5">
                      {expandedElevator === row.id ? (
                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-primary font-semibold whitespace-nowrap">
                      {row.elevatorId}
                    </td>
                    <td className="px-3 py-2.5 text-foreground max-w-[140px]">
                      <span className="line-clamp-1">{row.building}</span>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground">
                      {row.brand}
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-muted-foreground whitespace-nowrap">
                      {row.lastInspection}
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2.5 font-mono text-[10px] whitespace-nowrap",
                        row.nextDue === "Overdue" ||
                          row.nextDue === "Schedule now"
                          ? "text-red-400 font-semibold"
                          : "text-muted-foreground",
                      )}
                    >
                      {row.nextDue}
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-2.5">
                      {row.compliancePct > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 rounded-full bg-border overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full",
                                row.compliancePct >= 90
                                  ? "bg-emerald-500"
                                  : row.compliancePct >= 70
                                    ? "bg-amber-500"
                                    : "bg-red-500",
                              )}
                              style={{ width: `${row.compliancePct}%` }}
                            />
                          </div>
                          <span
                            className={cn(
                              "font-mono text-[10px] font-semibold",
                              row.compliancePct >= 90
                                ? "text-emerald-400"
                                : row.compliancePct >= 70
                                  ? "text-amber-400"
                                  : "text-red-400",
                            )}
                          >
                            {row.compliancePct}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground font-mono text-[10px]">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusBadge status={row.bisLicense} />
                    </td>
                    <td className="px-3 py-2.5">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 text-[10px] px-2 gap-1"
                        onClick={(e) => e.stopPropagation()}
                        data-ocid={`is17900.download_cert.${idx + 1}`}
                      >
                        <Download className="h-3 w-3" /> Report
                      </Button>
                    </td>
                  </tr>
                  {expandedElevator === row.id && (
                    <tr
                      key={`${row.id}-checklist`}
                      className="border-b border-border bg-muted/5"
                    >
                      <td colSpan={11} className="px-0 py-0">
                        <div
                          className="p-4 space-y-3"
                          data-ocid={`is17900.elevator_checklist.${idx + 1}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-display font-bold text-sm text-foreground">
                              IS 17900:2025 Full Checklist — {row.elevatorId}
                            </p>
                            <p className="text-xs text-muted-foreground font-mono">
                              {row.certNo}
                            </p>
                          </div>
                          {IS17900_CHECKLIST.map((section) => (
                            <div
                              key={section.id}
                              className="rounded-lg border border-border overflow-hidden"
                            >
                              <div className="bg-muted/30 px-3 py-2 flex items-center justify-between">
                                <div>
                                  <span className="font-display font-semibold text-xs text-foreground">
                                    {section.title}
                                  </span>
                                  <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                                    {section.standardRef}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-mono text-emerald-400">
                                    {
                                      section.items.filter(
                                        (i) => i.result === "PASS",
                                      ).length
                                    }
                                    /{section.items.length} PASS
                                  </span>
                                  {section.items.some(
                                    (i) => i.result === "FAIL",
                                  ) && (
                                    <Badge
                                      variant="outline"
                                      className="border-red-500/30 text-red-400 bg-red-500/10 text-[9px] font-mono px-1"
                                    >
                                      {
                                        section.items.filter(
                                          (i) => i.result === "FAIL",
                                        ).length
                                      }{" "}
                                      FAIL
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <table className="w-full text-xs">
                                <thead>
                                  <tr className="border-b border-border bg-muted/10">
                                    {[
                                      "Clause Ref",
                                      "Requirement Description",
                                      "Result",
                                      "Inspector",
                                      "Date",
                                      "Remarks",
                                    ].map((h) => (
                                      <th
                                        key={h}
                                        className="px-3 py-1.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                                      >
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {section.items.map((item) => (
                                    <tr
                                      key={item.clause}
                                      className={cn(
                                        "border-b border-border/40 last:border-0 hover:bg-muted/10",
                                        item.result === "FAIL" &&
                                          "bg-red-900/10",
                                      )}
                                    >
                                      <td className="px-3 py-2 font-mono text-[10px] text-primary font-semibold whitespace-nowrap">
                                        {item.clause}
                                      </td>
                                      <td className="px-3 py-2 text-foreground max-w-[200px]">
                                        <p className="font-semibold text-[11px]">
                                          {item.description}
                                        </p>
                                        <p className="text-muted-foreground text-[10px] mt-0.5">
                                          {item.requirement}
                                        </p>
                                      </td>
                                      <td className="px-3 py-2">
                                        {item.result === "PASS" ? (
                                          <span className="flex items-center gap-1 text-emerald-400 font-mono font-semibold text-[10px]">
                                            <CheckCircle2 className="h-3 w-3" />
                                            PASS
                                          </span>
                                        ) : item.result === "FAIL" ? (
                                          <span className="flex items-center gap-1 text-red-400 font-mono font-semibold text-[10px]">
                                            <XCircle className="h-3 w-3" />
                                            FAIL
                                          </span>
                                        ) : (
                                          <span className="text-muted-foreground font-mono text-[10px]">
                                            N/A
                                          </span>
                                        )}
                                      </td>
                                      <td className="px-3 py-2 font-mono font-bold text-[10px] text-foreground">
                                        {item.inspector}
                                      </td>
                                      <td className="px-3 py-2 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                                        {item.inspectionDate}
                                      </td>
                                      <td className="px-3 py-2 text-[10px] text-muted-foreground max-w-[180px]">
                                        <span
                                          className={cn(
                                            "line-clamp-2",
                                            item.result === "FAIL" &&
                                              "text-red-300",
                                          )}
                                        >
                                          {item.remarks ?? "—"}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ))}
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

      {/* Score + Certificate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Overall Compliance Score
          </p>
          <ComplianceScoreCircle pass={PASS_ITEMS} total={TOTAL_ITEMS} />
        </div>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
            <Award className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-sm text-foreground">
              IS 17900:2025 Certificate
            </p>
            <p className="font-mono text-xs text-primary mt-0.5">
              BIS/2024/MH/4821
            </p>
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>
                Valid until:{" "}
                <strong className="text-amber-400">15 Dec 2025</strong>
              </span>
              <span>Issued by: Maharashtra Technical Inspectorate</span>
              <span>Inspector: Pradeep Kumar (PK)</span>
              <span>GSTIN: 27AAACL5966A1ZP</span>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="shrink-0 gap-1.5 text-xs h-8"
            data-ocid="is17900.download_cert_button"
          >
            <Download className="h-3.5 w-3.5" /> PDF
          </Button>
        </div>
      </div>

      {/* FAIL items summary */}
      {failItems.length > 0 && (
        <div
          className="rounded-xl border border-red-500/25 bg-red-500/5 p-4 space-y-2"
          data-ocid="is17900.fail_summary"
        >
          <div className="flex items-center gap-2">
            <XCircle className="h-4 w-4 text-red-400 shrink-0" />
            <p className="font-display font-semibold text-sm text-red-400">
              {failItems.length} Non-Compliant Items — Immediate Action Required
            </p>
          </div>
          {failItems.map((item) => (
            <div
              key={item.clause}
              className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2.5"
            >
              <span className="font-mono text-xs text-red-300 shrink-0 mt-0.5 w-16">
                {item.clause}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-red-200">
                  {item.description}
                </p>
                <p className="text-xs text-red-300/70 mt-0.5">
                  {item.requirement}
                </p>
                {item.remarks && (
                  <p className="text-xs text-red-400 mt-1 italic">
                    Note: {item.remarks}
                  </p>
                )}
              </div>
              <div className="text-right shrink-0">
                <Badge
                  variant="outline"
                  className="border-red-500/30 text-red-400 bg-red-500/10 text-[10px] font-mono"
                >
                  FAIL
                </Badge>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Inspector: {item.inspector}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 7-Section Checklist Accordion */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="is17900.checklist_accordion"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              IS 17900:2025 — Full Inspection Checklist (Sections A–G)
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {TOTAL_ITEMS} requirements across 7 sections · BIS mandatory from
              Dec 2025
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-emerald-400">
              {PASS_ITEMS} PASS
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs font-mono text-red-400">
              {TOTAL_ITEMS - PASS_ITEMS} FAIL
            </span>
          </div>
        </div>
        {IS17900_CHECKLIST.map((section) => {
          const isOpen = openSections.has(section.id);
          const failCount = section.items.filter(
            (i) => i.result === "FAIL",
          ).length;
          const passCount = section.items.filter(
            (i) => i.result === "PASS",
          ).length;
          return (
            <div
              key={section.id}
              className="border-b border-border last:border-0"
              data-ocid={`is17900.section.${section.id}`}
            >
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className={cn(
                  "w-full px-4 py-3 flex items-center gap-3 text-left transition-colors hover:bg-muted/20",
                  failCount > 0 && "bg-red-900/5",
                )}
              >
                {isOpen ? (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <span className="font-mono text-xs text-muted-foreground w-5 shrink-0">
                  {section.id}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-sm text-foreground">
                    {section.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                    {section.standardRef}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-1.5 w-20 rounded-full bg-border overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        failCount > 0 ? "bg-amber-500" : "bg-emerald-500",
                      )}
                      style={{
                        width: `${(passCount / section.items.length) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono text-emerald-400">
                    {passCount}/{section.items.length}
                  </span>
                  {failCount > 0 && (
                    <Badge
                      variant="outline"
                      className="border-red-500/30 text-red-400 bg-red-500/10 text-[9px] font-mono px-1.5"
                    >
                      {failCount} FAIL
                    </Badge>
                  )}
                </div>
              </button>
              {isOpen && (
                <div className="border-t border-border">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border bg-muted/20">
                        {[
                          "Clause",
                          "Description",
                          "Requirement",
                          "Date",
                          "Result",
                          "Inspector",
                          "Remarks",
                        ].map((h) => (
                          <th
                            key={h}
                            className={cn(
                              "px-4 py-2 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground",
                              h === "Description" || h === "Requirement"
                                ? "min-w-[160px]"
                                : "",
                            )}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.items.map((item) => (
                        <tr
                          key={item.clause}
                          className={cn(
                            "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                            item.result === "FAIL" && "bg-red-900/10",
                          )}
                        >
                          <td className="px-4 py-2.5 font-mono font-semibold text-primary whitespace-nowrap">
                            {item.clause}
                          </td>
                          <td className="px-4 py-2.5 text-foreground">
                            {item.description}
                          </td>
                          <td className="px-4 py-2.5 text-muted-foreground max-w-[200px]">
                            {item.requirement}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap">
                            {item.inspectionDate}
                          </td>
                          <td className="px-4 py-2.5">
                            {item.result === "PASS" ? (
                              <span className="flex items-center gap-1 text-emerald-400 font-mono font-semibold">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                PASS
                              </span>
                            ) : item.result === "FAIL" ? (
                              <span className="flex items-center gap-1 text-red-400 font-mono font-semibold">
                                <XCircle className="h-3.5 w-3.5" />
                                FAIL
                              </span>
                            ) : (
                              <span className="text-muted-foreground font-mono">
                                N/A
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2.5 font-mono font-bold text-foreground">
                            {item.inspector}
                          </td>
                          <td className="px-4 py-2.5 text-[10px] text-muted-foreground max-w-[160px]">
                            <span
                              className={cn(
                                "line-clamp-2",
                                item.result === "FAIL" && "text-red-300",
                              )}
                            >
                              {item.remarks ?? "—"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
