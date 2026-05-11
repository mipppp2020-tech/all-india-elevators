import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useBuildings, useCreateJob, useElevators } from "@/lib/useCanister";
import {
  AlertTriangle,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileSignature,
  Loader2,
  MapPin,
  Phone,
  ShieldAlert,
  X,
} from "lucide-react";
import { useState } from "react";
import type { Building, Elevator } from "../../backend";
import { ElevatorType, JobPriority, JobType } from "../../backend";

const ISSUE_CATEGORIES = [
  { value: JobType.breakdown, label: "Motor Failure", emergency: false },
  { value: JobType.maintenance, label: "Door Issue", emergency: false },
  { value: JobType.breakdown, label: "Strange Noise", emergency: false },
  {
    value: JobType.breakdown,
    label: "Stuck Elevator / Person Trapped",
    emergency: true,
  },
  { value: JobType.maintenance, label: "Inspection Due", emergency: false },
  {
    value: JobType.maintenance,
    label: "Maintenance Scheduled",
    emergency: false,
  },
  {
    value: JobType.maintenance,
    label: "Compliance Check (IS 17900)",
    emergency: false,
  },
  {
    value: JobType.annualMaintenanceContract,
    label: "AMC Visit",
    emergency: false,
  },
  { value: JobType.maintenance, label: "Other", emergency: false },
];

const ISSUE_LABELS = ISSUE_CATEGORIES.map((c, i) => ({ ...c, id: String(i) }));

const PRIORITIES = [
  {
    value: JobPriority.high,
    label: "Critical",
    color: "border-red-500 text-red-400 bg-red-500/10",
    sla: "SLA: 2 hours · 24/7 dispatch",
  },
  {
    value: JobPriority.high,
    label: "High",
    color: "border-orange-500 text-orange-400 bg-orange-500/10",
    sla: "SLA: 4 hours · Immediate dispatch",
  },
  {
    value: JobPriority.medium,
    label: "Medium",
    color: "border-amber-500 text-amber-400 bg-amber-500/10",
    sla: "SLA: 24 hours · Next available",
  },
  {
    value: JobPriority.low,
    label: "Low",
    color: "border-muted text-muted-foreground bg-muted/30",
    sla: "SLA: 48 hours · Scheduled",
  },
];

const TIME_SLOTS = [
  {
    value: "morning",
    label: "Morning",
    sub: "8:00 AM – 12:00 PM",
    surcharge: 0,
    surchargePct: 0,
  },
  {
    value: "afternoon",
    label: "Afternoon",
    sub: "12:00 PM – 5:00 PM",
    surcharge: 0,
    surchargePct: 0,
  },
  {
    value: "evening",
    label: "Evening",
    sub: "5:00 PM – 8:00 PM",
    surcharge: 225,
    surchargePct: 5,
  },
  {
    value: "emergency",
    label: "Emergency",
    sub: "Immediate Dispatch",
    surcharge: 2000,
    surchargePct: 18,
    isEmergency: true,
  },
];

const NEXT_7_DAYS = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    label: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" }),
    value: d.toISOString().split("T")[0],
  };
});

const PREV_JOBS = [
  { date: "2024-11-20", type: "Annual Inspection", result: "PASS" },
  { date: "2024-09-05", type: "Motor Servicing", result: "PASS" },
  { date: "2024-06-18", type: "Door Alignment Fix", result: "PASS" },
];

function complianceBadge(status: string) {
  if (status === "compliant")
    return (
      <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">
        COMPLIANT
      </Badge>
    );
  if (status === "pendingInspection")
    return (
      <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[10px]">
        PENDING
      </Badge>
    );
  if (status === "expired")
    return (
      <Badge className="bg-orange-500/15 text-orange-300 border-orange-500/30 text-[10px]">
        OVERDUE
      </Badge>
    );
  return (
    <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[10px]">
      NON-COMPLIANT
    </Badge>
  );
}

function calcGST(base: number, state: string) {
  const rate = 0.18;
  const amount = +(base * rate).toFixed(2);
  const intra = ["Maharashtra", "Karnataka", "Delhi"].includes(state);
  if (intra)
    return {
      type: "CGST+SGST",
      cgst: +(amount / 2).toFixed(2),
      sgst: +(amount / 2).toFixed(2),
      igst: 0,
      total: amount,
    };
  return { type: "IGST", cgst: 0, sgst: 0, igst: amount, total: amount };
}

// ── SOS Modal ──────────────────────────────────────────────────────────────────

interface SosModalProps {
  open: boolean;
  onClose: () => void;
  buildings: Building[];
}

function SosModal({ open, onClose, buildings }: SosModalProps) {
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [sosBldgId, setSosBldgId] = useState<bigint | null>(null);
  const [sosElevId, setSosElevId] = useState<bigint | null>(null);

  const createJob = useCreateJob();
  const { data: sosElevators = [], isLoading: loadingElevs } =
    useElevators(sosBldgId);

  function handleConfirm() {
    if (!sosBldgId || !sosElevId) return;
    setConfirming(true);
    createJob.mutate(
      {
        orgId: 1n,
        buildingId: sosBldgId,
        elevatorId: sosElevId,
        jobType: JobType.breakdown,
        priority: JobPriority.emergency,
        isInterState: false,
        description: "Emergency SOS — Elevator stuck / passenger trapped",
        jobAmount: 450000n, // ₹4500 in paise
      },
      {
        onSuccess: () => {
          setConfirming(false);
          setConfirmed(true);
        },
        onError: () => {
          setConfirming(false);
        },
      },
    );
  }

  function handleClose() {
    setSosBldgId(null);
    setSosElevId(null);
    setConfirmed(false);
    createJob.reset();
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="bg-card border-red-500/30 max-w-md"
        data-ocid="client.sos.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-red-400 flex items-center gap-2 font-display">
            <ShieldAlert className="h-5 w-5" /> Emergency SOS Booking
          </DialogTitle>
        </DialogHeader>
        {!confirmed ? (
          <div className="space-y-4">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-sm">
              <div className="text-red-300 font-semibold">
                ⚡ Emergency Response Protocol
              </div>
              <div className="text-muted-foreground mt-1 text-xs">
                Nearest certified technician auto-dispatched immediately.
                CRITICAL priority set. IS 17900:2025 protocols activated.
              </div>
              <div className="text-red-400 mt-1 font-mono text-xs">
                18% emergency commission applies
              </div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-xs text-amber-300">
              <span className="font-semibold">Razorpay Pre-Auth:</span> ₹2,000
              authorization will be held on your card until job completion.
            </div>
            <div className="space-y-2">
              <Select
                value={sosBldgId ? String(sosBldgId) : ""}
                onValueChange={(v) => {
                  setSosBldgId(BigInt(v));
                  setSosElevId(null);
                }}
              >
                <SelectTrigger
                  className="bg-muted border-border"
                  data-ocid="client.sos.building_select"
                >
                  <SelectValue placeholder="Select Building" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {buildings.map((b) => (
                    <SelectItem key={String(b.id)} value={String(b.id)}>
                      {b.name} — {b.city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {sosBldgId && (
                <Select
                  value={sosElevId ? String(sosElevId) : ""}
                  onValueChange={(v) => setSosElevId(BigInt(v))}
                >
                  <SelectTrigger
                    className="bg-muted border-border"
                    data-ocid="client.sos.elevator_select"
                  >
                    <SelectValue
                      placeholder={
                        loadingElevs ? "Loading elevators…" : "Select Elevator"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {sosElevators.map((e) => (
                      <SelectItem key={String(e.id)} value={String(e.id)}>
                        {e.serialNumber} — {e.elevatorType}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div className="bg-muted/40 rounded p-2 text-xs space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-3 w-3" /> Nearest tech: Mohammed Irfan — 2.1
                km
              </div>
              <div className="flex items-center gap-2 text-blue-400 font-semibold animate-pulse">
                Estimated arrival: ~12 minutes
              </div>
            </div>
            {confirming && (
              <div className="text-xs text-amber-300 flex items-center gap-2 animate-pulse">
                <Loader2 className="h-3 w-3 animate-spin" /> Dispatching
                emergency job…
              </div>
            )}
            {createJob.isError && (
              <div className="text-xs text-red-400 bg-red-500/10 rounded p-2">
                {createJob.error instanceof Error
                  ? createJob.error.message
                  : "Failed to create emergency job."}
              </div>
            )}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border"
                onClick={handleClose}
                data-ocid="client.sos.cancel_button"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold"
                onClick={handleConfirm}
                disabled={!sosBldgId || !sosElevId || confirming}
                data-ocid="client.sos.confirm_button"
              >
                {confirming ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <ShieldAlert className="h-4 w-4 mr-2" />
                )}
                CONFIRM EMERGENCY
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
            <div className="font-display font-bold text-emerald-400">
              Emergency Dispatched!
            </div>
            <div className="text-sm text-muted-foreground">
              Nearest technician en route — ETA ~12 min
            </div>
            <div className="text-xs text-amber-300">
              Pre-auth ₹2,000 held · CRITICAL priority · Emergency response
              active
            </div>
            <Button
              className="btn-primary w-full mt-2"
              onClick={handleClose}
              data-ocid="client.sos.close_button"
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

function BuildingElevatorStep({
  buildings,
  loadingBuildings,
  selectedBuildingId,
  setSelectedBuildingId,
  selectedElevatorId,
  setSelectedElevatorId,
  onNext,
}: {
  buildings: Building[];
  loadingBuildings: boolean;
  selectedBuildingId: bigint | null;
  setSelectedBuildingId: (id: bigint | null) => void;
  selectedElevatorId: bigint | null;
  setSelectedElevatorId: (id: bigint | null) => void;
  onNext: () => void;
}) {
  const { data: elevators = [], isLoading: loadingElevs } =
    useElevators(selectedBuildingId);
  const selectedBuilding = buildings.find((b) => b.id === selectedBuildingId);

  return (
    <div data-ocid="client.booking.step1">
      <h3 className="font-display font-semibold text-foreground mb-4">
        Select Building & Elevator
      </h3>
      <div className="mb-4">
        <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
          Building
        </div>
        {loadingBuildings ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
            {[1, 2, 3].map((n) => (
              <Skeleton key={n} className="h-20 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
            {buildings.map((b, i) => (
              <button
                type="button"
                key={String(b.id)}
                onClick={() => {
                  setSelectedBuildingId(b.id);
                  setSelectedElevatorId(null);
                }}
                className={`text-left p-3 rounded-lg border transition-smooth ${selectedBuildingId === b.id ? "border-accent bg-accent/10" : "border-border hover:border-accent/50 bg-card"}`}
                data-ocid={`client.booking.building.${i + 1}`}
              >
                <div className="font-semibold text-sm text-foreground">
                  {b.name}
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3" /> {b.city}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {Number(b.elevatorCount)} elevators
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {selectedBuildingId && (
        <div>
          <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
            Elevator — {selectedBuilding?.name}
          </div>
          {loadingElevs ? (
            <div className="space-y-2">
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="h-16 rounded-lg" />
              ))}
            </div>
          ) : elevators.length === 0 ? (
            <div className="text-xs text-muted-foreground bg-muted/30 rounded p-3">
              No elevators registered for this building.
            </div>
          ) : (
            <div className="space-y-2">
              {elevators.map((e, i) => (
                <button
                  type="button"
                  key={String(e.id)}
                  onClick={() => setSelectedElevatorId(e.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-smooth ${selectedElevatorId === e.id ? "border-accent bg-accent/10" : "border-border hover:border-accent/50 bg-card"}`}
                  data-ocid={`client.booking.elevator.${i + 1}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-semibold text-sm text-foreground">
                        {e.serialNumber}
                      </span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {e.elevatorType} · {e.manufacturer}
                      </span>
                    </div>
                    {complianceBadge(e.complianceStatus as string)}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2 text-xs text-muted-foreground">
                    <span>
                      Cap:{" "}
                      <span className="text-foreground">
                        {Number(e.capacityKg)} kg
                      </span>
                    </span>
                    <span>
                      Model: <span className="text-foreground">{e.model}</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="flex justify-end mt-6">
        <Button
          className="btn-primary"
          disabled={!selectedBuildingId || !selectedElevatorId}
          onClick={onNext}
          data-ocid="client.booking.step1_next"
        >
          Next: Describe Issue
        </Button>
      </div>
    </div>
  );
}

export function ClientBookingTab() {
  const [step, setStep] = useState(1);
  const [selectedBuildingId, setSelectedBuildingId] = useState<bigint | null>(
    null,
  );
  const [selectedElevatorId, setSelectedElevatorId] = useState<bigint | null>(
    null,
  );
  const [issueCategoryIdx, setIssueCategoryIdx] = useState<number | null>(null);
  const [priority, setPriority] = useState(2); // index into PRIORITIES
  const [description, setDescription] = useState("");
  const [selectedDate, setSelectedDate] = useState(NEXT_7_DAYS[1].value);
  const [selectedSlot, setSelectedSlot] = useState("morning");
  const [sosOpen, setSosOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [docuSignAgreed, setDocuSignAgreed] = useState(false);

  const { data: buildings = [], isLoading: loadingBuildings } = useBuildings();
  const createJob = useCreateJob();

  const selectedBuilding =
    buildings.find((b) => b.id === selectedBuildingId) ?? null;
  const issueCat =
    issueCategoryIdx !== null ? ISSUE_LABELS[issueCategoryIdx] : null;
  const isCriticalIssue =
    issueCat?.emergency ||
    description.toLowerCase().includes("stuck") ||
    description.toLowerCase().includes("trapped");
  const slot = TIME_SLOTS.find((s) => s.value === selectedSlot)!;
  const priorityObj = PRIORITIES[priority];

  const basePrice =
    issueCat?.value === JobType.annualMaintenanceContract
      ? 2800
      : issueCat?.value === JobType.maintenance
        ? 3800
        : 4500;
  const commRate = selectedSlot === "emergency" ? 0.18 : 0.15;
  const totalBase = basePrice + slot.surcharge;
  const commission = +(totalBase * commRate).toFixed(2);
  const gst = selectedBuilding
    ? calcGST(totalBase, selectedBuilding.state)
    : calcGST(totalBase, "Haryana");
  const total = +(totalBase + gst.total).toFixed(2);

  const STEPS = [
    "Building & Elevator",
    "Issue Details",
    "Priority",
    "Schedule",
    "Review & Pay",
  ];

  function handleSubmit() {
    if (!selectedBuildingId || !selectedElevatorId || !issueCat) return;
    createJob.mutate({
      orgId: 1n,
      buildingId: selectedBuildingId,
      elevatorId: selectedElevatorId,
      jobType: issueCat.value,
      priority: priorityObj.value,
      isInterState: gst.type === "IGST",
      description: description || issueCat.label,
      jobAmount: BigInt(Math.round(totalBase * 100)),
    });
  }

  if (createJob.isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <CheckCircle2 className="h-16 w-16 text-emerald-400" />
        <div className="font-display text-2xl font-bold text-emerald-400">
          Job Booked Successfully!
        </div>
        <div className="text-muted-foreground">
          Job ID:{" "}
          <span className="font-mono text-foreground">
            JOB-{String(createJob.data?.id ?? "N/A")}
          </span>
        </div>
        <div className="text-sm text-muted-foreground">
          Razorpay payment confirmed · DocuSign agreement sent
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {gst.type === "CGST+SGST"
            ? `CGST ₹${gst.cgst.toLocaleString("en-IN")} + SGST ₹${gst.sgst.toLocaleString("en-IN")}`
            : `IGST ₹${gst.igst.toLocaleString("en-IN")}`}{" "}
          = ₹{gst.total.toLocaleString("en-IN")} GST
        </div>
        <Button
          className="btn-primary mt-4"
          onClick={() => {
            createJob.reset();
            setStep(1);
            setSelectedBuildingId(null);
            setSelectedElevatorId(null);
            setIssueCategoryIdx(null);
          }}
        >
          Book Another Job
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Emergency SOS */}
      <div
        className="relative overflow-hidden rounded-xl border border-red-500/40 bg-red-500/5 p-4 flex items-center justify-between"
        data-ocid="client.sos_section"
      >
        <div>
          <div className="font-display font-bold text-red-400 text-base flex items-center gap-2">
            <ShieldAlert className="h-5 w-5" /> Emergency SOS — One-Tap Booking
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Passenger trapped · Elevator stuck · Safety hazard — dispatch in
            seconds
          </div>
          <div className="flex items-center gap-4 mt-2 text-xs">
            <span className="text-red-400">18% emergency commission</span>
            <span className="text-amber-400">Razorpay Pre-Auth ₹2,000</span>
            <span className="text-muted-foreground">ETA ~12 min</span>
          </div>
        </div>
        <Button
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 text-base shadow-lg shrink-0"
          onClick={() => setSosOpen(true)}
          data-ocid="client.sos_button"
        >
          🚨 Emergency SOS
        </Button>
      </div>
      <SosModal
        open={sosOpen}
        onClose={() => setSosOpen(false)}
        buildings={buildings}
      />

      {/* Stepper */}
      <Card
        className="bg-card border-border p-6"
        data-ocid="client.booking_wizard"
      >
        <div className="flex items-center gap-1 mb-8 overflow-x-auto">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-1 shrink-0">
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-smooth ${step === i + 1 ? "bg-accent text-accent-foreground" : step > i + 1 ? "bg-emerald-500/15 text-emerald-300" : "bg-muted text-muted-foreground"}`}
              >
                {step > i + 1 ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <span>{i + 1}</span>
                )}
                {s}
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight className="h-3 w-3 text-muted-foreground shrink-0" />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Building & Elevator */}
        {step === 1 && (
          <BuildingElevatorStep
            buildings={buildings}
            loadingBuildings={loadingBuildings}
            selectedBuildingId={selectedBuildingId}
            setSelectedBuildingId={setSelectedBuildingId}
            selectedElevatorId={selectedElevatorId}
            setSelectedElevatorId={setSelectedElevatorId}
            onNext={() => setStep(2)}
          />
        )}

        {/* Step 2: Issue Description */}
        {step === 2 && (
          <div className="space-y-5" data-ocid="client.booking.step2_issue">
            <h3 className="font-display font-semibold text-foreground">
              Describe the Issue
            </h3>
            <div>
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1.5">
                Issue Category
              </div>
              <Select
                value={
                  issueCategoryIdx !== null ? String(issueCategoryIdx) : ""
                }
                onValueChange={(v) => {
                  const idx = Number(v);
                  setIssueCategoryIdx(idx);
                  if (ISSUE_LABELS[idx]?.emergency) setPriority(0);
                }}
              >
                <SelectTrigger
                  className="bg-muted border-border"
                  data-ocid="client.booking.issue_category"
                >
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {ISSUE_LABELS.map((c, i) => (
                    <SelectItem key={c.id} value={String(i)}>
                      {c.label}{" "}
                      {c.emergency && (
                        <span className="text-red-400 ml-1">⚡ Emergency</span>
                      )}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {issueCat?.emergency && (
                <div className="mt-2 bg-red-500/10 border border-red-500/30 rounded p-2 text-xs text-red-300 flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />{" "}
                  <strong>CRITICAL auto-flagged.</strong> Emergency booking
                  recommended.
                </div>
              )}
            </div>
            <div>
              <label
                htmlFor="desc"
                className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1.5 block"
              >
                Description{" "}
                <span className="font-normal text-muted-foreground/70">
                  ({description.length}/500 chars)
                </span>
              </label>
              <Textarea
                id="desc"
                placeholder="Describe the issue — sounds, error codes, affected floors, frequency..."
                className="bg-muted border-border min-h-[100px]"
                value={description}
                maxLength={500}
                onChange={(e) => setDescription(e.target.value)}
                data-ocid="client.booking.description_textarea"
              />
              {isCriticalIssue &&
                !issueCat?.emergency &&
                description.length > 0 && (
                  <div className="mt-2 bg-red-500/10 border border-red-500/30 rounded p-2 text-xs text-red-300 flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Keywords
                    detected: CRITICAL situation. Consider Emergency Booking.
                  </div>
                )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
                Photo Attachments (max 3)
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-20 bg-muted/40 border border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-accent/50 transition-smooth"
                    data-ocid={`client.booking.photo.${n}`}
                  >
                    <Camera className="h-5 w-5 text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground">
                      Photo {n}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
                Previous Jobs
              </div>
              <div className="space-y-1.5">
                {PREV_JOBS.map((j) => (
                  <div
                    key={j.date}
                    className="flex items-center gap-3 text-xs bg-muted/30 rounded px-3 py-2"
                  >
                    <span className="font-mono text-muted-foreground">
                      {j.date}
                    </span>
                    <span className="text-foreground">{j.type}</span>
                    <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] ml-auto">
                      {j.result}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="border-border"
                data-ocid="client.booking.step2_back"
              >
                Back
              </Button>
              <Button
                className="btn-primary"
                disabled={issueCategoryIdx === null}
                onClick={() => setStep(3)}
                data-ocid="client.booking.step2_next"
              >
                Next: Priority
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Priority */}
        {step === 3 && (
          <div className="space-y-5" data-ocid="client.booking.step3_priority">
            <h3 className="font-display font-semibold text-foreground">
              Select Priority Level
            </h3>
            {isCriticalIssue && (
              <div className="bg-red-500/10 border border-red-500/30 rounded p-3 text-xs text-red-300 flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Based on your
                issue description, <strong>CRITICAL</strong> priority has been
                auto-selected.
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRIORITIES.map((p, i) => (
                <button
                  type="button"
                  key={p.label}
                  onClick={() => setPriority(i)}
                  className={`p-4 rounded-lg border text-left transition-smooth ${priority === i ? `${p.color} border-2` : "border-border hover:border-border/80 bg-card"}`}
                  data-ocid={`client.booking.priority.${p.label.toLowerCase()}`}
                >
                  <div
                    className={`font-bold text-sm ${priority === i ? "" : "text-foreground"}`}
                  >
                    {p.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {p.sla}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="border-border"
                data-ocid="client.booking.step3_back"
              >
                Back
              </Button>
              <Button
                className="btn-primary"
                onClick={() => setStep(4)}
                data-ocid="client.booking.step3_next"
              >
                Next: Schedule
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Schedule */}
        {step === 4 && (
          <div className="space-y-5" data-ocid="client.booking.step4_schedule">
            <h3 className="font-display font-semibold text-foreground">
              Select Date & Time Slot
            </h3>
            <div>
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
                Date <span className="font-normal">(next 7 days)</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {NEXT_7_DAYS.map((d) => (
                  <button
                    type="button"
                    key={d.value}
                    onClick={() => setSelectedDate(d.value)}
                    className={`p-2.5 rounded-lg border text-xs font-semibold text-center transition-smooth ${selectedDate === d.value ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:border-accent/50"}`}
                    data-ocid={`client.booking.date.${d.value}`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
                Time Slot
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIME_SLOTS.map((s) => (
                  <button
                    type="button"
                    key={s.value}
                    onClick={() => setSelectedSlot(s.value)}
                    className={`p-4 rounded-lg border text-left transition-smooth ${selectedSlot === s.value ? (s.value === "emergency" ? "border-red-500 bg-red-500/10" : "border-accent bg-accent/10") : "border-border hover:border-accent/50"}`}
                    data-ocid={`client.booking.slot.${s.value}`}
                  >
                    <div
                      className={`font-semibold text-sm flex items-center gap-2 ${s.value === "emergency" ? "text-red-400" : "text-foreground"}`}
                    >
                      {s.label}
                      {s.surchargePct > 0 && (
                        <span
                          className={`text-xs font-normal ${s.value === "emergency" ? "text-red-400" : "text-amber-400"}`}
                        >
                          +{s.surchargePct}% surcharge
                        </span>
                      )}
                      {s.surchargePct === 0 && (
                        <span className="text-xs font-normal text-emerald-400">
                          No surcharge
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{s.sub}</div>
                    {s.value === "emergency" && (
                      <div className="text-xs text-red-300 mt-1 font-semibold">
                        Pre-auth ₹2,000 required · Immediate dispatch
                      </div>
                    )}
                    {s.surchargePct === 0 && s.value !== "emergency" && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Earliest available: Tomorrow 9 AM
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(3)}
                className="border-border"
                data-ocid="client.booking.step4_back"
              >
                Back
              </Button>
              <Button
                className="btn-primary"
                onClick={() => setStep(5)}
                data-ocid="client.booking.step4_next"
              >
                Next: Review
              </Button>
            </div>
          </div>
        )}

        {/* Step 5: Review & Pay */}
        {step === 5 && (
          <div className="space-y-5" data-ocid="client.booking.step5_review">
            <h3 className="font-display font-semibold text-foreground">
              Review & Confirm Booking
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Booking Summary */}
              <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
                <div className="font-semibold text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  Booking Summary
                </div>
                {[
                  { label: "Building", value: selectedBuilding?.name },
                  { label: "City", value: selectedBuilding?.city },
                  { label: "Issue", value: issueCat?.label },
                  { label: "Priority", value: priorityObj.label },
                  { label: "Date", value: selectedDate },
                  { label: "Slot", value: slot.label },
                  {
                    label: "Est. Technician",
                    value: "Auto-assigned on confirmation",
                  },
                ].map((r) => (
                  <div key={r.label} className="flex justify-between">
                    <span className="text-muted-foreground">{r.label}</span>
                    <span
                      className={`text-foreground font-medium text-right max-w-[160px] truncate ${r.label === "Priority" && priority === 0 ? "text-red-400" : r.label === "Priority" && priority === 1 ? "text-orange-400" : ""}`}
                    >
                      {r.value || "—"}
                    </span>
                  </div>
                ))}
              </div>
              {/* GST Invoice Preview */}
              <div className="bg-muted/50 rounded-lg p-4 text-sm">
                <div className="font-semibold text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  GST Invoice Preview
                </div>
                <div className="text-xs text-muted-foreground mb-3">
                  {selectedBuilding?.name} — {issueCat?.label || "Service Job"}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Amount</span>
                    <span className="font-mono">
                      ₹{basePrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {slot.surcharge > 0 && (
                    <div className="flex justify-between">
                      <span
                        className={
                          slot.value === "emergency"
                            ? "text-red-400"
                            : "text-amber-400"
                        }
                      >
                        {slot.value === "emergency"
                          ? "Emergency Surcharge (18%)"
                          : "Evening Surcharge (5%)"}
                      </span>
                      <span
                        className={`font-mono ${slot.value === "emergency" ? "text-red-400" : "text-amber-400"}`}
                      >
                        +₹{slot.surcharge.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Platform Commission (
                      {selectedSlot === "emergency" ? "18%" : "15%"})
                    </span>
                    <span className="font-mono">
                      ₹{commission.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="border-t border-border pt-2 mt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        className={`text-[10px] ${gst.type === "CGST+SGST" ? "bg-blue-500/15 text-blue-300 border-blue-500/30" : "bg-purple-500/15 text-purple-300 border-purple-500/30"}`}
                      >
                        {gst.type}
                      </Badge>
                    </div>
                    {gst.type === "CGST+SGST" ? (
                      <>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            CGST (9%)
                          </span>
                          <span className="font-mono">
                            ₹{gst.cgst.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            SGST (9%)
                          </span>
                          <span className="font-mono">
                            ₹{gst.sgst.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">
                          IGST (18%)
                        </span>
                        <span className="font-mono">
                          ₹{gst.igst.toLocaleString("en-IN")}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold mt-2 pt-2 border-t border-border">
                      <span className="text-foreground">Total Payable</span>
                      <span className="text-accent font-mono text-base">
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-[10px] text-muted-foreground bg-purple-500/5 border border-purple-500/20 rounded p-2">
                  <span className="text-purple-300 font-semibold">
                    DocuSign:
                  </span>{" "}
                  Service agreement will be sent for digital signature upon
                  confirmation.
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-amber-400"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  data-ocid="client.booking.safety_checkbox"
                />
                <span className="text-sm text-muted-foreground">
                  I agree to IS 17900:2025 safety protocols and platform terms &
                  conditions
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-purple-400"
                  checked={docuSignAgreed}
                  onChange={(e) => setDocuSignAgreed(e.target.checked)}
                  data-ocid="client.booking.docusign_checkbox"
                />
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <FileSignature className="h-4 w-4 text-purple-400" /> DocuSign
                  Agreement — authorize digital signature on service order
                </span>
              </label>
            </div>
            {(!agreed || !docuSignAgreed) && (
              <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 rounded p-2">
                <AlertTriangle className="h-3 w-3" /> Please agree to both terms
                to confirm booking.
              </div>
            )}
            {createJob.isError && (
              <div className="text-xs text-red-400 bg-red-500/10 rounded p-2">
                {createJob.error instanceof Error
                  ? createJob.error.message
                  : "Failed to create job. Please try again."}
              </div>
            )}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(4)}
                className="border-border"
                data-ocid="client.booking.step5_back"
              >
                Back
              </Button>
              <Button
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 flex items-center gap-2"
                disabled={!agreed || !docuSignAgreed || createJob.isPending}
                onClick={handleSubmit}
                data-ocid="client.booking.submit_button"
              >
                {createJob.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />{" "}
                    <Calendar className="h-4 w-4" />
                  </>
                )}
                {createJob.isPending
                  ? "Booking…"
                  : `Confirm & Book ₹${total.toLocaleString("en-IN")}`}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
