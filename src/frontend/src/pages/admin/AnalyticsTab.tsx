import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  buildings as mockBuildings,
  jobs as mockJobs,
  technicians as mockTechnicians,
} from "@/data/mockData";
import { useJobs, useTechnicians } from "@/lib/useCanister";
import { cn } from "@/lib/utils";
import { JobState, JobType } from "@/types";
import {
  Briefcase,
  CheckCircle2,
  DollarSign,
  Download,
  Filter,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps,
  XAxis,
  YAxis,
} from "recharts";

// ─── Color Palette (OKLCH tokens expressed as CSS hex equivalents for Recharts) ─
const CHART_AMBER = "oklch(0.72 0.16 55)";
const CHART_GREEN = "oklch(0.65 0.18 150)";
const CHART_PURPLE = "oklch(0.55 0.14 310)";
const CHART_BLUE = "oklch(0.55 0.14 260)";
const CHART_RED = "oklch(0.55 0.22 25)";
// Recharts needs actual CSS color strings; map to approximate computed values for demo
const C_AMBER = "#d97706";
const C_GREEN = "#16a34a";
const C_PURPLE = "#7c3aed";
const C_BLUE = "#2563eb";
const C_RED = "#dc2626";
const C_TEAL = "#0891b2";
// suppress unused variable warnings for OKLCH token constants
void CHART_AMBER;
void CHART_GREEN;
void CHART_PURPLE;
void CHART_BLUE;
void CHART_RED;

const BUILDING_COLORS = [C_AMBER, C_GREEN, C_PURPLE, C_BLUE, C_RED, C_TEAL];

// ─── Types ───────────────────────────────────────────────────────────────────
type TimeRange = "7d" | "30d" | "90d" | "12m";

interface FilterState {
  timeRange: TimeRange;
  buildingIds: string[]; // empty = all
}

// ─── Time Range helpers ───────────────────────────────────────────────────────
function cutoffDate(range: TimeRange): Date {
  const now = new Date("2025-12-14T12:00:00Z");
  switch (range) {
    case "7d":
      return new Date(now.getTime() - 7 * 86400000);
    case "30d":
      return new Date(now.getTime() - 30 * 86400000);
    case "90d":
      return new Date(now.getTime() - 90 * 86400000);
    case "12m":
      return new Date(now.getTime() - 365 * 86400000);
  }
}

function isWithinRange(dateStr: string | null, range: TimeRange): boolean {
  if (!dateStr) return false;
  return new Date(dateStr) >= cutoffDate(range);
}

// ─── SLA threshold (jobs completed within 4 hours) ───────────────────────────
type JobLike = (typeof mockJobs)[0];

function isSLAMet(job: JobLike): boolean {
  if (!job.completedAt || !job.createdAt) return false;
  const created = new Date(job.createdAt).getTime();
  const completed = new Date(job.completedAt).getTime();
  const hours = (completed - created) / 3600000;
  return hours <= (job.type === JobType.EMERGENCY ? 2 : 4);
}

function turnaroundHours(job: JobLike): number {
  if (!job.completedAt || !job.createdAt) return 0;
  return (
    (new Date(job.completedAt).getTime() - new Date(job.createdAt).getTime()) /
    3600000
  );
}

const COMPLETED_STATES: JobState[] = [
  JobState.COMPLETED,
  JobState.INVOICED,
  JobState.PAYMENT_PENDING,
  JobState.PAID,
  JobState.CLOSED,
];

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function ChartTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs font-mono min-w-[140px]">
      {label && (
        <p className="text-muted-foreground mb-1.5 font-semibold">{label}</p>
      )}
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-4 mb-0.5">
          <span style={{ color: p.color ?? "#888" }}>{p.name}</span>
          <span className="text-foreground font-bold">
            {typeof p.value === "number"
              ? p.value > 1000
                ? `₹${p.value.toLocaleString("en-IN")}`
                : p.value % 1 !== 0
                  ? `${p.value.toFixed(1)}%`
                  : p.value
              : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Card wrapper ─────────────────────────────────────────────────────────────
function AnalyticsCard({
  children,
  className,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <div
      className={cn("bg-card border border-border rounded-lg p-4", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

// ─── KPI Summary Card ─────────────────────────────────────────────────────────
function KPICard({
  label,
  value,
  sub,
  icon: Icon,
  color,
  trend,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ElementType;
  color: string;
  trend?: { positive: boolean; label: string };
}) {
  return (
    <AnalyticsCard className="space-y-2">
      <div className="flex items-start justify-between">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
          {label}
        </p>
        <div className={cn("p-1.5 rounded", color)}>
          <Icon className="h-3.5 w-3.5" />
        </div>
      </div>
      <p className="text-2xl font-display font-black text-foreground">
        {value}
      </p>
      <div className="flex items-center gap-2">
        {trend && (
          <Badge
            variant="outline"
            className={cn(
              "text-[9px] font-mono shrink-0 h-4",
              trend.positive
                ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                : "border-red-500/40 text-red-400 bg-red-500/10",
            )}
          >
            {trend.positive ? (
              <TrendingUp className="h-2 w-2 mr-0.5" />
            ) : (
              <TrendingDown className="h-2 w-2 mr-0.5" />
            )}
            {trend.label}
          </Badge>
        )}
        <span className="text-[10px] font-mono text-muted-foreground">
          {sub}
        </span>
      </div>
    </AnalyticsCard>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AnalyticsTab() {
  const [filters, setFilters] = useState<FilterState>({
    timeRange: "30d",
    buildingIds: [],
  });
  const [buildingDropdownOpen, setBuildingDropdownOpen] = useState(false);

  // Live data hooks — fall back to mock if empty
  const { data: liveJobs } = useJobs();
  const { data: liveTechnicians } = useTechnicians();

  const jobs =
    liveJobs && liveJobs.length > 0
      ? (liveJobs as unknown as typeof mockJobs)
      : mockJobs;
  const _allTechnicians =
    liveTechnicians && liveTechnicians.length > 0
      ? liveTechnicians
      : mockTechnicians;
  void _allTechnicians;

  const buildings = mockBuildings; // buildings for filter UI

  // ─── Filter jobs ────────────────────────────────────────────────────────────
  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      const inTime = isWithinRange(j.createdAt, filters.timeRange);
      const inBuilding =
        filters.buildingIds.length === 0 ||
        filters.buildingIds.includes(j.buildingId);
      return inTime && inBuilding;
    });
  }, [jobs, filters]);

  // ─── KPI summary cards ───────────────────────────────────────────────────────
  const kpiSummary = useMemo(() => {
    const completedJobs = filteredJobs.filter((j) =>
      COMPLETED_STATES.includes(j.state),
    );
    const totalRevenue = completedJobs.reduce(
      (sum, j) => sum + j.financials.commissionAmount,
      0,
    );
    const slaJobs = completedJobs.filter((j) => j.completedAt);
    const slaMetCount = slaJobs.filter(isSLAMet).length;
    const slaPercent =
      slaJobs.length > 0 ? (slaMetCount / slaJobs.length) * 100 : 0;
    const activeTechs = new Set(
      filteredJobs.filter((j) => j.technicianId).map((j) => j.technicianId),
    ).size;
    return {
      totalRevenue,
      slaPercent,
      activeTechs,
      completedCount: completedJobs.length,
      totalFiltered: filteredJobs.length,
    };
  }, [filteredJobs]);

  // ─── Chart 1: Technician Performance Cohort (Top 10) ────────────────────────
  const techCohortData = useMemo(() => {
    const techMap = new Map<
      string,
      {
        name: string;
        jobs: number;
        slaJobs: number;
        slaTotal: number;
        earnings: number;
      }
    >();

    for (const j of filteredJobs) {
      if (!j.technicianId || !j.technicianName) continue;
      const existing = techMap.get(j.technicianId) ?? {
        name: j.technicianName,
        jobs: 0,
        slaJobs: 0,
        slaTotal: 0,
        earnings: 0,
      };
      existing.jobs += 1;
      if (COMPLETED_STATES.includes(j.state) && j.completedAt) {
        existing.slaTotal += 1;
        if (isSLAMet(j)) existing.slaJobs += 1;
      }
      existing.earnings += j.financials.technicianPayout;
      techMap.set(j.technicianId, existing);
    }

    return Array.from(techMap.values())
      .sort((a, b) => b.jobs - a.jobs)
      .slice(0, 10)
      .map((t) => ({
        name: t.name.split(" ")[0],
        fullName: t.name,
        "Jobs Completed": t.jobs,
        "SLA %":
          t.slaTotal > 0 ? Math.round((t.slaJobs / t.slaTotal) * 100) : 0,
        "Earnings (₹k)": Math.round(t.earnings / 1000),
      }));
  }, [filteredJobs]);

  // ─── Chart 2: Revenue Attribution by Building (stacked area) ────────────────
  const revenueByBuildingData = useMemo(() => {
    const buildingRevMap = new Map<string, { name: string; revenue: number }>();
    for (const j of filteredJobs) {
      if (!COMPLETED_STATES.includes(j.state)) continue;
      const existing = buildingRevMap.get(j.buildingId) ?? {
        name: j.buildingName.split(" ").slice(0, 2).join(" "),
        revenue: 0,
      };
      existing.revenue += j.financials.commissionAmount;
      buildingRevMap.set(j.buildingId, existing);
    }
    const topBuildings = Array.from(buildingRevMap.entries())
      .sort((a, b) => b[1].revenue - a[1].revenue)
      .slice(0, 6);

    const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec"];
    const MONTH_STARTS: Record<string, Date> = {
      Aug: new Date("2025-08-01"),
      Sep: new Date("2025-09-01"),
      Oct: new Date("2025-10-01"),
      Nov: new Date("2025-11-01"),
      Dec: new Date("2025-12-01"),
    };

    // Initialize the result array with 0 for all top buildings
    const result = MONTHS.map((month) => {
      const row: Record<string, number | string | string[]> = { month };
      for (const [, { name }] of topBuildings) {
        row[name] = 0;
      }
      row._buildings = topBuildings.map(([, b]) => b.name);
      return row;
    });

    // Create a fast lookup for top building names by id
    const topBuildingNamesById = new Map<string, string>();
    for (const [bid, { name }] of topBuildings) {
      topBuildingNamesById.set(bid, name);
    }

    // ⚡ Bolt: [performance improvement]
    // What: Replaced nested O(M*B*N) loop with a single O(N) pass over filteredJobs.
    // Why: The previous implementation looped over all filteredJobs for every month and every building, which scales poorly as the number of jobs grows.
    // Impact: Reduces time complexity significantly for large datasets, preventing UI freeze on re-renders.
    // Measurement: React Profiler should show reduced render time for AnalyticsTab when changing filters.
    for (const j of filteredJobs) {
      if (!COMPLETED_STATES.includes(j.state)) continue;

      const buildingName = topBuildingNamesById.get(j.buildingId);
      if (!buildingName) continue;

      const d = new Date(j.completedAt ?? j.createdAt);

      // Find which month bucket this job falls into
      for (let i = 0; i < MONTHS.length; i++) {
        const month = MONTHS[i];
        const ms = MONTH_STARTS[month];
        const next = new Date(ms);
        next.setMonth(next.getMonth() + 1);

        if (d >= ms && d < next) {
          (result[i][buildingName] as number) += Math.round(
            j.financials.commissionAmount,
          );
          break; // A job belongs to exactly one month
        }
      }
    }

    return result;
  }, [filteredJobs]);

  const topBuildingNames = useMemo(() => {
    if (!revenueByBuildingData.length) return [];
    return (revenueByBuildingData[0]._buildings as string[]) ?? [];
  }, [revenueByBuildingData]);

  // ─── Chart 3: SLA & Efficiency Trends ────────────────────────────────────────
  const slaTrendData = useMemo(() => {
    const useWeeks = filters.timeRange === "7d" || filters.timeRange === "30d";
    const now = new Date("2025-12-14T12:00:00Z");
    const buckets: {
      label: string;
      start: Date;
      end: Date;
    }[] = [];

    if (useWeeks) {
      for (let i = 4; i >= 0; i--) {
        const end = new Date(now.getTime() - i * 7 * 86400000);
        const start = new Date(end.getTime() - 7 * 86400000);
        buckets.push({ label: `W${5 - i}`, start, end });
      }
    } else {
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now);
        d.setMonth(d.getMonth() - i);
        const start = new Date(d.getFullYear(), d.getMonth(), 1);
        const end = new Date(d.getFullYear(), d.getMonth() + 1, 1);
        buckets.push({
          label: start.toLocaleString("default", { month: "short" }),
          start,
          end,
        });
      }
    }

    return buckets.map(({ label, start, end }) => {
      const periodJobs = filteredJobs.filter((j) => {
        const d = new Date(j.completedAt ?? j.createdAt);
        return d >= start && d < end && COMPLETED_STATES.includes(j.state);
      });
      const slaJobs = periodJobs.filter((j) => j.completedAt);
      const slaMetCount = slaJobs.filter(isSLAMet).length;
      const slaPercent =
        slaJobs.length > 0
          ? Math.round((slaMetCount / slaJobs.length) * 100)
          : 0;
      const avgTurnaround =
        slaJobs.length > 0
          ? Math.round(
              slaJobs.reduce((s, j) => s + turnaroundHours(j), 0) /
                slaJobs.length,
            )
          : 0;
      return { label, "SLA %": slaPercent, "Avg Hours": avgTurnaround };
    });
  }, [filteredJobs, filters.timeRange]);

  // ─── Chart 4: Job Distribution Dual Ring ─────────────────────────────────────
  const distributionData = useMemo(() => {
    const typeMap: Record<string, number> = {};
    const priorityMap: Record<string, number> = {};
    for (const j of filteredJobs) {
      typeMap[j.type] = (typeMap[j.type] ?? 0) + 1;
      priorityMap[j.priority] = (priorityMap[j.priority] ?? 0) + 1;
    }
    const total = filteredJobs.length || 1;
    const outerData = Object.entries(typeMap).map(([name, value]) => ({
      name,
      value,
      pct: Math.round((value / total) * 100),
    }));
    const innerData = Object.entries(priorityMap).map(([name, value]) => ({
      name,
      value,
      pct: Math.round((value / total) * 100),
    }));
    return { outerData, innerData };
  }, [filteredJobs]);

  const TYPE_COLORS: Record<string, string> = {
    STANDARD: C_BLUE,
    EMERGENCY: C_RED,
    AMC: C_GREEN,
  };
  const PRIORITY_COLORS: Record<string, string> = {
    CRITICAL: C_RED,
    HIGH: C_AMBER,
    MEDIUM: C_PURPLE,
    LOW: C_TEAL,
  };

  // ─── Filter summary for PDF export ───────────────────────────────────────────
  const filterSummary = useMemo(() => {
    const tr = {
      "7d": "Last 7 Days",
      "30d": "Last 30 Days",
      "90d": "Last 90 Days",
      "12m": "Last 12 Months",
    }[filters.timeRange];
    const bNames =
      filters.buildingIds.length === 0
        ? "All Buildings"
        : filters.buildingIds
            .map((id) => buildings.find((b) => b.id === id)?.name ?? id)
            .join(", ");
    return `${tr} · ${bNames}`;
  }, [filters, buildings]);

  const handleExportPDF = () => window.print();

  const toggleBuilding = (id: string) => {
    setFilters((f) => ({
      ...f,
      buildingIds: f.buildingIds.includes(id)
        ? f.buildingIds.filter((b) => b !== id)
        : [...f.buildingIds, id],
    }));
  };

  return (
    <div className="space-y-6" data-ocid="analytics.tab">
      {/* ── Print styles ── */}
      <style>{`
        @media print {
          body > *:not(#analytics-print-root) { display: none !important; }
          #analytics-print-root { display: block !important; }
          .no-print { display: none !important; }
          .print-header { display: block !important; }
        }
        .print-header { display: none; }
      `}</style>

      {/* ── Filter Bar ── */}
      <div
        className="flex flex-wrap items-center gap-3 no-print"
        data-ocid="analytics.filter_bar"
      >
        {/* Time Range */}
        <div className="flex items-center gap-1 bg-card border border-border rounded-lg p-1">
          {(
            [
              { value: "7d", label: "7 Days" },
              { value: "30d", label: "30 Days" },
              { value: "90d", label: "90 Days" },
              { value: "12m", label: "12 Months" },
            ] as { value: TimeRange; label: string }[]
          ).map((opt) => (
            <button
              type="button"
              key={opt.value}
              data-ocid={`analytics.time_range.${opt.value}`}
              onClick={() =>
                setFilters((f) => ({ ...f, timeRange: opt.value }))
              }
              className={cn(
                "px-3 py-1.5 rounded text-xs font-mono transition-fast",
                filters.timeRange === opt.value
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Building Multi-Select */}
        <div className="relative">
          <button
            type="button"
            data-ocid="analytics.building_filter.toggle"
            onClick={() => setBuildingDropdownOpen((v) => !v)}
            className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-fast"
          >
            <Filter className="h-3 w-3" />
            {filters.buildingIds.length === 0
              ? "All Buildings"
              : `${filters.buildingIds.length} Building${filters.buildingIds.length > 1 ? "s" : ""}`}
          </button>
          {buildingDropdownOpen && (
            <div
              className="absolute top-full left-0 mt-1 w-64 bg-popover border border-border rounded-lg shadow-xl z-50 py-1 max-h-64 overflow-y-auto"
              data-ocid="analytics.building_filter.dropdown"
            >
              <button
                type="button"
                className="w-full px-3 py-2 text-xs font-mono text-left hover:bg-muted transition-fast text-muted-foreground"
                onClick={() => setFilters((f) => ({ ...f, buildingIds: [] }))}
                data-ocid="analytics.building_filter.all"
              >
                ✓ All Buildings
              </button>
              {buildings.map((b) => (
                <button
                  type="button"
                  key={b.id}
                  data-ocid={`analytics.building_filter.${b.id}`}
                  className={cn(
                    "w-full px-3 py-2 text-xs font-mono text-left hover:bg-muted transition-fast flex items-center gap-2",
                    filters.buildingIds.includes(b.id)
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                  onClick={() => toggleBuilding(b.id)}
                >
                  <span
                    className={cn(
                      "h-3 w-3 rounded-sm border border-border flex-shrink-0",
                      filters.buildingIds.includes(b.id) &&
                        "bg-primary border-primary",
                    )}
                  />
                  <span className="truncate">{b.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter summary badge */}
        <span className="text-[10px] font-mono text-muted-foreground hidden sm:block">
          {filteredJobs.length} jobs · {filterSummary}
        </span>

        {/* Export PDF */}
        <Button
          variant="outline"
          size="sm"
          className="ml-auto text-xs font-mono gap-1.5"
          onClick={handleExportPDF}
          data-ocid="analytics.export_pdf_button"
        >
          <Download className="h-3.5 w-3.5" />
          Export PDF
        </Button>
      </div>

      {/* ── Print header (visible only on print) ── */}
      <div className="print-header space-y-1">
        <h1 className="text-2xl font-display font-black text-foreground">
          AIEC Analytics Report
        </h1>
        <p className="text-sm font-mono text-muted-foreground">
          {filterSummary} · Generated{" "}
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {/* ── KPI Summary Cards ── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        data-ocid="analytics.kpi_cards"
      >
        <KPICard
          label="Total Revenue"
          value={`₹${(kpiSummary.totalRevenue / 1000).toFixed(1)}k`}
          sub="Platform commission earned"
          icon={DollarSign}
          color="bg-amber-500/10 text-amber-400"
          trend={{ positive: true, label: "+12.4%" }}
        />
        <KPICard
          label="Avg SLA %"
          value={`${kpiSummary.slaPercent.toFixed(0)}%`}
          sub="Jobs completed within SLA"
          icon={CheckCircle2}
          color="bg-emerald-500/10 text-emerald-400"
          trend={{
            positive: kpiSummary.slaPercent >= 85,
            label: kpiSummary.slaPercent >= 85 ? "On target" : "Below target",
          }}
        />
        <KPICard
          label="Active Technicians"
          value={String(kpiSummary.activeTechs)}
          sub="Unique techs on filtered jobs"
          icon={Users}
          color="bg-purple-500/10 text-purple-400"
          trend={{ positive: true, label: "+3 this period" }}
        />
        <KPICard
          label="Jobs Completed"
          value={String(kpiSummary.completedCount)}
          sub={`of ${kpiSummary.totalFiltered} total in period`}
          icon={Briefcase}
          color="bg-blue-500/10 text-blue-400"
          trend={{
            positive: kpiSummary.completedCount > 0,
            label: `${kpiSummary.totalFiltered > 0 ? Math.round((kpiSummary.completedCount / kpiSummary.totalFiltered) * 100) : 0}% completion`,
          }}
        />
      </div>

      {/* ── Chart 1: Technician Performance Cohort ── */}
      <AnalyticsCard
        data-ocid="analytics.tech_cohort_chart"
        className="space-y-3"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-display font-bold text-foreground">
              Technician Performance Cohort
            </p>
            <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
              Top 10 technicians by jobs completed · 3 metrics per engineer
            </p>
          </div>
          <Badge
            variant="outline"
            className="text-[9px] font-mono border-primary/40 text-primary bg-primary/10"
          >
            Top 10
          </Badge>
        </div>
        {techCohortData.length === 0 ? (
          <div
            className="flex items-center justify-center h-40 text-muted-foreground text-sm font-mono"
            data-ocid="analytics.tech_cohort_chart.empty_state"
          >
            No data for selected filters
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={techCohortData}
              margin={{ top: 4, right: 40, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.018 260 / 0.4)"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
                label={{
                  value: "Jobs / SLA%",
                  angle: -90,
                  position: "insideLeft",
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 9,
                  fontFamily: "monospace",
                }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
                label={{
                  value: "Earnings (₹k)",
                  angle: 90,
                  position: "insideRight",
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 9,
                  fontFamily: "monospace",
                }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 10, fontFamily: "monospace" }}
              />
              <Bar
                yAxisId="left"
                dataKey="Jobs Completed"
                fill={C_AMBER}
                radius={[3, 3, 0, 0]}
                maxBarSize={20}
              />
              <Bar
                yAxisId="left"
                dataKey="SLA %"
                fill={C_GREEN}
                radius={[3, 3, 0, 0]}
                maxBarSize={20}
              />
              <Bar
                yAxisId="right"
                dataKey="Earnings (₹k)"
                fill={C_PURPLE}
                radius={[3, 3, 0, 0]}
                maxBarSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </AnalyticsCard>

      {/* ── Chart 2: Revenue Attribution by Building ── */}
      <AnalyticsCard
        data-ocid="analytics.revenue_building_chart"
        className="space-y-3"
      >
        <div>
          <p className="text-sm font-display font-bold text-foreground">
            Revenue Attribution by Building
          </p>
          <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
            Commission earned per building per month (stacked)
          </p>
        </div>
        {topBuildingNames.length === 0 ? (
          <div
            className="flex items-center justify-center h-40 text-muted-foreground text-sm font-mono"
            data-ocid="analytics.revenue_building_chart.empty_state"
          >
            No completed jobs in selected filters
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart
              data={revenueByBuildingData}
              margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
            >
              <defs>
                {topBuildingNames.map((name, i) => (
                  <linearGradient
                    key={name}
                    id={`grad-b-${i}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor={BUILDING_COLORS[i % BUILDING_COLORS.length]}
                      stopOpacity={0.4}
                    />
                    <stop
                      offset="95%"
                      stopColor={BUILDING_COLORS[i % BUILDING_COLORS.length]}
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.018 260 / 0.4)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) =>
                  v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`
                }
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 10, fontFamily: "monospace" }}
              />
              {topBuildingNames.map((name, i) => (
                <Area
                  key={name}
                  type="monotone"
                  dataKey={name}
                  stackId="1"
                  stroke={BUILDING_COLORS[i % BUILDING_COLORS.length]}
                  fill={`url(#grad-b-${i})`}
                  strokeWidth={2}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </AnalyticsCard>

      {/* ── Charts 3 & 4 in grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart 3: SLA & Efficiency Trends */}
        <AnalyticsCard
          data-ocid="analytics.sla_trend_chart"
          className="space-y-3"
        >
          <div>
            <p className="text-sm font-display font-bold text-foreground">
              SLA &amp; Efficiency Trends
            </p>
            <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
              SLA adherence % vs avg turnaround hours
            </p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart
              data={slaTrendData}
              margin={{ top: 4, right: 40, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.018 260 / 0.4)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                domain={[0, 100]}
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{
                  fill: "oklch(0.58 0.008 260)",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}h`}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 10, fontFamily: "monospace" }}
              />
              <Bar
                yAxisId="right"
                dataKey="Avg Hours"
                fill={C_AMBER}
                fillOpacity={0.7}
                radius={[3, 3, 0, 0]}
                maxBarSize={28}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="SLA %"
                stroke={C_GREEN}
                strokeWidth={2.5}
                dot={{ r: 4, fill: C_GREEN, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 pt-1 border-t border-border">
            <div className="flex items-center gap-1.5">
              <div
                className="h-2 w-4 rounded-full"
                style={{ background: C_GREEN }}
              />
              <span className="text-[10px] font-mono text-muted-foreground">
                SLA Adherence %
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="h-2 w-4 rounded-sm"
                style={{ background: C_AMBER }}
              />
              <span className="text-[10px] font-mono text-muted-foreground">
                Avg Turnaround (hrs)
              </span>
            </div>
          </div>
        </AnalyticsCard>

        {/* Chart 4: Job Distribution Dual Ring */}
        <AnalyticsCard
          data-ocid="analytics.distribution_chart"
          className="space-y-3"
        >
          <div>
            <p className="text-sm font-display font-bold text-foreground">
              Job Distribution
            </p>
            <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
              Outer ring: by type · Inner ring: by priority
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                {/* Outer ring: Type */}
                <Pie
                  data={distributionData.outerData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={55}
                  dataKey="value"
                  stroke="none"
                >
                  {distributionData.outerData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={TYPE_COLORS[entry.name] ?? C_BLUE}
                    />
                  ))}
                </Pie>
                {/* Inner ring: Priority */}
                <Pie
                  data={distributionData.innerData}
                  cx="50%"
                  cy="50%"
                  outerRadius={48}
                  innerRadius={28}
                  dataKey="value"
                  stroke="none"
                >
                  {distributionData.innerData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={PRIORITY_COLORS[entry.name] ?? C_TEAL}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number, n: string) => [`${v} jobs`, n]}
                  contentStyle={{
                    background: "oklch(0.18 0.015 260)",
                    border: "1px solid oklch(0.28 0.018 260)",
                    borderRadius: "6px",
                    fontSize: 10,
                    fontFamily: "monospace",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide mb-1">
                By Type
              </p>
              {distributionData.outerData.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ background: TYPE_COLORS[d.name] ?? C_BLUE }}
                  />
                  <span className="text-[11px] font-mono text-muted-foreground flex-1">
                    {d.name}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-foreground">
                    {d.pct}%
                  </span>
                </div>
              ))}
              <div className="border-t border-border pt-2 mt-2">
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide mb-1">
                  By Priority
                </p>
                {distributionData.innerData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ background: PRIORITY_COLORS[d.name] ?? C_TEAL }}
                    />
                    <span className="text-[11px] font-mono text-muted-foreground flex-1">
                      {d.name}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-foreground">
                      {d.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnalyticsCard>
      </div>

      {/* ── Analytics Footer ── */}
      <div
        className="bg-muted/30 border border-border rounded-lg px-4 py-3 flex items-center gap-4 flex-wrap no-print"
        data-ocid="analytics.status_bar"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono text-emerald-400 font-semibold">
            Analytics: {liveJobs && liveJobs.length > 0 ? "Live" : "Demo"}
          </span>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">
          {liveJobs && liveJobs.length > 0
            ? "Backend data"
            : "Powered by BigQuery ML"}{" "}
          · {filteredJobs.length} jobs in current view · Recharts v2
        </span>
        <Badge
          variant="outline"
          className="text-[9px] font-mono border-primary/40 text-primary bg-primary/10 ml-auto"
        >
          Recharts · BigQuery · Vertex AI
        </Badge>
      </div>
    </div>
  );
}
