import { jobs } from "@/data/mockData";
import { technicians } from "@/data/mockData";
// ─── Shared utilities, constants, and mini-components for Admin tabs ─────────
import { JobState, JobType } from "@/types";
import type { Job } from "@/types";

export { jobs, technicians };

// ─── Revenue chart data (30-day with weekday peaks) ──────────────────────────
export const PERIOD_DATA = {
  week: [
    { date: "9 Apr", revenue: 185000, commission: 27750, payout: 157250 },
    { date: "10 Apr", revenue: 212000, commission: 31800, payout: 180200 },
    { date: "11 Apr", revenue: 198000, commission: 29700, payout: 168300 },
    { date: "12 Apr", revenue: 231000, commission: 34650, payout: 196350 },
    { date: "13 Apr", revenue: 268000, commission: 40200, payout: 227800 },
    { date: "14 Apr", revenue: 245000, commission: 36750, payout: 208250 },
    { date: "15 Apr", revenue: 275000, commission: 41250, payout: 233750 },
  ],
  month: Array.from({ length: 30 }, (_, i) => {
    const isWeekend = i % 7 === 5 || i % 7 === 6;
    const base = 155000 + Math.sin(i * 0.35) * 38000 + i * 2800;
    const revenue = Math.round(base + (isWeekend ? -55000 : 0));
    return {
      date: `${i + 1} Apr`,
      revenue,
      commission: Math.round(revenue * 0.155),
      payout: Math.round(revenue * 0.845),
    };
  }),
  quarter: Array.from({ length: 12 }, (_, i) => {
    const base = 1200000 + i * 80000 + Math.sin(i * 0.8) * 200000;
    const revenue = Math.round(base);
    return {
      date: `W${i + 1}`,
      revenue,
      commission: Math.round(revenue * 0.155),
      payout: Math.round(revenue * 0.845),
    };
  }),
};

// Compliance trend data (6 months)
export const COMPLIANCE_TREND = [
  { month: "Nov", target: 96, actual: 89 },
  { month: "Dec", target: 96, actual: 91 },
  { month: "Jan", target: 97, actual: 93 },
  { month: "Feb", target: 97, actual: 94 },
  { month: "Mar", target: 97, actual: 95 },
  { month: "Apr", target: 97, actual: 96.8 },
];

// Top 5 technicians by jobs this month
export const TOP_TECHS = [
  { name: "Mohammed Irfan", jobs: 28, city: "Mumbai" },
  { name: "Ravi Shankar", jobs: 24, city: "Bengaluru" },
  { name: "Ganesh Iyer", jobs: 22, city: "Bengaluru" },
  { name: "Lokesh Rao", jobs: 21, city: "Bengaluru" },
  { name: "Harish Nambiar", jobs: 19, city: "Mumbai" },
];

export const JOB_DIST = [
  {
    name: "Standard",
    value: jobs.filter((j) => j.type === JobType.STANDARD).length,
    color: "#64748b",
    pct: "65%",
  },
  {
    name: "Emergency",
    value: jobs.filter((j) => j.type === JobType.EMERGENCY).length,
    color: "#ef4444",
    pct: "20%",
  },
  {
    name: "AMC",
    value: jobs.filter((j) => j.type === JobType.AMC).length,
    color: "#f59e0b",
    pct: "15%",
  },
];

export const TOOLTIP_STYLE = {
  background: "oklch(0.22 0.015 260)",
  border: "1px solid oklch(0.36 0.015 260)",
  borderRadius: "6px",
  fontSize: "11px",
  color: "oklch(0.92 0.008 260)",
  padding: "6px 10px",
};

export function formatINR(v: number) {
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
}

// ─── Kanban columns — all 11 canonical states ────────────────────────────────
export const KANBAN_COLUMNS: {
  state: JobState;
  label: string;
  headerColor: string;
  borderColor: string;
}[] = [
  {
    state: JobState.REQUESTED,
    label: "REQUESTED",
    headerColor: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    borderColor: "border-sky-500/20",
  },
  {
    state: JobState.ASSIGNED,
    label: "ASSIGNED",
    headerColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    borderColor: "border-purple-500/20",
  },
  {
    state: JobState.EN_ROUTE,
    label: "EN ROUTE",
    headerColor: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    borderColor: "border-indigo-500/20",
  },
  {
    state: JobState.ON_SITE,
    label: "ON SITE",
    headerColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    borderColor: "border-amber-500/20",
  },
  {
    state: JobState.PPE_CHECK,
    label: "PPE CHECK",
    headerColor: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    borderColor: "border-yellow-500/20",
  },
  {
    state: JobState.SAFETY_CHECK,
    label: "IS17900 CHECK",
    headerColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    borderColor: "border-orange-500/20",
  },
  {
    state: JobState.IN_PROGRESS,
    label: "WORK IN PROG",
    headerColor: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    borderColor: "border-rose-500/20",
  },
  {
    state: JobState.COMPLETED,
    label: "WORK COMPLETE",
    headerColor: "bg-teal-500/20 text-teal-400 border-teal-500/30",
    borderColor: "border-teal-500/20",
  },
  {
    state: JobState.PAYMENT_PENDING,
    label: "PAYMENT PEND",
    headerColor: "bg-lime-500/20 text-lime-400 border-lime-500/30",
    borderColor: "border-lime-500/20",
  },
  {
    state: JobState.PAID,
    label: "PAYMENT DONE",
    headerColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    borderColor: "border-emerald-500/20",
  },
  {
    state: JobState.CLOSED,
    label: "CLOSED",
    headerColor: "bg-muted/40 text-muted-foreground border-border",
    borderColor: "border-border",
  },
];

// ─── Tiny sparkline ───────────────────────────────────────────────────────────
export function Sparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 56;
  const h = 24;
  const pts = data
    .map(
      (v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`,
    )
    .join(" ");
  return (
    <svg
      width={w}
      height={h}
      className="overflow-visible"
      aria-label="Sparkline chart"
    >
      <title>Sparkline</title>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <circle
        cx={(56 / (data.length - 1)) * (data.length - 1)}
        cy={h - ((data[data.length - 1] - min) / range) * h}
        r="2"
        fill={color}
      />
    </svg>
  );
}

// ─── Utilization ring ─────────────────────────────────────────────────────────
export function UtilizationRing({
  pct,
  color,
}: { pct: number; color: string }) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={50} height={50} aria-label="Utilization ring">
      <title>Utilization: {pct}%</title>
      <circle
        cx={25}
        cy={25}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={5}
        className="text-border opacity-30"
      />
      <circle
        cx={25}
        cy={25}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 25 25)"
        className="transition-all duration-700"
      />
      <text
        x={25}
        y={29}
        textAnchor="middle"
        fill={color}
        fontSize={9}
        fontFamily="monospace"
        fontWeight="bold"
      >
        {pct}%
      </text>
    </svg>
  );
}

// ─── Mini donut for active jobs breakdown ────────────────────────────────────
export function ActiveJobsDonut({
  std,
  emg,
  amc,
}: { std: number; emg: number; amc: number }) {
  const total = std + emg + amc;
  if (total === 0) return null;
  const cx = 20;
  const cy = 20;
  const r = 14;
  const circ = 2 * Math.PI * r;
  const slices = [
    { val: std, color: "#64748b" },
    { val: emg, color: "#ef4444" },
    { val: amc, color: "#f59e0b" },
  ];
  let cumulative = 0;
  return (
    <svg width={40} height={40} aria-label="Job distribution donut">
      <title>Job mix</title>
      {slices.map((s, i) => {
        const pct = s.val / total;
        const dash = pct * circ;
        const offset = -cumulative * circ;
        cumulative += pct;
        const sliceKey = `slice-${i}`;
        return (
          <circle
            key={sliceKey}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={7}
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
      })}
    </svg>
  );
}

export type { Job };
