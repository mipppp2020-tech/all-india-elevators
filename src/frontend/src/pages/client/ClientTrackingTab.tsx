import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useJobs } from "@/lib/useCanister";
import {
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Star,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Job } from "../../backend";
import { JobPriority, JobState } from "../../backend";

// Map backend JobState enum to display labels
const STATE_DISPLAY: Record<string, { label: string; index: number }> = {
  [JobState.requested]: { label: "1. REQUESTED", index: 0 },
  [JobState.acknowledged]: { label: "2. ACKNOWLEDGED", index: 1 },
  [JobState.assigned]: { label: "3. ASSIGNED", index: 2 },
  [JobState.enRoute]: { label: "4. EN ROUTE", index: 3 },
  [JobState.onSite]: { label: "5. ON SITE", index: 4 },
  [JobState.ppeCheck]: { label: "6. PPE CHECK", index: 5 },
  [JobState.inProgress]: { label: "7. WORK IN PROGRESS", index: 6 },
  [JobState.completed]: { label: "8. WORK COMPLETE", index: 7 },
  [JobState.invoiced]: { label: "9. PAYMENT PENDING", index: 8 },
  [JobState.pendingSig]: { label: "10. PAYMENT RELEASED", index: 9 },
  [JobState.closed]: { label: "11. CLOSED", index: 10 },
};

const ORDERED_STATES = [
  JobState.requested,
  JobState.acknowledged,
  JobState.assigned,
  JobState.enRoute,
  JobState.onSite,
  JobState.ppeCheck,
  JobState.inProgress,
  JobState.completed,
  JobState.invoiced,
  JobState.pendingSig,
  JobState.closed,
];

const ACTIVE_STATES = new Set([
  "requested",
  "acknowledged",
  "assigned",
  "enRoute",
  "onSite",
  "ppeCheck",
  "inProgress",
]);

function priorityBadgeClass(p: string): string {
  if (p === "emergency" || p === "high")
    return "bg-orange-500/15 text-orange-300 border-orange-500/30";
  if (p === "medium")
    return "bg-amber-500/15 text-amber-300 border-amber-500/30";
  return "bg-blue-500/15 text-blue-300 border-blue-500/30";
}

function stateColor(isCompleted: boolean, isActive: boolean) {
  if (isCompleted) return "text-emerald-400";
  if (isActive) return "text-accent";
  return "text-muted-foreground";
}

function roleColor(role: string) {
  if (role === "CLIENT") return "text-blue-400";
  if (role === "TECHNICIAN") return "text-amber-400";
  if (role === "SYSTEM") return "text-cyan-400";
  return "text-muted-foreground";
}

function roleBadge(role: string) {
  const colors: Record<string, string> = {
    CLIENT: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    TECHNICIAN: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    SYSTEM: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  };
  return (
    <Badge
      className={`text-[10px] ${colors[role] ?? "bg-muted text-muted-foreground border-border"}`}
    >
      {role}
    </Badge>
  );
}

function getStateActor(state: string) {
  const map: Record<string, { actor: string; role: string }> = {
    requested: { actor: "Client Portal submitted job request", role: "CLIENT" },
    acknowledged: { actor: "System acknowledged job request", role: "SYSTEM" },
    assigned: {
      actor: "System auto-dispatched nearest technician",
      role: "SYSTEM",
    },
    enRoute: {
      actor: "Technician confirmed pickup — en route",
      role: "TECHNICIAN",
    },
    onSite: {
      actor: "OTP verified — technician arrived on site",
      role: "TECHNICIAN",
    },
    ppeCheck: {
      actor: "YOLOv8 AI safety scan — Helmet ✓ Harness ✓",
      role: "SYSTEM",
    },
    inProgress: {
      actor: "Work started by assigned technician",
      role: "TECHNICIAN",
    },
    completed: {
      actor: "Technician logged work completion",
      role: "TECHNICIAN",
    },
    invoiced: {
      actor: "GST invoice generated — payment pending",
      role: "SYSTEM",
    },
    pendingSig: {
      actor: "DocuSign signature requested — awaiting client",
      role: "SYSTEM",
    },
    closed: {
      actor: "Audit trail sealed — immutable log generated",
      role: "SYSTEM",
    },
  };
  return map[state] ?? { actor: "State transition", role: "SYSTEM" };
}

function formatTimestamp(ts?: bigint): string {
  if (!ts) return "Pending";
  const ms = Number(ts) / 1_000_000; // nanoseconds → ms
  return new Date(ms).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getProgress(state: string): number {
  const idx = ORDERED_STATES.indexOf(state as JobState);
  if (idx < 0) return 0;
  return Math.round(((idx + 1) / ORDERED_STATES.length) * 100);
}

function JobTimeline({ job }: { job: Job }) {
  const currentIdx = ORDERED_STATES.indexOf(job.state as JobState);

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="font-display font-semibold text-foreground mb-2 flex items-center gap-2">
        <Clock className="h-4 w-4 text-accent" /> JOB-{String(job.id)} —
        11-State Job Lifecycle
      </h3>
      <div className="text-xs text-muted-foreground mb-4">
        Building {String(job.buildingId)} · Elevator {String(job.elevatorId)} ·{" "}
        {job.description}
      </div>
      {/* Progress Bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Overall Progress</span>
          <span className="font-mono font-bold text-foreground">
            {getProgress(job.state)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${getProgress(job.state)}%` }}
          />
        </div>
      </div>
      <div className="space-y-0">
        {ORDERED_STATES.map((state, idx) => {
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;
          const isPending = idx > currentIdx;
          const detail = getStateActor(state);
          const display = STATE_DISPLAY[state] ?? {
            label: state.toUpperCase(),
            index: idx,
          };

          return (
            <div
              key={state}
              className="flex gap-4"
              data-ocid={`client.tracking.state.${idx + 1}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`h-8 w-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-smooth ${isCompleted ? "border-emerald-500 bg-emerald-500/20" : isActive ? "border-accent bg-accent/20 ring-2 ring-accent/30" : "border-border bg-transparent"}`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 text-accent animate-spin" />
                  ) : (
                    <Circle className="h-3 w-3 text-muted-foreground" />
                  )}
                </div>
                {idx < ORDERED_STATES.length - 1 && (
                  <div
                    className={`w-0.5 h-8 mt-1 ${isCompleted ? "bg-emerald-500/40" : "bg-border"}`}
                  />
                )}
              </div>
              <div
                className={`pb-4 flex-1 min-w-0 ${isPending ? "opacity-40" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold tracking-wide ${stateColor(isCompleted, isActive)}`}
                  >
                    {display.label}
                  </span>
                  {!isPending && (
                    <div className="flex items-center gap-2 shrink-0">
                      {roleBadge(detail.role)}
                      <span className="text-xs text-muted-foreground">
                        {isCompleted || isActive
                          ? formatTimestamp(job.requestedAt)
                          : ""}
                      </span>
                    </div>
                  )}
                </div>
                {!isPending && (
                  <div className={`text-xs mt-0.5 ${roleColor(detail.role)}`}>
                    {detail.actor}
                  </div>
                )}
                {isPending && (
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Pending
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export function ClientTrackingTab() {
  const { data: allJobs = [], isLoading, refetch } = useJobs();
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Filter to active + recent jobs relevant to client view
  const trackingJobs = allJobs.filter(
    (j) =>
      ACTIVE_STATES.has(j.state as string) || j.state === JobState.completed,
  );

  // Auto-refetch every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30_000);
    return () => clearInterval(interval);
  }, [refetch]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, trackingJobs.length - 1));
  const job = trackingJobs[safeIdx] ?? null;

  if (isLoading) {
    return (
      <div className="space-y-4" data-ocid="client.tracking_tab">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} className="h-24 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-lg" />
      </div>
    );
  }

  if (trackingJobs.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 text-center space-y-3"
        data-ocid="client.tracking.empty_state"
      >
        <Clock className="h-12 w-12 text-muted-foreground" />
        <div className="font-display font-semibold text-foreground">
          No active jobs
        </div>
        <div className="text-sm text-muted-foreground">
          All jobs are completed or no jobs have been booked yet.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-ocid="client.tracking_tab">
      {/* Job Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {trackingJobs.map((j, i) => (
          <button
            type="button"
            key={String(j.id)}
            onClick={() => setSelectedIdx(i)}
            className={`text-left p-3 rounded-lg border transition-smooth ${safeIdx === i ? "border-accent bg-accent/10" : "border-border hover:border-accent/50 bg-card"}`}
            data-ocid={`client.tracking.job_card.${i + 1}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-xs font-bold text-accent">
                JOB-{String(j.id)}
              </span>
              <Badge
                className={`text-[10px] ${priorityBadgeClass(j.priority as string)}`}
              >
                {(j.priority as string).toUpperCase()}
              </Badge>
            </div>
            <div className="text-xs text-foreground font-semibold truncate">
              {j.description}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div
                className={`h-2 w-2 rounded-full ${ACTIVE_STATES.has(j.state as string) ? "bg-blue-400 animate-pulse" : "bg-emerald-400"}`}
              />
              <span
                className={`text-[10px] font-mono font-bold ${ACTIVE_STATES.has(j.state as string) ? "text-blue-400" : "text-emerald-400"}`}
              >
                {(j.state as string)
                  .replace(/([A-Z])/g, " $1")
                  .toUpperCase()
                  .trim()}
              </span>
            </div>
          </button>
        ))}
      </div>

      {job && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 11-State Timeline */}
          <div className="lg:col-span-2" data-ocid="client.tracking.timeline">
            <JobTimeline job={job} />
          </div>

          {/* Right Panel */}
          <div className="space-y-4">
            {/* Technician Card */}
            <Card
              className="bg-card border-border p-4"
              data-ocid="client.tracking.tech_card"
            >
              <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                <User className="h-4 w-4 text-accent" /> Assigned Technician
              </h3>
              {job.technicianId ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                      <span className="font-bold text-accent text-sm">TK</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm">
                        Tech #{String(job.technicianId)}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" /> 4.8 · IS
                        17900 Certified
                      </div>
                    </div>
                  </div>
                  <div className="text-xs space-y-1.5">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-3 w-3" /> Contact via platform
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3 w-3 text-muted-foreground mt-0.5 shrink-0" />
                      {ACTIVE_STATES.has(job.state as string) ? (
                        <span className="text-blue-400 animate-pulse">
                          En route to job site
                        </span>
                      ) : (
                        <span className="text-emerald-400">On site</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">
                        BIS Certified
                      </Badge>
                      <Badge className="bg-blue-500/15 text-blue-300 border-blue-500/30 text-[10px]">
                        NSDC-EL-2024
                      </Badge>
                      <Badge className="bg-purple-500/15 text-purple-300 border-purple-500/30 text-[10px]">
                        IS 17900
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs border-border gap-1"
                      data-ocid="client.tracking.call_technician"
                    >
                      <Phone className="h-3 w-3" /> Call
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 gap-1"
                      data-ocid="client.tracking.whatsapp_technician"
                    >
                      <span className="text-xs">💬</span> WhatsApp
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-muted-foreground bg-muted/30 rounded p-3 text-center">
                  <Loader2 className="h-4 w-4 animate-spin mx-auto mb-1 text-accent" />
                  Auto-assigning nearest available technician…
                </div>
              )}
            </Card>

            {/* Live Location */}
            <Card
              className="bg-card border-border p-4"
              data-ocid="client.tracking.map"
            >
              <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Live Location
              </h3>
              <div className="relative h-36 rounded-lg overflow-hidden bg-muted/50 border border-border flex items-center justify-center">
                <div className="text-center text-xs text-muted-foreground space-y-1">
                  <MapPin className="h-6 w-6 text-accent mx-auto" />
                  <div className="font-semibold">Google Maps JS API</div>
                  <div className="font-mono text-[10px]">
                    Building #{String(job.buildingId)}
                  </div>
                  {ACTIVE_STATES.has(job.state as string) && (
                    <div className="text-blue-400 text-[10px]">
                      Technician En Route
                    </div>
                  )}
                </div>
                {ACTIVE_STATES.has(job.state as string) && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-500/15 text-blue-300 border-blue-500/30 text-[10px] animate-pulse">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mr-1 animate-pulse inline-block" />
                      LIVE
                    </Badge>
                  </div>
                )}
              </div>
            </Card>

            {/* SLA Timer */}
            <Card
              className="bg-card border-border p-4"
              data-ocid="client.tracking.sla_timer"
            >
              <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400" /> SLA Timer —{" "}
                {(job.priority as string).toUpperCase()}
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SLA Window</span>
                  <span className="font-mono text-foreground">
                    {(job.priority as string) === "emergency"
                      ? "2h 00m"
                      : (job.priority as string) === "high"
                        ? "4h 00m"
                        : (job.priority as string) === "medium"
                          ? "24h 00m"
                          : "48h 00m"}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-amber-400 h-2 rounded-full"
                    style={{ width: `${getProgress(job.state)}%` }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Job Created</span>
                  <span className="font-mono text-amber-400">
                    {formatTimestamp(job.requestedAt)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current State</span>
                  <span className="font-mono text-emerald-400">
                    {(job.state as string).replace(/([A-Z])/g, " $1").trim()}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
