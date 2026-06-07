import { JobTypeBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  jobs as initialJobs,
  technicians as mockTechnicians,
} from "@/data/mockData";
import {
  useAdminOverride,
  useJobs,
  useTechnicians,
  useUpdateJobState,
} from "@/lib/useCanister";
import type { Job, JobState } from "@/types";
import { JOB_STATE_ORDER, JobType } from "@/types";
import { Filter, MoreHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KANBAN_COLUMNS } from "./adminShared";

// ─── Normalize backend camelCase state to frontend SCREAMING_SNAKE ───────────
// Backend returns e.g. "enRoute"; frontend enum uses "EN_ROUTE".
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

// ─── Tech Avatar ──────────────────────────────────────────────────────────────

const AVATAR_COLORS = [
  "bg-amber-500/20 border-amber-500/30 text-amber-400",
  "bg-sky-500/20 border-sky-500/30 text-sky-400",
  "bg-emerald-500/20 border-emerald-500/30 text-emerald-400",
  "bg-purple-500/20 border-purple-500/30 text-purple-400",
  "bg-rose-500/20 border-rose-500/30 text-rose-400",
  "bg-teal-500/20 border-teal-500/30 text-teal-400",
];

function TechAvatar({ name, id }: { name: string; id: string }) {
  const idx = id.replace(/\D/g, "").slice(-1);
  const colorClass = AVATAR_COLORS[Number(idx) % AVATAR_COLORS.length];
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div
      className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${colorClass}`}
    >
      <span className="text-[8px] font-bold">{initials}</span>
    </div>
  );
}

// ─── State label helpers ──────────────────────────────────────────────────────

function getStateLabel(state: JobState): string {
  const col = KANBAN_COLUMNS.find((c) => c.state === state);
  if (col) return col.label;
  return state.replace(/_/g, " ");
}

function getStateBadgeClass(state: JobState): string {
  const col = KANBAN_COLUMNS.find((c) => c.state === state);
  return col
    ? col.headerColor
    : "bg-muted/40 text-muted-foreground border-border";
}

// ─── Override confirmation modal ──────────────────────────────────────────────

interface OverrideModalProps {
  job: Job;
  targetState: JobState;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
  isPending?: boolean;
}

function OverrideModal({
  job,
  targetState,
  onConfirm,
  onCancel,
  isPending,
}: OverrideModalProps) {
  const [reason, setReason] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isValid = reason.trim().length >= 10;

  useEffect(() => {
    inputRef.current?.focus();
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
      if (e.key === "Enter" && !e.shiftKey && isValid) {
        e.preventDefault();
        onConfirm(reason.trim());
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isValid, onCancel, onConfirm, reason]);

  return (
    <dialog
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm w-full h-full max-w-none max-h-none m-0 p-0 border-0"
      data-ocid="admin.override.dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onCancel();
      }}
      open
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 8 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-md bg-card border border-amber-500/30 rounded-xl p-6 shadow-2xl mx-4"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-foreground font-display">
            Admin State Override
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="p-1 rounded hover:bg-muted/40 text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="admin.override.close_button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Job meta */}
        <div className="mb-4 p-3 rounded-lg bg-muted/20 border border-border">
          <p className="text-[10px] font-mono text-primary font-bold mb-1">
            #{job.jobNumber.replace("LOS-2025-", "JOB-2025-")}
          </p>
          <p className="text-xs text-foreground font-semibold truncate">
            {job.buildingName}
          </p>
          <p className="text-[10px] font-mono text-muted-foreground">
            {job.elevatorTag}
          </p>
        </div>

        {/* State transition arrow */}
        <div className="flex items-center gap-2 mb-4">
          <span
            className={`text-[9px] font-mono font-bold px-2 py-1 rounded border ${getStateBadgeClass(job.state)}`}
          >
            {getStateLabel(job.state)}
          </span>
          <span className="text-muted-foreground text-xs">→</span>
          <span
            className={`text-[9px] font-mono font-bold px-2 py-1 rounded border ${getStateBadgeClass(targetState)}`}
          >
            {getStateLabel(targetState)}
          </span>
        </div>

        {/* Reason input */}
        <div className="mb-4">
          <label
            htmlFor="override-reason"
            className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block mb-1.5"
          >
            Override Reason <span className="text-red-400">*</span>
            <span className="text-muted-foreground/40 ml-1">
              (min 10 chars)
            </span>
          </label>
          <textarea
            id="override-reason"
            ref={inputRef}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder="e.g. Technician no-show — reassigning to backup. Client escalation."
            className="w-full text-xs font-mono bg-muted/20 border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:ring-1 focus:ring-amber-400/60 focus:border-amber-400/40 resize-none"
            data-ocid="admin.override.reason_input"
          />
          <div className="flex items-center justify-between mt-1">
            <span
              className={`text-[9px] font-mono ${reason.trim().length >= 10 ? "text-emerald-400/70" : "text-muted-foreground/40"}`}
            >
              {reason.trim().length}/10 chars minimum
            </span>
            {!isValid && reason.length > 0 && (
              <span className="text-[9px] font-mono text-amber-400/70">
                Keep typing…
              </span>
            )}
          </div>
        </div>

        {/* Preset reasons */}
        <div className="flex flex-wrap gap-1 mb-4">
          {[
            "Technician No-Show",
            "Client Request",
            "Emergency Priority",
            "Compliance Hold",
            "System Error",
          ].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setReason(r)}
              className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-amber-500/30 text-amber-400/70 hover:text-amber-400 hover:border-amber-500/60 hover:bg-amber-500/10 transition-colors"
            >
              {r}
            </button>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="flex-1 text-xs font-mono"
            data-ocid="admin.override.cancel_button"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => isValid && onConfirm(reason.trim())}
            disabled={!isValid || isPending}
            className="flex-1 text-xs font-mono bg-amber-500 hover:bg-amber-400 text-black font-bold disabled:opacity-40"
            data-ocid="admin.override.confirm_button"
          >
            {isPending ? "Saving…" : "Confirm Override"}
          </Button>
        </div>
        <p className="text-[8px] font-mono text-muted-foreground/30 text-center mt-2">
          Enter = confirm · Escape = cancel
        </p>
      </motion.div>
    </dialog>
  );
}

// ─── State override menu ──────────────────────────────────────────────────────

interface OverrideMenuProps {
  job: Job;
  onSelect: (state: JobState) => void;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLElement | null>;
}

function OverrideMenu({
  job,
  onSelect,
  onClose,
  anchorRef,
}: OverrideMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose, anchorRef]);

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-6 z-30 bg-card border border-border rounded-lg shadow-2xl py-1 w-44 overflow-hidden"
      data-ocid="admin.override.dropdown_menu"
    >
      <p className="text-[8px] font-mono text-muted-foreground/50 uppercase tracking-widest px-2.5 py-1 border-b border-border">
        Override to state
      </p>
      {JOB_STATE_ORDER.map((state) => {
        const isActive = state === job.state;
        const col = KANBAN_COLUMNS.find((c) => c.state === state);
        const label = col ? col.label : state.replace(/_/g, " ");
        return (
          <button
            key={state}
            type="button"
            onClick={() => !isActive && onSelect(state)}
            disabled={isActive}
            className={`w-full text-left px-2.5 py-1.5 text-[9px] font-mono flex items-center gap-1.5 transition-colors ${
              isActive
                ? "text-muted-foreground/30 cursor-default"
                : "hover:bg-amber-500/10 hover:text-amber-300 text-foreground/80"
            }`}
          >
            {isActive && (
              <span className="h-1 w-1 rounded-full bg-amber-400 shrink-0" />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ─── Kanban card ──────────────────────────────────────────────────────────────

interface KanbanCardProps {
  job: JobWithOverride;
  onViewJob: (j: Job) => void;
  colState: string;
  idx: number;
  onOverrideRequest: (job: Job, state: JobState) => void;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent, jobId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  isAnimatingIn: boolean;
}

function KanbanCard({
  job,
  onViewJob,
  colState,
  idx,
  onOverrideRequest,
  isDragging,
  onDragStart,
  onDragEnd,
  isAnimatingIn,
}: KanbanCardProps) {
  const tech = mockTechnicians.find((t) => t.id === job.technicianId);
  const isEmergency = job.type === JobType.EMERGENCY;
  const isCritical = job.priority === "CRITICAL";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const elapsed = (() => {
    const diff = Date.now() - new Date(job.updatedAt).getTime();
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  })();

  function handleContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    setMenuOpen(true);
  }

  function handleMenuSelect(state: JobState) {
    setMenuOpen(false);
    onOverrideRequest(job, state);
  }

  return (
    <motion.div
      layout
      initial={isAnimatingIn ? { opacity: 0, x: 20 } : false}
      animate={{
        opacity: isDragging ? 0.45 : 1,
        x: 0,
        scale: isDragging ? 0.96 : 1,
      }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22 }}
      className={`relative ${isDragging ? "ring-2 ring-amber-400/70" : ""}`}
      draggable
      onDragStart={(e) => onDragStart(e as unknown as React.DragEvent, job.id)}
      onDragEnd={(e) => onDragEnd(e as unknown as React.DragEvent)}
      onContextMenu={handleContextMenu}
    >
      <button
        type="button"
        onClick={() => onViewJob(job)}
        className={`w-full text-left p-2.5 rounded-lg border bg-card cursor-grab active:cursor-grabbing hover:border-primary/40 transition-smooth group relative ${
          isDragging ? "opacity-50 scale-95" : ""
        } ${
          isCritical
            ? "border-red-500/50 bg-red-500/5"
            : isEmergency
              ? "border-red-500/30 bg-red-500/5"
              : "border-border"
        } ${isEmergency ? "ring-1 ring-red-500/20" : ""}`}
        data-ocid={`admin.dispatch.${colState.toLowerCase()}.card.${idx + 1}`}
      >
        {isEmergency && (
          <span className="absolute inset-0 rounded-lg ring-2 ring-red-500/30 animate-pulse pointer-events-none" />
        )}
        <div className="flex items-start justify-between gap-1 mb-1.5">
          <span className="text-[9px] font-mono text-primary font-bold leading-tight group-hover:text-amber-400 transition-colors truncate">
            #
            {job.jobNumber
              .replace("LOS-2025-0", "JOB-2025-0")
              .replace("LOS-2025-", "JOB-2025-")}
          </span>
          <JobTypeBadge
            type={job.type}
            className="text-[8px] px-1 py-0 shrink-0"
          />
        </div>
        <p className="text-[10px] text-foreground font-semibold truncate leading-tight">
          {job.buildingName}
        </p>
        <p className="text-[9px] font-mono text-muted-foreground/70 truncate mb-1.5">
          {job.elevatorTag}
        </p>
        <div className="flex items-center justify-between gap-1">
          {tech ? (
            <div className="flex items-center gap-1 min-w-0">
              <TechAvatar name={tech.name} id={tech.id} />
              <span className="text-[9px] font-mono text-muted-foreground truncate">
                {tech.name.split(" ")[0]}
              </span>
            </div>
          ) : job.technicianName ? (
            <div className="flex items-center gap-1 min-w-0">
              <TechAvatar name={job.technicianName} id={job.id} />
              <span className="text-[9px] font-mono text-muted-foreground truncate">
                {job.technicianName.split(" ")[0]}
              </span>
            </div>
          ) : (
            <span className="text-[9px] font-mono text-muted-foreground/40 italic">
              Unassigned
            </span>
          )}
          <div className="flex items-center gap-1 shrink-0">
            {isEmergency && (
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            )}
            <span className="text-[8px] font-mono text-muted-foreground/50">
              {elapsed}
            </span>
          </div>
        </div>
        {isCritical && (
          <div className="mt-1 pt-1 border-t border-red-500/20">
            <span className="text-[8px] font-mono text-red-400/80 flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-red-400" />
              CRITICAL PRIORITY
            </span>
          </div>
        )}
        {job.overrideReason && (
          <div className="mt-1 pt-1 border-t border-amber-500/20">
            <span className="text-[8px] font-mono text-amber-400/70 flex items-center gap-1 truncate">
              <span className="h-1 w-1 rounded-full bg-amber-400 shrink-0" />
              Override: {job.overrideReason}
            </span>
          </div>
        )}
      </button>

      {/* '...' overflow menu button */}
      <button
        ref={menuBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((o) => !o);
        }}
        className="absolute top-2 right-2 p-0.5 rounded opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100 transition-opacity text-muted-foreground hover:text-amber-400 bg-card/80"
        data-ocid={`admin.dispatch.${colState.toLowerCase()}.card.${idx + 1}.open_modal_button`}
        aria-label="Job actions"
      >
        <MoreHorizontal className="h-3 w-3" />
      </button>

      {menuOpen && (
        <OverrideMenu
          job={job}
          onSelect={handleMenuSelect}
          onClose={() => setMenuOpen(false)}
          anchorRef={menuBtnRef}
        />
      )}
    </motion.div>
  );
}

// ─── Kanban column ────────────────────────────────────────────────────────────

interface KanbanColumnProps {
  col: (typeof KANBAN_COLUMNS)[number];
  colJobs: JobWithOverride[];
  onViewJob: (j: Job) => void;
  onOverrideRequest: (job: Job, state: JobState) => void;
  draggingJobId: string | null;
  onDragStart: (e: React.DragEvent, jobId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetState: JobState) => void;
  isDropTarget: boolean;
  onDragOver: (e: React.DragEvent, state: JobState) => void;
  onDragLeave: () => void;
  animatingInIds: Set<string>;
}

function KanbanColumn({
  col,
  colJobs,
  onViewJob,
  onOverrideRequest,
  draggingJobId,
  onDragStart,
  onDragEnd,
  onDrop,
  isDropTarget,
  onDragOver,
  onDragLeave,
  animatingInIds,
}: KanbanColumnProps) {
  return (
    <div
      className={`flex-1 flex flex-col transition-colors duration-150 rounded-lg ${
        isDropTarget ? "bg-amber-500/8 ring-2 ring-amber-400/60" : ""
      }`}
      style={{ minWidth: "120px" }}
      onDragOver={(e) => onDragOver(e, col.state)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, col.state)}
      data-ocid={`admin.dispatch.${col.state.toLowerCase()}.panel`}
    >
      {/* Column header */}
      <div
        className={`flex items-center justify-between mb-2 px-2 py-1.5 rounded-md border ${col.headerColor} ${isDropTarget ? "border-amber-400/60" : ""}`}
      >
        <span className="text-[8px] font-mono font-black uppercase tracking-wider truncate">
          {col.label}
        </span>
        <Badge
          variant="outline"
          className="text-[8px] px-1.5 py-0 font-mono border-current shrink-0 ml-1"
        >
          {colJobs.length}
        </Badge>
      </div>

      {/* Cards */}
      <div className="space-y-2 min-h-[80px] flex-1">
        <AnimatePresence mode="popLayout">
          {colJobs.map((job, idx) => (
            <KanbanCard
              key={job.id}
              job={job}
              onViewJob={onViewJob}
              colState={col.state}
              idx={idx}
              onOverrideRequest={onOverrideRequest}
              isDragging={draggingJobId === job.id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              isAnimatingIn={animatingInIds.has(job.id)}
            />
          ))}
        </AnimatePresence>

        {/* Drop zone indicator when dragging over */}
        {isDropTarget && draggingJobId && (
          <div className="border-2 border-dashed border-amber-400/60 rounded-lg h-12 flex items-center justify-center bg-amber-500/5">
            <span className="text-[8px] font-mono text-amber-400/70">
              Drop here
            </span>
          </div>
        )}

        {/* Empty state */}
        {colJobs.length === 0 && !isDropTarget && (
          <div
            className="py-6 text-center border border-dashed border-border/30 rounded-lg"
            data-ocid={`admin.dispatch.${col.state.toLowerCase()}.empty_state`}
          >
            <p className="text-[8px] font-mono text-muted-foreground/25">
              No jobs in this state
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Extended job type for override metadata ──────────────────────────────────

type JobWithOverride = Job & {
  overrideReason?: string;
  overrideBy?: string;
  overrideAt?: string;
};

// ─── Main DispatchTab ─────────────────────────────────────────────────────────

export default function DispatchTab({
  onViewJob,
}: { onViewJob: (j: Job) => void }) {
  const { data: liveJobs } = useJobs();
  const updateJobStateMutation = useUpdateJobState();
  const adminOverrideMutation = useAdminOverride();

  // Always use mockJobs as immediate base — replace with live data only when backend returns non-empty
  const baseJobs: JobWithOverride[] = useMemo(() => {
    const source =
      liveJobs && liveJobs.length > 0
        ? (liveJobs as unknown as Job[])
        : initialJobs;
    // Normalize backend camelCase state to frontend SCREAMING_SNAKE
    return source.map((j) => ({
      ...j,
      state: normalizeJobState(j.state) as typeof j.state,
    }));
  }, [liveJobs]);

  // Ensure we always have data to show — initialJobs is the fallback for empty liveJobs
  // This memoized value is seeded with initialJobs so the board is never blank on mount

  // Local board state — mirrors server state, optimistically updated on mutations
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, { state: JobState; overrideReason?: string }>
  >({});

  const boardJobs: JobWithOverride[] = useMemo(() => {
    return baseJobs.map((j) => {
      const override = localOverrides[j.id];
      if (override) return { ...j, ...override };
      return j;
    });
  }, [baseJobs, localOverrides]);

  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [buildingFilter, setBuildingFilter] = useState("");
  const [techFilter, setTechFilter] = useState("ALL");

  // Drag state
  const [draggingJobId, setDraggingJobId] = useState<string | null>(null);
  const [dropTargetState, setDropTargetState] = useState<JobState | null>(null);
  const dragPayloadRef = useRef<string | null>(null);

  // Override modal state
  const [overrideTarget, setOverrideTarget] = useState<{
    job: JobWithOverride;
    state: JobState;
  } | null>(null);

  // Track newly placed cards for enter animation
  const [animatingInIds, setAnimatingInIds] = useState<Set<string>>(new Set());

  // ⚡ Bolt Performance Optimization
  // Memoize filteredJobs to prevent re-calculating the filters on every render,
  // which can be expensive with a large number of jobs and frequent re-renders
  // (e.g. from dragging or selecting).
  const filteredJobs = useMemo(() => {
    return boardJobs.filter((j) => {
      const matchPriority =
        priorityFilter === "ALL" || j.priority === priorityFilter;
      const matchType = typeFilter === "ALL" || j.type === typeFilter;
      const matchBuilding =
        !buildingFilter ||
        j.buildingName.toLowerCase().includes(buildingFilter.toLowerCase());
      const matchTech =
        techFilter === "ALL" ||
        (j.technicianName ?? "")
          .toLowerCase()
          .includes(techFilter.toLowerCase());
      return matchPriority && matchType && matchBuilding && matchTech;
    });
  }, [boardJobs, priorityFilter, typeFilter, buildingFilter, techFilter]);

  const emergencyCount = useMemo(() => {
    return filteredJobs.filter((j) => j.type === JobType.EMERGENCY).length;
  }, [filteredJobs]);

  const criticalCount = useMemo(() => {
    return filteredJobs.filter((j) => j.priority === "CRITICAL").length;
  }, [filteredJobs]);

  // ── Drag handlers ──────────────────────────────────────────────────────────

  const handleDragStart = useCallback((e: React.DragEvent, jobId: string) => {
    dragPayloadRef.current = jobId;
    setDraggingJobId(jobId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", jobId);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggingJobId(null);
    setDropTargetState(null);
    dragPayloadRef.current = null;
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, state: JobState) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDropTargetState(state);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDropTargetState(null);
  }, []);

  const applyStateChange = useCallback(
    (jobId: string, newState: JobState, overrideMeta?: { reason: string }) => {
      // Optimistic local update
      setLocalOverrides((prev) => ({
        ...prev,
        [jobId]: {
          state: newState,
          ...(overrideMeta ? { overrideReason: overrideMeta.reason } : {}),
        },
      }));
      setAnimatingInIds((prev) => {
        const next = new Set(prev);
        next.add(jobId);
        return next;
      });
      setTimeout(() => {
        setAnimatingInIds((prev) => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
      }, 400);

      // Try to call backend — fall back gracefully
      if (overrideMeta) {
        adminOverrideMutation.mutate(
          {
            jobId: jobId as unknown as bigint,
            targetState: newState as unknown as import("@/backend").JobState,
            reason: overrideMeta.reason,
          },
          {
            onError: () => {
              // Roll back optimistic update on failure
              setLocalOverrides((prev) => {
                const next = { ...prev };
                delete next[jobId];
                return next;
              });
            },
          },
        );
      } else {
        updateJobStateMutation.mutate(
          {
            jobId: jobId as unknown as bigint,
            newState: newState as unknown as import("@/backend").JobState,
          },
          {
            onError: () => {
              setLocalOverrides((prev) => {
                const next = { ...prev };
                delete next[jobId];
                return next;
              });
            },
          },
        );
      }
    },
    [adminOverrideMutation, updateJobStateMutation],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent, targetState: JobState) => {
      e.preventDefault();
      const jobId =
        dragPayloadRef.current ?? e.dataTransfer.getData("text/plain");
      if (!jobId) return;
      const job = boardJobs.find((j) => j.id === jobId);
      if (!job || job.state === targetState) {
        setDraggingJobId(null);
        setDropTargetState(null);
        return;
      }
      applyStateChange(jobId, targetState);
      setDraggingJobId(null);
      setDropTargetState(null);
    },
    [boardJobs, applyStateChange],
  );

  // ── Override handlers ──────────────────────────────────────────────────────

  const handleOverrideRequest = useCallback(
    (job: JobWithOverride, state: JobState) => {
      setOverrideTarget({ job, state });
    },
    [],
  );

  const handleOverrideConfirm = useCallback(
    (reason: string) => {
      if (!overrideTarget) return;
      applyStateChange(overrideTarget.job.id, overrideTarget.state, { reason });
      setOverrideTarget(null);
    },
    [overrideTarget, applyStateChange],
  );

  const handleOverrideCancel = useCallback(() => {
    setOverrideTarget(null);
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        data-ocid="admin.dispatch_board"
      >
        {/* Filters bar */}
        <div className="flex flex-wrap gap-2 mb-4 items-center">
          <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          {[
            {
              val: priorityFilter,
              set: setPriorityFilter,
              opts: [
                ["ALL", "All Priority"],
                ["CRITICAL", "Critical"],
                ["HIGH", "High"],
                ["MEDIUM", "Medium"],
                ["LOW", "Low"],
              ],
              ocid: "admin.dispatch.priority_select",
            },
            {
              val: typeFilter,
              set: setTypeFilter,
              opts: [
                ["ALL", "All Types"],
                ["STANDARD", "Standard"],
                ["EMERGENCY", "Emergency"],
                ["AMC", "AMC"],
              ],
              ocid: "admin.dispatch.type_select",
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
          <input
            value={buildingFilter}
            onChange={(e) => setBuildingFilter(e.target.value)}
            placeholder="Filter by building..."
            className="text-xs font-mono bg-card border border-border rounded px-2.5 py-1.5 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary w-40"
            data-ocid="admin.dispatch.building_input"
          />
          <input
            value={techFilter === "ALL" ? "" : techFilter}
            onChange={(e) => setTechFilter(e.target.value || "ALL")}
            placeholder="Filter by technician..."
            className="text-xs font-mono bg-card border border-border rounded px-2.5 py-1.5 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary w-40"
            data-ocid="admin.dispatch.tech_input"
          />
          <div className="ml-auto flex items-center gap-3">
            {emergencyCount > 0 && (
              <Badge
                variant="outline"
                className="border-red-500/40 text-red-400 bg-red-500/10 text-[9px] font-mono flex items-center gap-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                {emergencyCount} Emergency
              </Badge>
            )}
            {criticalCount > 0 && (
              <Badge
                variant="outline"
                className="border-orange-500/40 text-orange-400 bg-orange-500/10 text-[9px] font-mono"
              >
                {criticalCount} Critical
              </Badge>
            )}
            <span className="text-[9px] font-mono text-muted-foreground/60">
              {filteredJobs.length} jobs shown
            </span>
          </div>
        </div>

        {/* Drag hint */}
        {!draggingJobId && (
          <p className="text-[8px] font-mono text-muted-foreground/30 mb-3">
            Drag cards to move between states · Right-click or use ··· for admin
            override
          </p>
        )}
        {draggingJobId && (
          <p className="text-[8px] font-mono text-amber-400/60 mb-3 animate-pulse">
            Drop onto target column to move job state
          </p>
        )}

        {/* Kanban board — snap scrollable on mobile, flex row on desktop */}
        <div className="overflow-x-auto pb-3 snap-x snap-mandatory md:snap-none">
          <div className="flex gap-2.5" style={{ minWidth: "1340px" }}>
            {KANBAN_COLUMNS.map((col) => {
              const colJobs = filteredJobs.filter((j) => j.state === col.state);
              return (
                <KanbanColumn
                  key={col.state}
                  col={col}
                  colJobs={colJobs}
                  onViewJob={onViewJob}
                  onOverrideRequest={handleOverrideRequest}
                  draggingJobId={draggingJobId}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDrop={handleDrop}
                  isDropTarget={
                    dropTargetState === col.state && draggingJobId !== null
                  }
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  animatingInIds={animatingInIds}
                />
              );
            })}
          </div>
        </div>

        {/* Legend row */}
        <div className="mt-4 flex flex-wrap gap-4 items-start">
          <div className="p-3 rounded-lg border border-border/40 bg-muted/10 flex-1 min-w-[200px]">
            <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest font-bold mb-2">
              Job Type Legend
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "STANDARD", cls: "border-sky-500/30 text-sky-400" },
                {
                  label: "EMERGENCY",
                  cls: "border-red-500/40 text-red-400 animate-pulse",
                },
                { label: "AMC", cls: "border-amber-500/30 text-amber-400" },
              ].map((b) => (
                <Badge
                  key={b.label}
                  variant="outline"
                  className={`text-[8px] font-mono px-1.5 py-0 ${b.cls}`}
                >
                  {b.label}
                </Badge>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 flex-1 min-w-[200px]">
            <p className="text-[9px] font-mono text-amber-400/80 uppercase tracking-widest font-bold mb-1.5">
              Drag & Drop Active
            </p>
            <p className="text-[8px] font-mono text-muted-foreground/50 leading-relaxed">
              Drag any card to a new column to instantly transition its state.
              Use ··· or right-click for admin override with audit reason.
            </p>
          </div>
          <div className="p-3 rounded-lg border border-border/40 bg-muted/10 flex-1 min-w-[200px]">
            <p className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest font-bold mb-1.5">
              Override Audit Trail
            </p>
            <p className="text-[8px] font-mono text-muted-foreground/40 leading-relaxed">
              Admin overrides require a written reason (10+ chars). Reason
              appears on the card and is stored in job metadata.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Override modal (portal-like, outside the board flow) */}
      <AnimatePresence>
        {overrideTarget && (
          <OverrideModal
            job={overrideTarget.job}
            targetState={overrideTarget.state}
            onConfirm={handleOverrideConfirm}
            onCancel={handleOverrideCancel}
            isPending={adminOverrideMutation.isPending}
          />
        )}
      </AnimatePresence>
    </>
  );
}
