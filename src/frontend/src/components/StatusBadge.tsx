import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { JobState, Priority, type TechnicianAvailability } from "@/types";

// ─── Job State Badge ─────────────────────────────────────────────────────────

/** Active/in-progress states that should render with a pulsing ring */
const PULSE_STATES = new Set<JobState>([
  JobState.EN_ROUTE,
  JobState.ON_SITE,
  JobState.SAFETY_CHECK,
  JobState.IN_PROGRESS,
]);

interface StatusBadgeProps {
  state: JobState;
  /** Render with pulsing ring. Defaults to true for active/in-progress states. */
  pulse?: boolean;
  className?: string;
}

const STATE_CONFIG: Record<JobState, { label: string; className: string }> = {
  [JobState.CREATED]: {
    label: "Created",
    className:
      "bg-sky-500/15 text-sky-300 border-sky-500/30 hover:bg-sky-500/20",
  },
  [JobState.REQUESTED]: {
    label: "Requested",
    className:
      "bg-blue-500/15 text-blue-300 border-blue-500/30 hover:bg-blue-500/20",
  },
  [JobState.ASSIGNED]: {
    label: "Assigned",
    className:
      "bg-purple-500/15 text-purple-300 border-purple-500/30 hover:bg-purple-500/20",
  },
  [JobState.ACKNOWLEDGED]: {
    label: "Acknowledged",
    className:
      "bg-indigo-500/15 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/20",
  },
  [JobState.ACCEPTED]: {
    label: "Accepted",
    className:
      "bg-violet-500/15 text-violet-300 border-violet-500/30 hover:bg-violet-500/20",
  },
  [JobState.EN_ROUTE]: {
    label: "En Route",
    className:
      "bg-indigo-500/15 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/20",
  },
  [JobState.ON_SITE]: {
    label: "On Site",
    className:
      "bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/20",
  },
  [JobState.SAFETY_CHECK]: {
    label: "Safety Check",
    className:
      "bg-yellow-500/15 text-yellow-300 border-yellow-500/30 hover:bg-yellow-500/20",
  },
  [JobState.IN_PROGRESS]: {
    label: "In Progress",
    className:
      "bg-orange-500/15 text-orange-300 border-orange-500/30 hover:bg-orange-500/20",
  },
  [JobState.PPE_CHECK]: {
    label: "PPE Check",
    className:
      "bg-teal-500/15 text-teal-300 border-teal-500/30 hover:bg-teal-500/20",
  },
  [JobState.PENDING_SIGN]: {
    label: "Pending Sign",
    className:
      "bg-lime-500/15 text-lime-300 border-lime-500/30 hover:bg-lime-500/20",
  },
  [JobState.COMPLETED]: {
    label: "Completed",
    className:
      "bg-teal-500/15 text-teal-300 border-teal-500/30 hover:bg-teal-500/20",
  },
  [JobState.INSPECTED]: {
    label: "Inspected",
    className:
      "bg-cyan-500/15 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/20",
  },
  [JobState.INVOICED]: {
    label: "Invoiced",
    className:
      "bg-lime-500/15 text-lime-300 border-lime-500/30 hover:bg-lime-500/20",
  },
  [JobState.PAYMENT_PENDING]: {
    label: "Payment Pending",
    className:
      "bg-yellow-600/15 text-yellow-200 border-yellow-600/30 hover:bg-yellow-600/20",
  },
  [JobState.PAID]: {
    label: "Paid",
    className:
      "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20",
  },
  [JobState.CLOSED]: {
    label: "Closed",
    className:
      "bg-zinc-500/15 text-zinc-400 border-zinc-500/30 hover:bg-zinc-500/20",
  },
  [JobState.CANCELLED]: {
    label: "Cancelled",
    className:
      "bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/20",
  },
  [JobState.DISPUTED]: {
    label: "Disputed",
    className:
      "bg-red-600/15 text-red-300 border-red-600/30 hover:bg-red-600/20",
  },
};

export function StatusBadge({ state, pulse, className }: StatusBadgeProps) {
  const config = STATE_CONFIG[state] ?? {
    label: state,
    className: "bg-muted text-muted-foreground border-border",
  };
  const shouldPulse = pulse ?? PULSE_STATES.has(state);

  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono",
        "transition-colors duration-200",
        shouldPulse && "animate-badge-pulse",
        config.className,
        className,
      )}
    >
      {shouldPulse && (
        <span
          className={cn(
            "mr-1.5 h-1.5 w-1.5 rounded-full shrink-0",
            state === JobState.ON_SITE || state === JobState.IN_PROGRESS
              ? "bg-current animate-pulse"
              : state === JobState.SAFETY_CHECK
                ? "bg-yellow-400 animate-pulse"
                : "bg-current animate-pulse",
          )}
        />
      )}
      {config.label}
    </Badge>
  );
}

// ─── Job Type Badge ───────────────────────────────────────────────────────────

interface JobTypeBadgeProps {
  type: "STANDARD" | "EMERGENCY" | "AMC";
  className?: string;
}

const JOB_TYPE_CONFIG = {
  STANDARD: {
    label: "Standard",
    className: "bg-card text-muted-foreground border-border",
  },
  EMERGENCY: {
    label: "🚨 Emergency",
    className: "bg-red-500/10 text-red-400 border-red-500/25",
  },
  AMC: {
    label: "AMC",
    className: "bg-primary/10 text-primary border-primary/25",
  },
} as const;

export function JobTypeBadge({ type, className }: JobTypeBadgeProps) {
  const config = JOB_TYPE_CONFIG[type];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      {config.label}
    </Badge>
  );
}

// ─── Compliance Status Badge ──────────────────────────────────────────────────

interface ComplianceStatusBadgeProps {
  status: "COMPLIANT" | "NON_COMPLIANT" | "PENDING" | "OVERDUE";
  className?: string;
}

const COMPLIANCE_CONFIG = {
  COMPLIANT: {
    label: "Compliant",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  NON_COMPLIANT: {
    label: "Non-Compliant",
    className: "bg-red-500/15 text-red-300 border-red-500/30",
  },
  PENDING: {
    label: "Pending",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  OVERDUE: {
    label: "Overdue",
    className: "bg-orange-600/15 text-orange-300 border-orange-600/30",
  },
} as const;

export function ComplianceStatusBadge({
  status,
  className,
}: ComplianceStatusBadgeProps) {
  const config = COMPLIANCE_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      {config.label}
    </Badge>
  );
}

// ─── Checklist Item Status Badge ──────────────────────────────────────────────

interface ChecklistStatusBadgeProps {
  status: "PASS" | "FAIL" | "PENDING";
  className?: string;
}

const CHECKLIST_CONFIG = {
  PASS: {
    label: "Pass",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  FAIL: {
    label: "Fail",
    className: "bg-red-500/15 text-red-300 border-red-500/30",
  },
  PENDING: {
    label: "Pending",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
} as const;

export function ChecklistStatusBadge({
  status,
  className,
}: ChecklistStatusBadgeProps) {
  const config = CHECKLIST_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      {config.label}
    </Badge>
  );
}

// ─── Priority Badge ───────────────────────────────────────────────────────────

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

const PRIORITY_CONFIG: Record<Priority, { label: string; className: string }> =
  {
    [Priority.CRITICAL]: {
      label: "Critical",
      className: "bg-red-600/20 text-red-300 border-red-600/40",
    },
    [Priority.HIGH]: {
      label: "High",
      className: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    },
    [Priority.MEDIUM]: {
      label: "Medium",
      className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    [Priority.LOW]: {
      label: "Low",
      className: "bg-muted text-muted-foreground border-border",
    },
  };

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = PRIORITY_CONFIG[priority];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      {config.label}
    </Badge>
  );
}

// ─── Technician Availability Badge ───────────────────────────────────────────

interface TechAvailabilityBadgeProps {
  availability:
    | TechnicianAvailability
    | "AVAILABLE"
    | "ON_JOB"
    | "OFFLINE"
    | "BREAK";
  className?: string;
}

const AVAILABILITY_CONFIG: Record<
  string,
  { label: string; className: string; dot: string; pulse?: boolean }
> = {
  AVAILABLE: {
    label: "Available",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-400",
    pulse: true,
  },
  ON_JOB: {
    label: "On Job",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dot: "bg-amber-400",
    pulse: true,
  },
  BREAK: {
    label: "Break",
    className: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    dot: "bg-blue-400",
    pulse: false,
  },
  OFFLINE: {
    label: "Offline",
    className: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
    dot: "bg-zinc-500",
    pulse: false,
  },
};

export function TechAvailabilityBadge({
  availability,
  className,
}: TechAvailabilityBadgeProps) {
  const key =
    typeof availability === "string" ? availability : String(availability);
  const config = AVAILABILITY_CONFIG[key] ?? AVAILABILITY_CONFIG.OFFLINE;
  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full shrink-0",
          config.dot,
          config.pulse && "animate-pulse",
        )}
      />
      {config.label}
    </Badge>
  );
}

// ─── Certification Status Badge ───────────────────────────────────────────────

interface CertStatusBadgeProps {
  status: "ACTIVE" | "EXPIRING" | "EXPIRED";
  className?: string;
}

const CERT_CONFIG = {
  ACTIVE: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  EXPIRING: {
    label: "Expiring Soon",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  EXPIRED: {
    label: "Expired",
    className: "bg-red-500/15 text-red-400 border-red-500/30",
  },
} as const;

export function CertStatusBadge({ status, className }: CertStatusBadgeProps) {
  const config = CERT_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 border font-mono transition-colors duration-200",
        config.className,
        className,
      )}
    >
      {config.label}
    </Badge>
  );
}

// ─── INR Amount Formatter ─────────────────────────────────────────────────────

interface InrAmountProps {
  /** Amount in paise (integer) or rupees (float) */
  amount: number;
  /** If true, amount is in paise and will be divided by 100 */
  paise?: boolean;
  /** Show decimal paise portion. Defaults to false. */
  showPaise?: boolean;
  className?: string;
}

/**
 * Formats a number using the Indian number system (lakhs/crores).
 * e.g. 123456 → ₹1,23,456  |  1234567 → ₹12,34,567
 */
export function InrAmount({
  amount,
  paise = false,
  showPaise = false,
  className,
}: InrAmountProps) {
  const rupees = paise ? amount / 100 : amount;
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: showPaise ? 2 : 0,
    maximumFractionDigits: showPaise ? 2 : 0,
  }).format(rupees);

  return (
    <span className={cn("font-mono tabular-nums", className)}>{formatted}</span>
  );
}

// ─── Progress Ring ────────────────────────────────────────────────────────────

interface ProgressRingProps {
  /** 0–100 */
  value: number;
  /** Diameter in px. Defaults to 48. */
  size?: number;
  /** Stroke width in px. Defaults to 4. */
  strokeWidth?: number;
  /** Stroke color (Tailwind-safe CSS value or oklch). Defaults to accent amber. */
  color?: string;
  /** Track color. Defaults to border. */
  trackColor?: string;
  /** Optional label rendered in the center */
  label?: React.ReactNode;
  className?: string;
}

/**
 * SVG circle progress indicator — used in KPI cards and compliance score tiles.
 *
 * Usage:
 *   <ProgressRing value={72} size={56} label={<span>72%</span>} />
 */
export function ProgressRing({
  value,
  size = 48,
  strokeWidth = 4,
  color = "oklch(var(--accent))",
  trackColor = "oklch(var(--border))",
  label,
  className,
}: ProgressRingProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedValue / 100) * circumference;

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* Fill */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </svg>
      {label && (
        <span className="absolute inset-0 flex items-center justify-center">
          {label}
        </span>
      )}
    </div>
  );
}
