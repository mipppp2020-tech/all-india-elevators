import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { jobs } from "@/data/mockData";
import { useJobs, useKPIs } from "@/lib/useCanister";
import { JobType } from "@/types";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BarChart3,
  CheckCircle,
  Clock,
  Radio,
  Shield,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  ActiveJobsDonut,
  COMPLIANCE_TREND,
  JOB_DIST,
  PERIOD_DATA,
  Sparkline,
  TOOLTIP_STYLE,
  TOP_TECHS,
  UtilizationRing,
  formatINR,
} from "./adminShared";

// ─── KPI Card static config (icons, colors, spark placeholders) ───────────────
const KPI_CONFIGS = [
  {
    id: "revenue_mtd",
    label: "Revenue MTD",
    icon: TrendingUp,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    sparkColor: "#f59e0b",
  },
  {
    id: "active_jobs",
    label: "Active Jobs",
    icon: Activity,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
    sparkColor: "#3b82f6",
  },
  {
    id: "tech_utilization",
    label: "Tech Utilization",
    icon: Users,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
    sparkColor: "#a855f7",
  },
  {
    id: "completion_rate",
    label: "Completion Rate",
    icon: CheckCircle,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    sparkColor: "#10b981",
  },
  {
    id: "avg_response",
    label: "Avg Response Time",
    icon: Clock,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    border: "border-sky-400/20",
    sparkColor: "#38bdf8",
  },
  {
    id: "compliance_rate",
    label: "Compliance Rate",
    icon: Shield,
    color: "text-teal-400",
    bg: "bg-teal-400/10",
    border: "border-teal-400/20",
    sparkColor: "#14b8a6",
  },
  {
    id: "safety_pass",
    label: "Safety Pass Rate",
    icon: ShieldCheck,
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/20",
    sparkColor: "#4ade80",
  },
  {
    id: "amc_renewals",
    label: "AMC Renewals Due",
    icon: AlertCircle,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "border-rose-400/20",
    sparkColor: "#f43f5e",
  },
  {
    id: "avg_rating",
    label: "Avg Tech Rating",
    icon: Star,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
    sparkColor: "#eab308",
  },
  {
    id: "emergency_readiness",
    label: "Emergency Readiness",
    icon: Radio,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    border: "border-indigo-400/20",
    sparkColor: "#6366f1",
  },
];

// ─── Build KPI card data from backend KPIData or fallback values ──────────────
function buildKPICards(
  kpis: {
    revenueToday: number;
    activeJobs: number;
    techUtilization: number;
    pendingPayouts: number;
    avgResponseTimeMinutes: number;
    complianceRate: number;
    safetyPassRate: number;
    amcRenewalsDue: number;
    avgRating: number;
    completedToday: number;
  } | null,
) {
  const rev = kpis ? kpis.revenueToday : 1842500;
  const activeJobs = kpis ? kpis.activeJobs : 47;
  const util = kpis ? kpis.techUtilization : 78;
  const avgResp = kpis ? kpis.avgResponseTimeMinutes : 18;
  const compliance = kpis ? kpis.complianceRate : 96;
  const safety = kpis ? kpis.safetyPassRate : 99;
  const amc = kpis ? kpis.amcRenewalsDue : 8;
  const rating = kpis ? kpis.avgRating : 4.7;

  return [
    {
      id: "revenue_mtd",
      value: `₹${(rev / 100000).toFixed(1)}L`,
      change: "+12.3% vs last month",
      changeDir: "up" as const,
      sub: "Apr 2026",
      sparkData: [155000, 192000, 178000, 224000, 258000, 242000, rev],
    },
    {
      id: "active_jobs",
      value: String(activeJobs),
      change: "11 Emergency",
      changeDir: "alert" as const,
      sub: "Standard · AMC mix",
      sparkData: null,
    },
    {
      id: "tech_utilization",
      value: `${util}%`,
      change: `${((util / 100) * 20).toFixed(1)} active / 20`,
      changeDir: "info" as const,
      sub: "Field engineers",
      sparkData: null,
    },
    {
      id: "completion_rate",
      value: "94.2%",
      change: "+1.8% vs last month",
      changeDir: "up" as const,
      sub: "Last 30 days",
      sparkData: [88, 90, 91, 92, 93, 94, 94.2],
    },
    {
      id: "avg_response",
      value: `${avgResp} min`,
      change: "Emergency: 12.1 min",
      changeDir: "up" as const,
      sub: "Standard: 22.4 min",
      sparkData: [29, 26, 24, 22, 21, 19, avgResp],
    },
    {
      id: "compliance_rate",
      value: `${compliance}%`,
      change: "IS 17900:2025 pass rate",
      changeDir: "up" as const,
      sub: "All elevators",
      sparkData: [89, 91, 92, 94, 95, 96, compliance],
    },
    {
      id: "safety_pass",
      value: `${safety > 1 ? safety : safety * 100}%`,
      change: "ML-enforced PPE checks",
      changeDir: "up" as const,
      sub: "YOLOv8 verified",
      sparkData: [
        97.2,
        97.8,
        98.1,
        98.6,
        98.9,
        99.0,
        safety > 1 ? safety : safety * 100,
      ],
    },
    {
      id: "amc_renewals",
      value: String(amc),
      change: "Next 30 days",
      changeDir: "warn" as const,
      sub: "₹3,20,000 at risk",
      sparkData: null,
    },
    {
      id: "avg_rating",
      value: `${typeof rating === "number" ? rating.toFixed(1) : rating}/5 ⭐`,
      change: "+0.1 vs last month",
      changeDir: "up" as const,
      sub: "847 client reviews",
      sparkData: [
        4.3,
        4.4,
        4.5,
        4.5,
        4.6,
        4.7,
        typeof rating === "number" ? rating : 4.7,
      ],
    },
    {
      id: "emergency_readiness",
      value: "92%",
      change: "Within 15 min of buildings",
      changeDir: "up" as const,
      sub: "All monitored zones",
      sparkData: [85, 87, 88, 90, 91, 91, 92],
    },
  ];
}

function KPICardSkeleton() {
  return (
    <Card className="p-3.5 bg-card border h-full">
      <div className="flex items-start justify-between mb-2">
        <Skeleton className="h-6 w-6 rounded-md" />
        <Skeleton className="h-8 w-16" />
      </div>
      <Skeleton className="h-6 w-20 mb-1" />
      <Skeleton className="h-3 w-28 mb-2" />
      <Skeleton className="h-3 w-24" />
    </Card>
  );
}

function KPICard({
  kpi,
  config,
  idx,
}: {
  kpi: ReturnType<typeof buildKPICards>[0];
  config: (typeof KPI_CONFIGS)[0];
  idx: number;
}) {
  const Icon = config.icon;
  const prevValueRef = useRef(kpi.value);
  const [flash, setFlash] = useState(false);

  // Flash briefly when value changes
  useEffect(() => {
    if (prevValueRef.current !== kpi.value) {
      prevValueRef.current = kpi.value;
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 600);
      return () => clearTimeout(t);
    }
  }, [kpi.value]);

  const changeColor =
    kpi.changeDir === "up"
      ? "text-emerald-400"
      : kpi.changeDir === "alert"
        ? "text-amber-400"
        : kpi.changeDir === "warn"
          ? "text-rose-400"
          : "text-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: idx * 0.04 }}
      data-ocid={`admin.kpi.${config.id}`}
    >
      <Card
        className={`p-3.5 bg-card border h-full transition-smooth hover:shadow-md ${config.border} group ${flash ? "kpi-flash" : ""}`}
      >
        <div className="flex items-start justify-between mb-2">
          <div className={`p-1.5 rounded-md ${config.bg}`}>
            <Icon className={`h-3.5 w-3.5 ${config.color}`} />
          </div>
          {kpi.sparkData && (
            <Sparkline data={kpi.sparkData} color={config.sparkColor} />
          )}
          {!kpi.sparkData && config.id === "tech_utilization" && (
            <UtilizationRing pct={78} color={config.sparkColor} />
          )}
          {!kpi.sparkData && config.id === "active_jobs" && (
            <ActiveJobsDonut std={32} emg={11} amc={4} />
          )}
          {!kpi.sparkData && config.id === "amc_renewals" && (
            <AlertTriangle className="h-5 w-5 text-rose-400/60 animate-pulse" />
          )}
        </div>
        <p
          className={`text-xl font-display font-bold tracking-tight ${config.color}`}
        >
          {kpi.value}
        </p>
        <p className="text-[10px] text-muted-foreground font-mono mt-0.5 leading-tight font-semibold uppercase tracking-wide">
          {config.label}
        </p>
        <div className="flex items-center justify-between mt-1 gap-1">
          <p
            className={`text-[9px] font-mono font-semibold ${changeColor} flex items-center gap-0.5`}
          >
            {kpi.changeDir === "up" && <TrendingUp className="h-2.5 w-2.5" />}
            {kpi.changeDir === "alert" && (
              <AlertTriangle className="h-2.5 w-2.5" />
            )}
            {kpi.change}
          </p>
          <p className="text-[9px] font-mono text-muted-foreground/50 text-right">
            {kpi.sub}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

function RevenueChart() {
  const [period, setPeriod] = useState<"week" | "month" | "quarter">("month");
  const data = PERIOD_DATA[period];

  return (
    <Card className="p-4 bg-card border-border" data-ocid="admin.revenue_chart">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-mono font-bold">
            Revenue Trajectory
          </p>
          <p className="text-xs text-foreground font-display font-semibold mt-0.5">
            Total Revenue · Commission · Tech Payouts
          </p>
        </div>
        <div className="flex gap-1 bg-muted/30 rounded-md p-0.5">
          {(["week", "month", "quarter"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`text-[10px] font-mono font-bold px-3 py-1 rounded transition-smooth ${period === p ? "bg-card text-primary shadow" : "text-muted-foreground hover:text-foreground"}`}
              data-ocid={`admin.revenue_chart.${p}_tab`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 mb-2 flex-wrap">
        {[
          { label: "Total Revenue", color: "#f59e0b", type: "area" },
          { label: "Platform Commission", color: "#f97316", type: "line" },
          { label: "Tech Payouts", color: "#14b8a6", type: "area" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div
              className={`h-2 ${l.type === "line" ? "w-6 border-t-2 border-dashed" : "w-4 rounded-sm"}`}
              style={{
                borderColor: l.color,
                background: l.type !== "line" ? `${l.color}60` : undefined,
              }}
            />
            <span className="text-[9px] font-mono text-muted-foreground">
              {l.label}
            </span>
          </div>
        ))}
      </div>
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 4, bottom: 0, left: 8 }}
          >
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="payGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.28 0.018 260 / 0.3)"
            />
            <XAxis
              dataKey="date"
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
              interval={period === "month" ? 4 : 0}
            />
            <YAxis
              tickFormatter={formatINR}
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
            />
            <ReTooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: number, name: string) => [
                `₹${v.toLocaleString("en-IN")}`,
                name,
              ]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Total Revenue"
              stroke="#f59e0b"
              strokeWidth={2}
              fill="url(#revGrad)"
            />
            <Area
              type="monotone"
              dataKey="payout"
              name="Tech Payouts"
              stroke="#14b8a6"
              strokeWidth={1.5}
              fill="url(#payGrad)"
              strokeDasharray="4 2"
            />
            <Line
              type="monotone"
              dataKey="commission"
              name="Platform Commission"
              stroke="#f97316"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function ComplianceTrendChart() {
  return (
    <Card className="p-3 bg-card border-border">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1 font-bold">
        Compliance Trend (6 months)
      </p>
      <p className="text-[9px] font-mono text-muted-foreground/60 mb-2">
        Target vs Actual IS 17900:2025
      </p>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={COMPLIANCE_TREND}
            margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.28 0.018 260 / 0.2)"
            />
            <XAxis
              dataKey="month"
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[85, 100]}
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `${v}%`}
            />
            <ReTooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: number, name: string) => [`${v}%`, name]}
            />
            <Line
              type="monotone"
              dataKey="target"
              name="Target"
              stroke="#6366f1"
              strokeWidth={1.5}
              strokeDasharray="4 2"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="actual"
              name="Actual"
              stroke="#14b8a6"
              strokeWidth={2}
              dot={{ fill: "#14b8a6", r: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function TopTechsChart() {
  return (
    <Card className="p-3 bg-card border-border">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1 font-bold">
        Top 5 Technicians
      </p>
      <p className="text-[9px] font-mono text-muted-foreground/60 mb-2">
        By jobs completed this month
      </p>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={TOP_TECHS}
            layout="vertical"
            margin={{ top: 0, right: 24, bottom: 0, left: 0 }}
          >
            <XAxis
              type="number"
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{
                fontSize: 9,
                fontFamily: "monospace",
                fill: "oklch(0.58 0.008 260)",
              }}
              tickLine={false}
              axisLine={false}
              width={90}
              tickFormatter={(n: string) => n.split(" ")[0]}
            />
            <ReTooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: number) => [`${v} jobs`, "completed"]}
            />
            <Bar dataKey="jobs" radius={[0, 3, 3, 0]}>
              {TOP_TECHS.map((t, i) => (
                <Cell
                  key={t.name}
                  fill={`hsl(${160 + i * 20} 70% ${55 - i * 3}%)`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export default function OverviewTab() {
  const { data: kpiData, isLoading: kpisLoading } = useKPIs();
  const { data: liveJobs } = useJobs();

  // ── Live fluctuation for mock KPI values (simulates real-time data) ───────
  const [liveOffset, setLiveOffset] = useState({ rev: 0, jobs: 0, util: 0 });
  useEffect(() => {
    const id = setInterval(() => {
      setLiveOffset({
        rev: Math.floor((Math.random() - 0.5) * 2 * 50000),
        jobs: Math.floor((Math.random() - 0.5) * 2 * 3),
        util: Math.floor((Math.random() - 0.5) * 2 * 2),
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Adapt backend KPIData (bigints) to plain numbers, with live fluctuation
  const adaptedKPIs = useMemo(
    () =>
      kpiData
        ? {
            revenueToday: Number(kpiData.revenueToday) + liveOffset.rev,
            activeJobs: Math.max(
              1,
              Number(kpiData.totalJobsToday) + liveOffset.jobs,
            ),
            techUtilization: Math.min(
              100,
              Math.max(
                50,
                Number(kpiData.technicianUtilization) + liveOffset.util,
              ),
            ),
            pendingPayouts: Number(kpiData.pendingPayouts),
            avgResponseTimeMinutes: Number(kpiData.avgResponseTimeHours) * 60,
            complianceRate: Number(kpiData.complianceScore),
            safetyPassRate: 99,
            amcRenewalsDue: 8,
            avgRating: 4.7,
            completedToday: Number(kpiData.completedJobsToday),
          }
        : {
            revenueToday: 1842500 + liveOffset.rev,
            activeJobs: Math.max(1, 47 + liveOffset.jobs),
            techUtilization: Math.min(100, Math.max(50, 78 + liveOffset.util)),
            pendingPayouts: 0,
            avgResponseTimeMinutes: 18,
            complianceRate: 96,
            safetyPassRate: 99,
            amcRenewalsDue: 8,
            avgRating: 4.7,
            completedToday: 0,
          },
    [kpiData, liveOffset],
  );

  const kpiCards = useMemo(() => buildKPICards(adaptedKPIs), [adaptedKPIs]);

  const normalizedJobs = useMemo(() => {
    // Normalize backend camelCase jobType to frontend SCREAMING_SNAKE for comparison
    const BACKEND_TYPE_MAP: Record<string, string> = {
      breakdown: "STANDARD",
      maintenance: "STANDARD",
      annualMaintenanceContract: "AMC",
      installation: "STANDARD",
      modernization: "STANDARD",
      emergency: "EMERGENCY",
      // Frontend mock types (already uppercase)
      STANDARD: "STANDARD",
      EMERGENCY: "EMERGENCY",
      AMC: "AMC",
    };

    return liveJobs && liveJobs.length > 0
      ? (liveJobs as unknown as { type: string }[]).map((j) => ({
          ...j,
          type: BACKEND_TYPE_MAP[j.type] ?? j.type,
        }))
      : jobs;
  }, [liveJobs]);

  const commissionData = useMemo(
    () => [
      {
        type: "STANDARD",
        rate: "15%",
        jobs:
          normalizedJobs.filter((j) =>
            "type" in j ? j.type === JobType.STANDARD : false,
          ).length || jobs.filter((j) => j.type === JobType.STANDARD).length,
        color: "#64748b",
      },
      {
        type: "EMERGENCY",
        rate: "18%",
        jobs:
          normalizedJobs.filter((j) =>
            "type" in j ? j.type === JobType.EMERGENCY : false,
          ).length || jobs.filter((j) => j.type === JobType.EMERGENCY).length,
        color: "#ef4444",
      },
      {
        type: "AMC",
        rate: "12%",
        jobs:
          normalizedJobs.filter((j) =>
            "type" in j ? j.type === JobType.AMC : false,
          ).length || jobs.filter((j) => j.type === JobType.AMC).length,
        color: "#f59e0b",
      },
    ],
    [normalizedJobs],
  );

  return (
    <div className="space-y-4" data-ocid="admin.overview_tab">
      {/* 10 KPI cards */}
      <section data-ocid="admin.kpi_section">
        <p className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground font-mono mb-2 flex items-center gap-2">
          Live KPIs · 10 Metrics
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {kpisLoading ? "Loading…" : "Real-time"}
          </span>
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {kpisLoading
            ? KPI_CONFIGS.map((cfg) => <KPICardSkeleton key={cfg.id} />)
            : kpiCards.map((kpi, i) => {
                const config =
                  KPI_CONFIGS.find((c) => c.id === kpi.id) ?? KPI_CONFIGS[0];
                return (
                  <KPICard key={kpi.id} kpi={kpi} config={config} idx={i} />
                );
              })}
        </div>
      </section>

      {/* Revenue chart + job mix + commission */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="space-y-3">
          {/* Job Distribution Pie */}
          <Card className="p-3 bg-card border-border">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-2 font-bold">
              Job Distribution by Type
            </p>
            <div className="flex items-center gap-3">
              <div style={{ width: 80, height: 80 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={JOB_DIST}
                      cx="50%"
                      cy="50%"
                      innerRadius={22}
                      outerRadius={38}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {JOB_DIST.map((d) => (
                        <Cell key={d.name} fill={d.color} />
                      ))}
                    </Pie>
                    <ReTooltip contentStyle={TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1.5 flex-1">
                {JOB_DIST.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ background: d.color }}
                      />
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {d.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono font-bold text-foreground">
                        {d.value}
                      </span>
                      <span className="text-[9px] font-mono text-muted-foreground/50 ml-1">
                        {d.pct}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-3 bg-card border-border">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-2 font-bold">
              Commission Breakdown
            </p>
            <div className="space-y-2">
              {commissionData.map((row) => (
                <div
                  key={row.type}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ background: row.color }}
                    />
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {row.type}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono font-bold text-foreground block">
                      {row.rate}
                    </span>
                    <span className="text-[9px] font-mono text-muted-foreground/50">
                      {row.jobs} jobs
                    </span>
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-border/40">
                <div className="flex justify-between">
                  <span className="text-[9px] font-mono text-muted-foreground/60">
                    Platform GSTIN
                  </span>
                  <span className="text-[10px] font-mono text-foreground">
                    27AAACL5966A1ZP
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[9px] font-mono text-muted-foreground/60">
                    TDS @ 2% (reg. techs)
                  </span>
                  <Badge
                    variant="outline"
                    className="text-[8px] font-mono border-teal-500/30 text-teal-400 px-1.5 py-0"
                  >
                    ACTIVE
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Analytics charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <ComplianceTrendChart />
        <TopTechsChart />
      </div>

      {/* System compliance banner */}
      <div className="flex flex-wrap gap-2">
        {[
          "IS 17900:2025 (BIS — Dec 2025)",
          "DPDPA 2023",
          "GST Act",
          "Maharashtra Lift Act",
          "National Building Code 2016",
        ].map((s) => (
          <Badge
            key={s}
            variant="outline"
            className="text-[9px] font-mono border-teal-500/30 text-teal-400/80 px-2 py-0.5"
          >
            <Shield className="h-2.5 w-2.5 mr-1" />
            {s}
          </Badge>
        ))}
      </div>
    </div>
  );
}
