import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAMCContracts, useBuildings, useJobs } from "@/lib/useCanister";
import {
  AlertTriangle,
  BookOpen,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Layers,
  QrCode,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { Job } from "../../backend";
import { AMCStatus as AMCStatusEnum } from "../../backend";

const ACTIVITY_FEED = [
  {
    id: 1,
    time: "10:32 AM",
    event:
      "Job #JOB-2024-0847 — Rajesh Kumar Sharma en route to DLF Cyber City",
    type: "progress",
  },
  {
    id: 2,
    time: "09:55 AM",
    event: "PPE check passed (YOLOv8) — Job #JOB-2024-0841 at Prestige Central",
    type: "onsite",
  },
  {
    id: 3,
    time: "09:20 AM",
    event: "Emergency SOS resolved — Oberoi Nariman Point, passenger safe",
    type: "resolved",
  },
  {
    id: 4,
    time: "08:45 AM",
    event: "IS 17900:2025 compliance check passed — Embassy Tech Village B1-E3",
    type: "compliance",
  },
  {
    id: 5,
    time: "08:30 AM",
    event: "GST invoice INV-2024-1052 generated — ₹10,030 pending payment",
    type: "invoice",
  },
];

const ACTIVE_JOB_STATES = new Set([
  "requested",
  "assigned",
  "enRoute",
  "onSite",
  "ppeCheck",
  "inProgress",
  "acknowledged",
]);

function complianceBadge(status: "COMPLIANT" | "PENDING" | "NON_COMPLIANT") {
  if (status === "COMPLIANT")
    return (
      <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">
        COMPLIANT
      </Badge>
    );
  if (status === "PENDING")
    return (
      <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[10px]">
        PENDING
      </Badge>
    );
  return (
    <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[10px]">
      NON-COMPLIANT
    </Badge>
  );
}

function activityColor(type: string) {
  if (type === "resolved") return "text-emerald-400";
  if (type === "invoice") return "text-amber-400";
  if (type === "progress" || type === "onsite") return "text-blue-400";
  if (type === "compliance") return "text-cyan-400";
  return "text-muted-foreground";
}

function getActiveJobCount(jobs: Job[], buildingId: bigint): number {
  return jobs.filter(
    (j) =>
      j.buildingId === buildingId && ACTIVE_JOB_STATES.has(j.state as string),
  ).length;
}

export function ClientDashboardTab({
  onNavigate,
}: { onNavigate: (tab: string) => void }) {
  const { data: buildings = [], isLoading: loadingBuildings } = useBuildings();
  const { data: jobs = [], isLoading: loadingJobs } = useJobs();
  const { data: amcContracts = [], isLoading: loadingAMC } = useAMCContracts();

  const totalElevators = buildings.reduce(
    (s, b) => s + Number(b.elevatorCount),
    0,
  );
  const totalActiveJobs = jobs.filter((j) =>
    ACTIVE_JOB_STATES.has(j.state as string),
  ).length;
  const totalActiveAMC = amcContracts.filter(
    (c) => c.status === AMCStatusEnum.active,
  ).length;
  const hasEmergency = jobs.some(
    (j) =>
      (j.priority as string) === "emergency" &&
      ACTIVE_JOB_STATES.has(j.state as string),
  );

  const isLoading = loadingBuildings || loadingJobs || loadingAMC;

  const quickStats = [
    {
      label: "Total Buildings",
      value: String(buildings.length),
      icon: Building2,
      color: "text-blue-400",
      bg: "bg-blue-500/15",
    },
    {
      label: "Total Elevators",
      value: String(totalElevators),
      icon: Layers,
      color: "text-accent",
      bg: "bg-accent/15",
    },
    {
      label: "Active Jobs",
      value: String(totalActiveJobs),
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/15",
    },
    {
      label: "AMC Active",
      value: String(totalActiveAMC),
      icon: CalendarCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/15",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="client.dashboard.kpi_section"
      >
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="bg-card border-border p-5 flex items-center gap-4 card-hover"
            >
              <div
                className={`h-11 w-11 rounded-lg ${stat.bg} flex items-center justify-center`}
              >
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <div className={`text-2xl font-bold font-mono ${stat.color}`}>
                  {isLoading ? <Skeleton className="h-7 w-10" /> : stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        data-ocid="client.dashboard.quick_actions"
      >
        <Button
          className="btn-primary h-12 flex-col gap-1 text-xs"
          onClick={() => onNavigate("book")}
          data-ocid="client.dashboard.book_job_button"
        >
          <BookOpen className="h-4 w-4" /> Book a Job
        </Button>
        <Button
          variant="outline"
          className="border-border h-12 flex-col gap-1 text-xs hover:border-accent/50"
          onClick={() => onNavigate("tracking")}
          data-ocid="client.dashboard.track_jobs_button"
        >
          <Zap className="h-4 w-4 text-accent" /> Track Live Jobs
        </Button>
        <Button
          variant="outline"
          className="border-border h-12 flex-col gap-1 text-xs hover:border-accent/50"
          onClick={() => onNavigate("compliance")}
          data-ocid="client.dashboard.compliance_button"
        >
          <Shield className="h-4 w-4 text-accent" /> View Compliance
        </Button>
        <Button
          variant="outline"
          className="border-border h-12 flex-col gap-1 text-xs hover:border-accent/50"
          onClick={() => onNavigate("assets")}
          data-ocid="client.dashboard.qr_button"
        >
          <QrCode className="h-4 w-4 text-accent" /> Raise QR Job
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Buildings Grid */}
        <div
          className="lg:col-span-2 space-y-3"
          data-ocid="client.buildings.list"
        >
          <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
            <Building2 className="h-4 w-4 text-accent" /> Buildings (
            {isLoading ? "…" : buildings.length})
          </h3>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <Skeleton key={n} className="h-32 rounded-lg" />
              ))}
            </div>
          ) : buildings.length === 0 ? (
            <Card
              className="bg-card border-border p-8 text-center"
              data-ocid="client.buildings.empty_state"
            >
              <Building2 className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">
                No buildings registered yet.
              </div>
              <Button
                size="sm"
                className="btn-primary mt-3"
                onClick={() => onNavigate("assets")}
              >
                Add Building
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {buildings.map((b, i) => {
                const activeJobs = getActiveJobCount(jobs, b.id);
                return (
                  <Card
                    key={String(b.id)}
                    className="bg-card border-border p-4 card-hover"
                    data-ocid={`client.buildings.item.${i + 1}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-sm text-foreground">
                          {b.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {b.address}, {b.city}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {b.state}
                        </div>
                      </div>
                      <div className="ml-2 shrink-0">
                        {complianceBadge("COMPLIANT")}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="text-muted-foreground">
                        {Number(b.elevatorCount)} elevators
                      </span>
                      {activeJobs > 0 ? (
                        <Badge className="bg-blue-500/15 text-blue-300 border-blue-500/30 text-[10px]">
                          {activeJobs} active job{activeJobs > 1 ? "s" : ""}
                        </Badge>
                      ) : (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> All clear
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full text-xs h-7 mt-3 border-border hover:bg-accent hover:text-accent-foreground transition-smooth"
                      onClick={() => onNavigate("assets")}
                      data-ocid={`client.buildings.view_elevators.${i + 1}`}
                    >
                      View Elevators
                    </Button>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Activity Feed */}
          <Card
            className="bg-card border-border p-4"
            data-ocid="client.activity_feed"
          >
            <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" /> Recent Activity
            </h3>
            <div className="space-y-3">
              {ACTIVITY_FEED.map((item) => (
                <div key={item.id} className="flex gap-2.5 text-xs">
                  <span className="text-muted-foreground shrink-0 w-16">
                    {item.time}
                  </span>
                  <span className={activityColor(item.type)}>{item.event}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Compliance Summary */}
          <Card className="bg-card border-border p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-accent" /> IS 17900:2025 Summary
            </h3>
            <div className="space-y-2.5 text-xs">
              {[
                {
                  label: "Fully Compliant",
                  count: isLoading ? "—" : buildings.length,
                  color: "text-emerald-400",
                },
                {
                  label: "Pending Review",
                  count: isLoading ? "—" : 0,
                  color: "text-amber-400",
                },
                {
                  label: "Non-Compliant",
                  count: isLoading ? "—" : 0,
                  color: "text-red-400",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className={`font-mono font-bold ${item.color}`}>
                    {item.count} buildings
                  </span>
                </div>
              ))}
              <div className="border-t border-border pt-2 mt-1">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    BIS Certification
                  </span>
                  <Badge className="bg-blue-500/15 text-blue-300 border-blue-500/30 text-[10px]">
                    Valid Dec 2025
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Emergency Alert */}
          {hasEmergency && (
            <Card className="bg-amber-500/5 border-amber-500/30 p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <div className="font-semibold text-amber-300 mb-1">
                    Action Required
                  </div>
                  <div className="text-muted-foreground">
                    Emergency job active — immediate response needed.
                  </div>
                  <Button
                    size="sm"
                    className="mt-2 h-6 text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                    variant="outline"
                    onClick={() => onNavigate("tracking")}
                    data-ocid="client.dashboard.alert_book_button"
                  >
                    Track Now
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Compliance Score */}
          <Card className="bg-card border-border p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" /> Compliance
              Score
            </h3>
            <div className="text-3xl font-bold font-mono text-emerald-400 mb-1">
              {isLoading ? <Skeleton className="h-9 w-16" /> : "84%"}
            </div>
            <div className="text-xs text-muted-foreground mb-2">
              Across {totalElevators} elevators · {buildings.length} buildings
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full"
                style={{ width: "84%" }}
              />
            </div>
            <div className="text-[10px] text-muted-foreground mt-1.5">
              IS 17900:2025 BIS Standard
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
