import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { predictiveAlerts } from "@/data/mockData";
import type { PredictiveAlert } from "@/types";
import {
  AlertTriangle,
  Brain,
  Calendar,
  CheckCircle,
  Cpu,
  FileWarning,
  ShieldAlert,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// Enriched predictive alerts with spec-required examples
const ENRICHED_ALERTS: (PredictiveAlert & {
  elevatorIdDisplay: string;
  location: string;
  daysUntilFailure: number;
})[] = [
  {
    id: "pa-bf1",
    elevatorId: "e-kon-b12",
    elevatorTag: "KON-B12-E3",
    elevatorIdDisplay: "KON-B12-E3",
    location: "Bandra West, Mumbai",
    buildingId: "b7",
    buildingName: "KONE BKC Tower Block B12",
    alertType: "BEARING_FAILURE",
    severity: "HIGH",
    predictedFailureDate: "2025-12-26",
    daysUntilFailure: 12,
    confidence: 0.87,
    recommendedAction:
      "Schedule immediate bearing replacement service. Estimated downtime 4–6 hrs.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-14T06:00:00Z",
  },
  {
    id: "pa-mo1",
    elevatorId: "e-obr-m",
    elevatorTag: "OBR-M-E1",
    elevatorIdDisplay: "OBR-M-E1",
    location: "Marine Lines, Mumbai",
    buildingId: "b12",
    buildingName: "Oberoi International Centre",
    alertType: "MOTOR_OVERLOAD",
    severity: "HIGH",
    predictedFailureDate: "2025-12-20",
    daysUntilFailure: 6,
    confidence: 0.81,
    recommendedAction:
      "Reduce load capacity temporarily. Inspect motor windings and thermal protection relay.",
    mlModel: "BigQuery ML — Safety Critical v1.9",
    createdAt: "2025-12-14T08:30:00Z",
  },
  {
    id: "pa-ol1",
    elevatorId: "e-pre-k",
    elevatorTag: "PRE-K-E2",
    elevatorIdDisplay: "PRE-K-E2",
    location: "Koramangala, Bengaluru",
    buildingId: "b4",
    buildingName: "Prestige Koramangala Heights",
    alertType: "OIL_LEAK",
    severity: "HIGH",
    predictedFailureDate: "2025-12-22",
    daysUntilFailure: 8,
    confidence: 0.78,
    recommendedAction:
      "Inspect hydraulic cylinder and valve unit for micro-fractures. Top up hydraulic fluid. URGENT.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-13T14:30:00Z",
  },
  {
    id: "pa-bw1",
    elevatorId: "e-god-p",
    elevatorTag: "GOD-P-E1",
    elevatorIdDisplay: "GOD-P-E1",
    location: "Hinjewadi, Pune",
    buildingId: "b9",
    buildingName: "Godrej IT Park Phase 3",
    alertType: "BRAKE_WEAR",
    severity: "MEDIUM",
    predictedFailureDate: "2026-01-06",
    daysUntilFailure: 23,
    confidence: 0.65,
    recommendedAction:
      "Schedule brake lining inspection at next AMC visit. Test emergency braking before then.",
    mlModel: "BigQuery ML — Safety Critical v1.9",
    createdAt: "2025-12-14T05:00:00Z",
  },
  {
    id: "pa-ds1",
    elevatorId: "e-emb-14",
    elevatorTag: "EMT-L02",
    elevatorIdDisplay: "EMT-L02",
    location: "Hebbal, Bengaluru",
    buildingId: "b10",
    buildingName: "Embassy Manyata Tech Park Block F",
    alertType: "DOOR_SENSOR",
    severity: "LOW",
    predictedFailureDate: "2026-01-18",
    daysUntilFailure: 35,
    confidence: 0.72,
    recommendedAction:
      "Calibrate door photocell sensors. Check door motor torque values at scheduled AMC.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-12T11:15:00Z",
  },
  {
    id: "pa-bf2",
    elevatorId: "e-dlf-a2",
    elevatorTag: "DCC-A-L02",
    elevatorIdDisplay: "DCC-A-L02",
    location: "DLF Phase 2, Gurugram",
    buildingId: "b1",
    buildingName: "DLF Cyber City Tower A",
    alertType: "BEARING_FAILURE",
    severity: "MEDIUM",
    predictedFailureDate: "2026-01-01",
    daysUntilFailure: 18,
    confidence: 0.71,
    recommendedAction:
      "Monitor vibration levels weekly. Schedule preventive bearing replacement at next AMC visit.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-11T09:00:00Z",
  },
  {
    id: "pa-ol2",
    elevatorId: "e-dlf-b",
    elevatorTag: "DHC-B-L01",
    elevatorIdDisplay: "DHC-B-L01",
    location: "Golf Course Road, Gurugram",
    buildingId: "b2",
    buildingName: "DLF Horizon Center Block B",
    alertType: "OIL_LEAK",
    severity: "MEDIUM",
    predictedFailureDate: "2025-12-28",
    daysUntilFailure: 14,
    confidence: 0.68,
    recommendedAction:
      "Inspect hydraulic lines at top landing. Minor seepage detected. Refill and reseal.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-13T16:45:00Z",
  },
  {
    id: "pa-ds2",
    elevatorId: "e-obr-g",
    elevatorTag: "OGG-L01",
    elevatorIdDisplay: "OGG-L01",
    location: "Goregaon, Mumbai",
    buildingId: "b13",
    buildingName: "Oberoi Realty Goregaon Campus",
    alertType: "DOOR_SENSOR",
    severity: "HIGH",
    predictedFailureDate: "2025-12-19",
    daysUntilFailure: 5,
    confidence: 0.84,
    recommendedAction:
      "Replace door sensor module on Floor 12. Photocell misalignment detected at 94ms delay.",
    mlModel: "BigQuery ML — Elevator Failure v2.1",
    createdAt: "2025-12-14T07:00:00Z",
  },
  {
    id: "pa-bw2",
    elevatorId: "e-pre-s",
    elevatorTag: "PST-L01",
    elevatorIdDisplay: "PST-L01",
    location: "Whitefield, Bengaluru",
    buildingId: "b5",
    buildingName: "Prestige Shantiniketan Tower",
    alertType: "BRAKE_WEAR",
    severity: "LOW",
    predictedFailureDate: "2026-01-12",
    daysUntilFailure: 29,
    confidence: 0.55,
    recommendedAction:
      "Routine brake inspection at next scheduled visit. No immediate action needed.",
    mlModel: "BigQuery ML — Safety Critical v1.9",
    createdAt: "2025-12-10T13:00:00Z",
  },
  {
    id: "pa-mo2",
    elevatorId: "e-god-em",
    elevatorTag: "GMH-L01",
    elevatorIdDisplay: "GMH-L01",
    location: "Worli Sea Face, Mumbai",
    buildingId: "b9",
    buildingName: "Godrej One Mahalaxmi",
    alertType: "MOTOR_OVERLOAD",
    severity: "MEDIUM",
    predictedFailureDate: "2025-12-27",
    daysUntilFailure: 13,
    confidence: 0.73,
    recommendedAction:
      "Check motor contactors and thermal relay. Verify ventilation ducts are clear of debris.",
    mlModel: "BigQuery ML — Safety Critical v1.9",
    createdAt: "2025-12-13T10:00:00Z",
  },
];

function SeverityBadge({
  severity,
}: { severity: PredictiveAlert["severity"] }) {
  if (severity === "HIGH")
    return (
      <Badge
        variant="outline"
        className="border-red-500/40 text-red-400 bg-red-500/10 text-[9px] font-mono px-1.5 py-0 flex items-center gap-1"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
        HIGH
      </Badge>
    );
  if (severity === "MEDIUM")
    return (
      <Badge
        variant="outline"
        className="border-amber-500/40 text-amber-400 bg-amber-500/10 text-[9px] font-mono px-1.5 py-0 flex items-center gap-1"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        MEDIUM
      </Badge>
    );
  return (
    <Badge
      variant="outline"
      className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono px-1.5 py-0"
    >
      LOW
    </Badge>
  );
}

const ALERT_TYPE_META: Record<
  PredictiveAlert["alertType"],
  { label: string; color: string; icon: React.ElementType }
> = {
  BEARING_FAILURE: {
    label: "Bearing Failure",
    color: "text-red-400",
    icon: ShieldAlert,
  },
  OIL_LEAK: { label: "Oil Leak", color: "text-orange-400", icon: FileWarning },
  BRAKE_WEAR: { label: "Brake Wear", color: "text-red-400", icon: Wrench },
  DOOR_SENSOR: {
    label: "Door Sensor Fault",
    color: "text-amber-400",
    icon: AlertTriangle,
  },
  MOTOR_OVERLOAD: {
    label: "Motor Overload",
    color: "text-red-400",
    icon: Cpu,
  },
};

function ConfidenceBar({ confidence }: { confidence: number }) {
  const pct = Math.round(confidence * 100);
  const color =
    pct >= 85 ? "bg-red-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted/40 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[9px] font-mono text-muted-foreground font-semibold w-8 text-right">
        {pct}%
      </span>
    </div>
  );
}

export default function PredictiveTab() {
  const criticalCount = ENRICHED_ALERTS.filter(
    (a) => a.severity === "HIGH",
  ).length;
  const thisWeekCount = ENRICHED_ALERTS.filter(
    (a) => a.daysUntilFailure <= 7,
  ).length;
  const criticalThisWeek = ENRICHED_ALERTS.filter(
    (a) => a.daysUntilFailure <= 7 && a.severity === "HIGH",
  ).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      data-ocid="admin.predictive_tab"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shrink-0">
          <Brain className="h-5 w-5 text-indigo-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-display font-bold text-foreground">
            BigQuery ML — Predictive Maintenance Alerts
          </p>
          <p className="text-[10px] font-mono text-muted-foreground">
            AI-powered failure prediction from IoT sensor telemetry · BigQuery
            ML + Vertex AI Gemini · YOLOv8 v2.1
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-[9px] font-mono text-muted-foreground/60">
            Last model run
          </p>
          <p className="text-[10px] font-mono text-indigo-400">
            14 Apr, 06:00 IST
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          {
            label: "Total Alerts",
            value: ENRICHED_ALERTS.length,
            color: "text-foreground",
            icon: AlertTriangle,
            bg: "bg-muted/20 border-border",
          },
          {
            label: "High Severity",
            value: criticalCount,
            color: "text-red-400",
            icon: Zap,
            bg: "bg-red-500/10 border-red-500/30",
          },
          {
            label: "Predicted ≤7 Days",
            value: thisWeekCount,
            color: "text-amber-400",
            icon: Calendar,
            bg: "bg-amber-500/10 border-amber-500/30",
          },
          {
            label: "Critical This Week",
            value: criticalThisWeek,
            color: "text-rose-400",
            icon: ShieldAlert,
            bg: "bg-rose-500/10 border-rose-500/30",
          },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card
              key={s.label}
              className={`p-3 border ${s.bg}`}
              data-ocid={`admin.predictive.stat.${s.label.toLowerCase().replace(/[^a-z]/g, "_")}`}
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${s.color} shrink-0`} />
                <div>
                  <p className={`text-2xl font-display font-bold ${s.color}`}>
                    {s.value}
                  </p>
                  <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide leading-tight">
                    {s.label}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Alert cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ENRICHED_ALERTS.map((alert, idx) => {
          const meta = ALERT_TYPE_META[alert.alertType];
          const AlertIcon = meta.icon;
          const borderCls =
            alert.severity === "HIGH"
              ? "border-red-500/30"
              : alert.severity === "MEDIUM"
                ? "border-amber-500/20"
                : "border-border";

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              data-ocid={`admin.predictive.alert.item.${idx + 1}`}
            >
              <Card className={`p-4 bg-card border ${borderCls} h-full`}>
                {/* Header row */}
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <SeverityBadge severity={alert.severity} />
                      <div className="flex items-center gap-1">
                        <AlertIcon
                          className={`h-3.5 w-3.5 ${meta.color} shrink-0`}
                        />
                        <span
                          className={`font-mono text-[11px] font-semibold ${meta.color}`}
                        >
                          {meta.label}
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-foreground font-semibold truncate">
                      {alert.buildingName}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground/70">
                      {alert.location}
                    </p>
                    <p className="text-[10px] font-mono text-primary font-bold">
                      {alert.elevatorIdDisplay}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge
                      variant="outline"
                      className="border-indigo-500/30 text-indigo-400/80 text-[8px] font-mono px-1.5 py-0 mb-1 block"
                    >
                      {alert.mlModel.replace("BigQuery ML — ", "")}
                    </Badge>
                    <div
                      className={`text-[10px] font-mono font-bold ${alert.daysUntilFailure <= 7 ? "text-red-400" : alert.daysUntilFailure <= 14 ? "text-amber-400" : "text-muted-foreground"}`}
                    >
                      {alert.daysUntilFailure}d left
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3 text-muted-foreground/60 shrink-0" />
                    <p className="text-[10px] font-mono text-muted-foreground">
                      Predicted failure:{" "}
                      <span
                        className={`font-semibold ${alert.severity === "HIGH" ? "text-red-400" : "text-amber-400"}`}
                      >
                        {alert.predictedFailureDate}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <TrendingUp className="h-3 w-3 text-muted-foreground/60 shrink-0 mt-0.5" />
                    <p className="text-[10px] font-mono text-muted-foreground leading-relaxed">
                      {alert.recommendedAction}
                    </p>
                  </div>
                </div>

                {/* Confidence bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wide">
                      ML Confidence
                    </p>
                    <p className="text-[9px] font-mono text-muted-foreground/50">
                      {alert.mlModel.split(" v")[1]
                        ? `v${alert.mlModel.split(" v")[1]}`
                        : ""}
                    </p>
                  </div>
                  <ConfidenceBar confidence={alert.confidence} />
                </div>

                {/* CTA buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    className={`text-[10px] font-mono h-7 px-3 font-bold flex-1 ${
                      alert.severity === "HIGH"
                        ? "bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30"
                        : "bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20"
                    }`}
                    data-ocid={`admin.predictive.raise_amc_job.${idx + 1}`}
                  >
                    <Zap className="h-3 w-3 mr-1.5" />
                    Raise AMC Job
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-[10px] font-mono h-7 px-3 border-indigo-500/30 text-indigo-400/80 hover:bg-indigo-500/10"
                    data-ocid={`admin.predictive.raise_warranty_job.${idx + 1}`}
                  >
                    Raise Warranty Job
                  </Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
