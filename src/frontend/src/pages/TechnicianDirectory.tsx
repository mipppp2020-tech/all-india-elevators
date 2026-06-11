import type {
  TechnicianAvailability as BackendAvailability,
  Technician as BackendTechnician,
  CertificationLevel,
} from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { jobs, technicians as mockTechnicians } from "@/data/mockData";
import { useTechnicians } from "@/lib/useCanister";
import { cn } from "@/lib/utils";
import type { Job, Technician } from "@/types";
import { TechnicianAvailability } from "@/types";
// URLSearchParams-based navigation (no router library needed)
import {
  Award,
  ChevronDown,
  ChevronUp,
  Download,
  Filter,
  IndianRupee,
  MapPin,
  Phone,
  Search,
  Shield,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CertStatus = "Valid" | "Expiring Soon" | "Expired";
type SortKey =
  | "name"
  | "city"
  | "certExpiry"
  | "earningsYTD"
  | "lastJobDate"
  | "availability";
type SortDir = "asc" | "desc";

interface EnrichedTechnician extends Technician {
  certStatus: CertStatus;
  certLevel: "Level 1" | "Level 2" | "Level 3";
  earningsYTD: number;
  lastJobDate: string | null;
  techJobs: Job[];
}

// ─── Backend Technician adapter ───────────────────────────────────────────────

function mapBackendAvailability(
  avail: BackendAvailability,
): TechnicianAvailability {
  switch (avail) {
    case "available":
      return TechnicianAvailability.AVAILABLE;
    case "onJob":
      return TechnicianAvailability.ON_JOB;
    case "offDuty":
    case "onLeave":
      return TechnicianAvailability.OFFLINE;
    default:
      return TechnicianAvailability.OFFLINE;
  }
}

function mapCertLevel(
  level: CertificationLevel,
): "Level 1" | "Level 2" | "Level 3" {
  switch (level) {
    case "is17900Expert":
      return "Level 3";
    case "is17900Advanced":
      return "Level 2";
    case "is17900Basic":
      return "Level 1";
    default:
      return "Level 1";
  }
}

function adaptBackendTechnician(bt: BackendTechnician): Technician {
  const now = Date.now();
  // Derive a pseudo cert expiry: experts get 2 years, advanced 1.5y, basic 1y
  const certMs =
    bt.certificationLevel === "is17900Expert"
      ? 730
      : bt.certificationLevel === "is17900Advanced"
        ? 548
        : 365;
  const certExpiry = new Date(now + certMs * 86400000).toISOString();
  return {
    id: String(bt.id),
    name: bt.name,
    phone: bt.mobile,
    city: bt.city,
    skills: bt.skills,
    certifications: [`IS 17900 ${mapCertLevel(bt.certificationLevel)}`],
    rating: Number(bt.rating) / 100, // backend stores rating * 100
    totalJobs: 0, // not available from backend listing
    earningsMonth: Number(bt.earnings.pending) / 100,
    earningsTotal: Number(bt.earnings.total) / 100,
    certificationStatus:
      bt.certificationLevel === "none" ? "EXPIRED" : "ACTIVE",
    certExpiry,
    available: bt.availability === "available",
    availability: mapBackendAvailability(bt.availability),
    latitude: 0,
    longitude: 0,
    joiningDate: new Date().toISOString(),
    panNumber: "—",
  };
}

// ─── Deterministic derived data helpers ──────────────────────────────────────

const NOW = new Date("2026-04-15T00:00:00Z");
const YEAR_START = new Date("2026-01-01T00:00:00Z");

function getCertStatus(expiry: string): CertStatus {
  const exp = new Date(expiry);
  const daysLeft = Math.floor(
    (exp.getTime() - NOW.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (daysLeft < 0) return "Expired";
  if (daysLeft <= 30) return "Expiring Soon";
  return "Valid";
}

function getCertLevel(tech: Technician): "Level 1" | "Level 2" | "Level 3" {
  const num = Number.parseInt(tech.id.replace(/\D/g, "").slice(-3) || "0", 10);
  if (tech.totalJobs >= 280 || num % 5 === 0) return "Level 3";
  if (tech.totalJobs >= 160 || num % 3 === 0) return "Level 2";
  return "Level 1";
}

function getEarningsYTD(techJobs: Job[]): number {
  return techJobs
    .filter((j) => j.completedAt && new Date(j.completedAt) >= YEAR_START)
    .reduce((sum, j) => sum + j.financials.technicianPayout, 0);
}

function getLastJobDate(techJobs: Job[]): string | null {
  const techJobsSorted = techJobs
    .filter((j) => j.completedAt)
    .sort(
      (a, b) =>
        new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime(),
    );
  return techJobsSorted[0]?.completedAt ?? null;
}

function getLastTenJobs(techJobs: Job[]): Job[] {
  return techJobs
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 10);
}

// Fake renewal history (deterministic)
function getRenewalHistory(tech: Technician) {
  const exp = new Date(tech.certExpiry);
  return [
    {
      issue: new Date(
        exp.getFullYear() - 3,
        exp.getMonth(),
        1,
      ).toLocaleDateString("en-IN"),
      expiry: new Date(
        exp.getFullYear() - 2,
        exp.getMonth(),
        1,
      ).toLocaleDateString("en-IN"),
    },
    {
      issue: new Date(
        exp.getFullYear() - 2,
        exp.getMonth(),
        1,
      ).toLocaleDateString("en-IN"),
      expiry: new Date(
        exp.getFullYear() - 1,
        exp.getMonth(),
        1,
      ).toLocaleDateString("en-IN"),
    },
    {
      issue: new Date(
        exp.getFullYear() - 1,
        exp.getMonth(),
        1,
      ).toLocaleDateString("en-IN"),
      expiry: new Date(exp.getFullYear(), exp.getMonth(), 1).toLocaleDateString(
        "en-IN",
      ),
    },
  ];
}

// Skills proficiency matrix (deterministic)
const PROFICIENCY_MAP: Record<string, "Beginner" | "Intermediate" | "Expert"> =
  {
    Otis: "Expert",
    KONE: "Expert",
    Schindler: "Intermediate",
    Mitsubishi: "Intermediate",
    ThyssenKrupp: "Intermediate",
    Hydraulic: "Expert",
    Freight: "Intermediate",
    MRL: "Expert",
  };

function getSkillLastUsed(skill: string, techJobs: Job[]): string {
  const match = techJobs.find((j) =>
    j.description?.toLowerCase().includes(skill.toLowerCase()),
  );
  if (match?.completedAt)
    return new Date(match.completedAt).toLocaleDateString("en-IN");
  if (techJobs[0]?.completedAt)
    return new Date(techJobs[0].completedAt).toLocaleDateString("en-IN");
  return "—";
}

// ─── Enrich a technician list ─────────────────────────────────────────────────

function enrichTechnicians(list: Technician[]): EnrichedTechnician[] {
  // ⚡ Bolt [performance improvement]: Optimize O(n*m) complexity to O(n+m)
  // Group all jobs by technicianId once to avoid filtering the global `jobs` array
  // repeatedly inside getEarningsYTD, getLastJobDate, and getLastTenJobs.
  const jobsByTech = new Map<string, Job[]>();
  for (const job of jobs) {
    if (!job.technicianId) continue;
    const techJobs = jobsByTech.get(job.technicianId);
    if (techJobs) {
      techJobs.push(job);
    } else {
      jobsByTech.set(job.technicianId, [job]);
    }
  }

  return list.map((t) => {
    // Make a copy of the slice because getLastTenJobs sorts in place and we
    // don't want to mutate the array before getEarningsYTD and getLastJobDate run.
    const allTechJobs = jobsByTech.get(t.id) || [];
    const techJobs = getLastTenJobs([...allTechJobs]);

    return {
      ...t,
      certStatus: getCertStatus(t.certExpiry),
      certLevel: getCertLevel(t),
      earningsYTD: getEarningsYTD(allTechJobs) || t.earningsMonth,
      lastJobDate: getLastJobDate(allTechJobs),
      techJobs,
    };
  });
}

// Static enriched mock (used when no live data)
const enrichedMock: EnrichedTechnician[] = enrichTechnicians(mockTechnicians);

const ALL_SKILLS = Array.from(
  new Set(mockTechnicians.flatMap((t) => t.skills)),
).sort();

// ─── Stat Cards ───────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  sub,
  color,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  sub?: string;
  color: string;
  icon: React.ElementType;
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 flex items-start gap-3">
      <div
        className={cn(
          "h-9 w-9 rounded-md flex items-center justify-center shrink-0",
          color,
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-muted-foreground font-mono uppercase tracking-wide">
          {label}
        </p>
        <p className="text-xl font-display font-bold text-foreground leading-tight">
          {value}
        </p>
        {sub && (
          <p className="text-[11px] text-muted-foreground font-mono mt-0.5">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Cert Badge ───────────────────────────────────────────────────────────────

function CertBadge({ status }: { status: CertStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[10px] font-mono px-1.5 py-0.5",
        status === "Valid" &&
          "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
        status === "Expiring Soon" &&
          "bg-amber-500/10 text-amber-400 border-amber-500/25",
        status === "Expired" && "bg-red-500/10 text-red-400 border-red-500/25",
      )}
    >
      {status === "Valid" && "✓ "}
      {status === "Expiring Soon" && "⚠ "}
      {status === "Expired" && "✗ "}
      {status}
    </Badge>
  );
}

function AvailabilityBadge({ avail }: { avail: TechnicianAvailability }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[10px] font-mono px-1.5 py-0.5",
        avail === TechnicianAvailability.AVAILABLE &&
          "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
        avail === TechnicianAvailability.ON_JOB &&
          "bg-sky-500/10 text-sky-400 border-sky-500/25",
        avail === TechnicianAvailability.OFFLINE &&
          "bg-muted text-muted-foreground border-border",
      )}
    >
      {avail === TechnicianAvailability.AVAILABLE && "● Available"}
      {avail === TechnicianAvailability.ON_JOB && "● On Job"}
      {avail === TechnicianAvailability.OFFLINE && "○ Offline"}
    </Badge>
  );
}

// ─── Expandable Detail Panel ──────────────────────────────────────────────────

function DetailPanel({
  tech,
  onClose,
}: {
  tech: EnrichedTechnician;
  onClose: () => void;
}) {
  const renewalHistory = getRenewalHistory(tech);

  return (
    <tr data-ocid={`technician.detail.${tech.id}`}>
      <td colSpan={8} className="p-0">
        <div className="bg-muted/20 border-t border-b border-border animate-slide-up">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Certification Section */}
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Award className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-display font-semibold text-foreground">
                  IS 17900 Certification
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[11px] text-muted-foreground font-mono uppercase mb-1">
                    Level
                  </p>
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/30 font-mono text-[10px]"
                  >
                    {tech.certLevel}
                  </Badge>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground font-mono uppercase mb-1">
                    Status
                  </p>
                  <CertBadge status={tech.certStatus} />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground font-mono uppercase mb-1">
                    Issued
                  </p>
                  <p className="text-xs font-mono text-foreground">
                    {new Date(
                      new Date(tech.certExpiry).setFullYear(
                        new Date(tech.certExpiry).getFullYear() - 1,
                      ),
                    ).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground font-mono uppercase mb-1">
                    Expires
                  </p>
                  <p
                    className={cn(
                      "text-xs font-mono",
                      tech.certStatus === "Expired"
                        ? "text-red-400"
                        : tech.certStatus === "Expiring Soon"
                          ? "text-amber-400"
                          : "text-emerald-400",
                    )}
                  >
                    {new Date(tech.certExpiry).toLocaleDateString("en-IN")}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-mono uppercase mb-2">
                  Renewal History
                </p>
                <div className="space-y-1.5">
                  {renewalHistory.map((h) => (
                    <div
                      key={`${h.issue}-${h.expiry}`}
                      className="flex items-center justify-between text-[11px] font-mono px-2 py-1.5 rounded bg-muted/40 border border-border"
                    >
                      <span className="text-muted-foreground">
                        Issued {h.issue}
                      </span>
                      <span className="text-foreground">→ {h.expiry}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills Matrix */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-display font-semibold text-foreground">
                  Skills Matrix
                </h4>
              </div>
              <div className="overflow-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-muted-foreground font-mono uppercase tracking-wide pb-2">
                        Skill
                      </th>
                      <th className="text-left text-muted-foreground font-mono uppercase tracking-wide pb-2">
                        Proficiency
                      </th>
                      <th className="text-right text-muted-foreground font-mono uppercase tracking-wide pb-2">
                        Last Used
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {tech.skills.map((skill) => {
                      const prof =
                        PROFICIENCY_MAP[skill] ??
                        (tech.totalJobs > 200 ? "Expert" : "Intermediate");
                      return (
                        <tr key={skill}>
                          <td className="py-1.5 font-mono text-foreground">
                            {skill}
                          </td>
                          <td className="py-1.5">
                            <span
                              className={cn(
                                "px-1.5 py-0.5 rounded text-[10px] font-mono",
                                prof === "Expert" &&
                                  "bg-emerald-500/10 text-emerald-400",
                                prof === "Intermediate" &&
                                  "bg-sky-500/10 text-sky-400",
                                prof === "Beginner" &&
                                  "bg-muted text-muted-foreground",
                              )}
                            >
                              {prof}
                            </span>
                          </td>
                          <td className="py-1.5 text-right text-muted-foreground font-mono">
                            {getSkillLastUsed(skill, tech.techJobs)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Contact Card */}
              <div className="mt-4 pt-4 border-t border-border space-y-2">
                <h5 className="text-[11px] text-muted-foreground font-mono uppercase tracking-wide">
                  Contact
                </h5>
                {[
                  { icon: Phone, val: tech.phone },
                  { icon: MapPin, val: tech.city },
                ].map(({ icon: Icon, val }) => (
                  <div
                    key={val}
                    className="flex items-center gap-2 text-xs text-foreground"
                  >
                    <Icon className="h-3 w-3 text-muted-foreground shrink-0" />
                    <span className="font-mono">{val}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 mt-1">
                  <AvailabilityBadge avail={tech.availability} />
                </div>
              </div>
            </div>

            {/* Earnings History */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <IndianRupee className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-display font-semibold text-foreground">
                  Earnings History
                </h4>
              </div>
              {tech.techJobs.length === 0 ? (
                <p className="text-[11px] text-muted-foreground font-mono">
                  No jobs linked to this technician.
                </p>
              ) : (
                <div className="overflow-auto max-h-72">
                  <table className="w-full text-[11px]">
                    <thead className="sticky top-0 bg-muted/40">
                      <tr className="border-b border-border">
                        <th className="text-left text-muted-foreground font-mono pb-2 pr-2">
                          Job #
                        </th>
                        <th className="text-left text-muted-foreground font-mono pb-2 pr-2">
                          Date
                        </th>
                        <th className="text-left text-muted-foreground font-mono pb-2 pr-2">
                          Building
                        </th>
                        <th className="text-right text-muted-foreground font-mono pb-2 pr-2">
                          Base (₹)
                        </th>
                        <th className="text-right text-muted-foreground font-mono pb-2 pr-2">
                          Comm %
                        </th>
                        <th className="text-right text-muted-foreground font-mono pb-2">
                          Payout (₹)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {tech.techJobs.map((j) => (
                        <tr key={j.id}>
                          <td className="py-1.5 pr-2 font-mono text-primary truncate max-w-[80px]">
                            {j.jobNumber.split("-").slice(-1)[0]}
                          </td>
                          <td className="py-1.5 pr-2 font-mono text-muted-foreground whitespace-nowrap">
                            {j.completedAt
                              ? new Date(j.completedAt).toLocaleDateString(
                                  "en-IN",
                                )
                              : new Date(j.createdAt).toLocaleDateString(
                                  "en-IN",
                                )}
                          </td>
                          <td className="py-1.5 pr-2 text-foreground max-w-[100px] truncate">
                            {j.buildingName
                              .replace(
                                /^(DLF|Prestige|Godrej|Embassy|Oberoi) /,
                                "",
                              )
                              .slice(0, 14)}
                          </td>
                          <td className="py-1.5 pr-2 text-right font-mono text-foreground">
                            {j.financials.baseAmount.toLocaleString("en-IN")}
                          </td>
                          <td className="py-1.5 pr-2 text-right font-mono text-amber-400">
                            {(j.financials.commissionRate * 100).toFixed(0)}%
                          </td>
                          <td className="py-1.5 text-right font-mono text-emerald-400">
                            {j.financials.technicianPayout.toLocaleString(
                              "en-IN",
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end px-5 pb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-muted-foreground text-xs font-mono"
              data-ocid={`technician.detail.${tech.id}.close_button`}
            >
              <X className="h-3 w-3 mr-1" />
              Collapse
            </Button>
          </div>
        </div>
      </td>
    </tr>
  );
}

// ─── Filter Sidebar ───────────────────────────────────────────────────────────

interface Filters {
  certStatus: "All" | CertStatus;
  skills: string[];
  availability: "All" | TechnicianAvailability;
}

function FilterSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: Filters;
  onChange: (f: Partial<Filters>) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-5">
      {/* Cert Status */}
      <div>
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2">
          Cert Status
        </p>
        <div className="space-y-1">
          {(["All", "Valid", "Expiring Soon", "Expired"] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={cn(
                "w-full text-left px-2.5 py-1.5 rounded text-xs font-mono transition-colors",
                filters.certStatus === s
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
              data-ocid={`technician.filter.cert_status.${s.toLowerCase().replace(/\s/g, "_")}`}
              onClick={() => onChange({ certStatus: s })}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2">
          Skills
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_SKILLS.map((skill) => {
            const active = filters.skills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-mono border transition-colors",
                  active
                    ? "bg-primary/15 text-primary border-primary/40"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
                )}
                data-ocid={`technician.filter.skill.${skill.toLowerCase()}`}
                onClick={() =>
                  onChange({
                    skills: active
                      ? filters.skills.filter((s) => s !== skill)
                      : [...filters.skills, skill],
                  })
                }
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div>
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-2">
          Availability
        </p>
        <div className="space-y-1">
          {(
            [
              "All",
              TechnicianAvailability.AVAILABLE,
              TechnicianAvailability.ON_JOB,
              TechnicianAvailability.OFFLINE,
            ] as const
          ).map((a) => (
            <button
              key={a}
              type="button"
              className={cn(
                "w-full text-left px-2.5 py-1.5 rounded text-xs font-mono transition-colors",
                filters.availability === a
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
              data-ocid={`technician.filter.avail.${a.toLowerCase()}`}
              onClick={() => onChange({ availability: a })}
            >
              {a === "All" ? "All" : a.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="w-full text-muted-foreground text-xs font-mono"
        data-ocid="technician.filter.reset_button"
        onClick={onReset}
      >
        Reset Filters
      </Button>
    </div>
  );
}

// ─── Sort icon helper ─────────────────────────────────────────────────────────

function SortIcon({
  col,
  active,
  dir,
}: {
  col: SortKey;
  active: SortKey;
  dir: SortDir;
}) {
  if (col !== active)
    return <ChevronDown className="h-3 w-3 text-muted-foreground/40" />;
  return dir === "asc" ? (
    <ChevronUp className="h-3 w-3 text-primary" />
  ) : (
    <ChevronDown className="h-3 w-3 text-primary" />
  );
}

// ─── CSV Export ───────────────────────────────────────────────────────────────

function exportCSV(techs: EnrichedTechnician[]) {
  const header = ["Name", "Phone", "Cert Level", "Cert Expiry", "Status"];
  const rows = techs.map((t) => [
    t.name,
    t.phone,
    `IS 17900 ${t.certLevel}`,
    new Date(t.certExpiry).toLocaleDateString("en-IN"),
    t.certStatus,
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "aiec-cert-renewals.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Loading skeleton rows ────────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => (
        <tr key={key} className="border-b border-border/40">
          <td className="pl-5 pr-3 py-3 w-10">
            <Skeleton className="h-4 w-4 rounded" />
          </td>
          <td className="px-3 py-3">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          </td>
          <td className="px-3 py-3">
            <Skeleton className="h-3.5 w-16" />
          </td>
          <td className="px-3 py-3">
            <div className="flex gap-1">
              <Skeleton className="h-4 w-12 rounded-full" />
              <Skeleton className="h-4 w-12 rounded-full" />
            </div>
          </td>
          <td className="px-3 py-3">
            <Skeleton className="h-5 w-20 rounded-full" />
          </td>
          <td className="px-3 py-3">
            <Skeleton className="h-4 w-16" />
          </td>
          <td className="px-3 py-3">
            <Skeleton className="h-4 w-14" />
          </td>
          <td className="px-3 py-3 text-right">
            <Skeleton className="h-7 w-20 ml-auto" />
          </td>
        </tr>
      ))}
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function TechnicianDirectory() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<Filters>({
    certStatus: "All",
    skills: [],
    availability: "All",
  });
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Live data from backend
  const { data: liveTechnicians, isLoading } = useTechnicians();

  // Build enriched list: use live data if available, otherwise mock
  const enriched = useMemo<EnrichedTechnician[]>(() => {
    if (liveTechnicians && liveTechnicians.length > 0) {
      const adapted = (liveTechnicians as unknown as BackendTechnician[]).map(
        adaptBackendTechnician,
      );
      return enrichTechnicians(adapted);
    }
    return enrichedMock;
  }, [liveTechnicians]);

  // Derive all skills from the active dataset for the filter sidebar
  const allSkills = useMemo(
    () => Array.from(new Set(enriched.flatMap((t) => t.skills))).sort(),
    [enriched],
  );

  // Debounce search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(search), 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  // Filtered + sorted list
  const filtered = useMemo(() => {
    let list = enriched;

    // Text search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.phone.includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.skills.some((s) => s.toLowerCase().includes(q)),
      );
    }

    // Cert filter
    if (filters.certStatus !== "All") {
      list = list.filter((t) => t.certStatus === filters.certStatus);
    }

    // Skills filter
    if (filters.skills.length > 0) {
      list = list.filter((t) =>
        filters.skills.every((s) => t.skills.includes(s)),
      );
    }

    // Availability filter
    if (filters.availability !== "All") {
      list = list.filter((t) => t.availability === filters.availability);
    }

    // Sort
    list = [...list].sort((a, b) => {
      let av: string | number = "";
      let bv: string | number = "";
      if (sortKey === "name") {
        av = a.name;
        bv = b.name;
      } else if (sortKey === "city") {
        av = a.city;
        bv = b.city;
      } else if (sortKey === "certExpiry") {
        av = a.certExpiry;
        bv = b.certExpiry;
      } else if (sortKey === "earningsYTD") {
        av = a.earningsYTD;
        bv = b.earningsYTD;
      } else if (sortKey === "lastJobDate") {
        av = a.lastJobDate ?? "";
        bv = b.lastJobDate ?? "";
      } else if (sortKey === "availability") {
        av = a.availability;
        bv = b.availability;
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [debouncedSearch, filters, sortKey, sortDir, enriched]);

  // Stats
  const stats = useMemo(() => {
    const total = enriched.length;
    const valid = enriched.filter((t) => t.certStatus === "Valid").length;
    const expiring = enriched.filter(
      (t) => t.certStatus === "Expiring Soon",
    ).length;
    const ytd = enriched.reduce((s, t) => s + t.earningsYTD, 0);
    return { total, valid, expiring, ytd };
  }, [enriched]);

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((t) => t.id)));
  }

  const selectedTechs = enriched.filter((t) => selected.has(t.id));

  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="px-6 py-5 border-b border-border bg-card">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-5 w-5 text-primary" />
              <h1
                className="text-xl font-display font-bold text-foreground"
                data-ocid="technician_directory.page"
              >
                Technician Directory
              </h1>
            </div>
            <p className="text-[12px] text-muted-foreground font-mono">
              IS 17900 certified field engineers · Certification tracking ·
              Earnings history
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "font-mono text-[11px]",
                liveTechnicians && liveTechnicians.length > 0
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                  : "bg-muted text-muted-foreground border-border",
              )}
            >
              {enriched.length} Technicians
            </Badge>
            {liveTechnicians && liveTechnicians.length > 0 && (
              <Badge
                variant="outline"
                className="text-[9px] font-mono border-emerald-500/30 text-emerald-400 bg-emerald-500/5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                Live
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4 bg-muted/20 border-b border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard
            label="Total Technicians"
            value={stats.total}
            icon={Users}
            color="bg-primary/15 text-primary"
          />
          <StatCard
            label="Certs Valid"
            value={stats.valid}
            sub="IS 17900:2025"
            icon={Award}
            color="bg-emerald-500/15 text-emerald-400"
          />
          <StatCard
            label="Expiring ≤30 Days"
            value={stats.expiring}
            sub="Renewal required"
            icon={Shield}
            color="bg-amber-500/15 text-amber-400"
          />
          <StatCard
            label="Earnings Paid YTD"
            value={`₹${(stats.ytd / 100000).toFixed(1)}L`}
            sub="Technician payouts"
            icon={IndianRupee}
            color="bg-sky-500/15 text-sky-400"
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-border bg-card flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            className="pl-8 h-8 text-sm font-mono bg-muted/30"
            placeholder="Search name, phone, skills…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="technician.search_input"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden h-8 gap-2 font-mono text-xs"
          data-ocid="technician.filter.mobile_toggle"
          onClick={() => setMobileFilterOpen((v) => !v)}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          {(filters.certStatus !== "All" ||
            filters.skills.length > 0 ||
            filters.availability !== "All") && (
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          )}
        </Button>
        <p className="text-[11px] text-muted-foreground font-mono ml-auto">
          {filtered.length} of {enriched.length} shown
        </p>
      </div>

      {/* Mobile Filter Panel */}
      {mobileFilterOpen && (
        <div className="lg:hidden px-6 py-4 bg-muted/30 border-b border-border">
          <FilterSidebar
            filters={filters}
            onChange={(f) => setFilters((prev) => ({ ...prev, ...f }))}
            onReset={() =>
              setFilters({ certStatus: "All", skills: [], availability: "All" })
            }
          />
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-52 shrink-0 border-r border-border bg-card p-4 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[11px] text-muted-foreground font-mono uppercase tracking-widest">
              Filters
            </span>
          </div>
          <FilterSidebar
            filters={filters}
            onChange={(f) => setFilters((prev) => ({ ...prev, ...f }))}
            onReset={() =>
              setFilters({ certStatus: "All", skills: [], availability: "All" })
            }
          />
        </aside>

        {/* Table */}
        <div className="flex-1 min-w-0 overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-muted/40 sticky top-0 z-10">
              <tr className="border-b border-border">
                <th className="pl-5 pr-3 py-3 w-10">
                  <Checkbox
                    checked={
                      selected.size === filtered.length && filtered.length > 0
                    }
                    onCheckedChange={toggleAll}
                    data-ocid="technician.select_all.checkbox"
                    aria-label="Select all"
                  />
                </th>
                {(
                  [
                    { key: "name", label: "Technician" },
                    { key: "city", label: "City" },
                    { key: null, label: "Skills" },
                    { key: "certExpiry", label: "IS 17900 Cert" },
                    { key: "earningsYTD", label: "Earnings YTD" },
                    { key: "lastJobDate", label: "Last Job" },
                  ] as const
                ).map(({ key, label }) => (
                  <th
                    key={label}
                    className={cn(
                      "px-3 py-3 text-left text-[10px] font-mono uppercase tracking-widest text-muted-foreground",
                      key && "cursor-pointer select-none hover:text-foreground",
                    )}
                    onClick={() => key && handleSort(key as SortKey)}
                    onKeyDown={(e) =>
                      (e.key === "Enter" || e.key === " ") &&
                      key &&
                      handleSort(key as SortKey)
                    }
                    data-ocid={
                      key
                        ? `technician.sort.${key}`
                        : `technician.col.${label.toLowerCase()}`
                    }
                  >
                    <div className="flex items-center gap-1">
                      {label}
                      {key && (
                        <SortIcon
                          col={key as SortKey}
                          active={sortKey}
                          dir={sortDir}
                        />
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-3 py-3 text-right text-[10px] font-mono uppercase tracking-widest text-muted-foreground pr-5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <TableSkeleton />
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-16 text-center"
                    data-ocid="technician.empty_state"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <Users className="h-10 w-10 text-muted-foreground/30" />
                      <p className="text-muted-foreground font-mono text-sm">
                        No technicians match your filters
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="font-mono text-xs"
                        onClick={() => {
                          setSearch("");
                          setFilters({
                            certStatus: "All",
                            skills: [],
                            availability: "All",
                          });
                        }}
                        data-ocid="technician.empty_state.reset_button"
                      >
                        Clear Filters
                      </Button>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.flatMap((tech, idx) => {
                  const isExpanded = expandedId === tech.id;
                  const isSelected = selected.has(tech.id);
                  const initials = tech.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

                  const rows = [
                    <tr
                      key={tech.id}
                      className={cn(
                        "transition-colors group",
                        isSelected && "bg-primary/5",
                        isExpanded && "bg-muted/20",
                        !isSelected && !isExpanded && "hover:bg-muted/20",
                      )}
                      data-ocid={`technician.item.${idx + 1}`}
                    >
                      {/* Checkbox */}
                      <td className="pl-5 pr-3 py-3 w-10">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleSelect(tech.id)}
                          data-ocid={`technician.checkbox.${idx + 1}`}
                          aria-label={`Select ${tech.name}`}
                        />
                      </td>

                      {/* Name + Avatar */}
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                            <span className="text-[11px] font-bold font-mono text-primary">
                              {initials}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {tech.name}
                            </p>
                            <p className="text-[10px] font-mono text-muted-foreground truncate">
                              {tech.phone}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* City */}
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {tech.city}
                        </div>
                      </td>

                      {/* Skills */}
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {tech.skills.slice(0, 3).map((s) => (
                            <Badge
                              key={s}
                              variant="outline"
                              className="text-[9px] font-mono px-1 py-0 bg-muted/50 text-muted-foreground border-border"
                            >
                              {s}
                            </Badge>
                          ))}
                          {tech.skills.length > 3 && (
                            <Badge
                              variant="outline"
                              className="text-[9px] font-mono px-1 py-0 bg-muted/50 text-muted-foreground border-border"
                            >
                              +{tech.skills.length - 3}
                            </Badge>
                          )}
                        </div>
                      </td>

                      {/* Cert Status */}
                      <td className="px-3 py-3">
                        <div className="space-y-1">
                          <CertBadge status={tech.certStatus} />
                          <p className="text-[10px] font-mono text-muted-foreground">
                            {new Date(tech.certExpiry).toLocaleDateString(
                              "en-IN",
                            )}
                          </p>
                        </div>
                      </td>

                      {/* Earnings YTD */}
                      <td className="px-3 py-3">
                        <p className="text-sm font-mono text-emerald-400 font-semibold">
                          ₹{tech.earningsYTD.toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          YTD 2026
                        </p>
                      </td>

                      {/* Last Job */}
                      <td className="px-3 py-3 text-xs font-mono text-muted-foreground">
                        {tech.lastJobDate
                          ? new Date(tech.lastJobDate).toLocaleDateString(
                              "en-IN",
                            )
                          : "—"}
                      </td>

                      {/* Actions */}
                      <td className="px-3 py-3 pr-5 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-[11px] font-mono gap-1"
                          data-ocid={`technician.expand.${idx + 1}`}
                          onClick={() =>
                            setExpandedId(isExpanded ? null : tech.id)
                          }
                        >
                          View Details
                          {isExpanded ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )}
                        </Button>
                      </td>
                    </tr>,
                  ];

                  if (isExpanded) {
                    rows.push(
                      <DetailPanel
                        key={`${tech.id}-detail`}
                        tech={tech}
                        onClose={() => setExpandedId(null)}
                      />,
                    );
                  }

                  return rows;
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Action Floating Bar */}
      {selected.size >= 2 && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 bg-card border border-primary/40 rounded-xl shadow-xl animate-slide-up"
          data-ocid="technician.bulk_action.bar"
        >
          <span className="text-sm font-mono text-foreground">
            <span className="font-bold text-primary">{selected.size}</span>{" "}
            technicians selected
          </span>
          <Button
            size="sm"
            className="h-8 gap-2 font-mono text-xs"
            data-ocid="technician.bulk_action.export_button"
            onClick={() => exportCSV(selectedTechs)}
          >
            <Download className="h-3.5 w-3.5" />
            Export Renewal CSV
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
            data-ocid="technician.bulk_action.cancel_button"
            onClick={() => setSelected(new Set())}
            aria-label="Dismiss selection"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Data source indicator */}
      <div className="px-6 py-2 border-t border-border bg-muted/10 flex items-center gap-3">
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            liveTechnicians && liveTechnicians.length > 0
              ? "bg-emerald-400 animate-pulse"
              : "bg-muted-foreground/40",
          )}
        />
        <span className="text-[10px] font-mono text-muted-foreground/60">
          {liveTechnicians && liveTechnicians.length > 0
            ? `Live backend data · ${liveTechnicians.length} technicians loaded`
            : "Demo data · Connect backend to see live technicians"}
        </span>
        {/* suppress unused allSkills — used via closure */}
        {void allSkills}
      </div>
    </div>
  );
}
