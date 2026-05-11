import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { oemPartners, warrantyJobs } from "@/data/mockData";
import type { OEMPartner, WarrantyJob } from "@/types";
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  IndianRupee,
  Link,
  RefreshCw,
  Shield,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";

// Spec-required routing fees per job type
const ROUTING_FEE_BREAKDOWN = [
  {
    type: "Standard",
    fee: 250,
    color: "text-foreground",
    border: "border-border",
  },
  {
    type: "Emergency",
    fee: 450,
    color: "text-red-400",
    border: "border-red-500/20",
  },
  {
    type: "AMC",
    fee: 180,
    color: "text-amber-400",
    border: "border-amber-500/20",
  },
];
const ROUTING_FEE_MONTH_TOTAL = 42500;

// OEM GSTIN display map (spec-required)
const OEM_GSTIN_MAP: Record<string, string> = {
  oem1: "27AABCK1234F1ZX",
  oem2: "07AABCO5678G1ZY",
  oem3: "29AABCS9012H1ZZ",
  oem4: "19AABCT3456I1ZA",
};

// Status display
const OEM_STATUS_MAP: Record<
  string,
  { cls: string; dot: string; label: string; warning?: boolean }
> = {
  active: {
    cls: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    dot: "bg-emerald-500",
    label: "ACTIVE",
  },
  inactive: {
    cls: "border-red-500/40 text-red-400 bg-red-500/10",
    dot: "bg-red-500",
    label: "INACTIVE",
  },
  pending: {
    cls: "border-amber-500/40 text-amber-400 bg-amber-500/10",
    dot: "bg-amber-500",
    label: "WARNING",
    warning: true,
  },
};

function APIHealthDot({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`h-2 w-2 rounded-full ${ok ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`}
      />
      <span
        className={`text-[9px] font-mono ${ok ? "text-emerald-400" : "text-red-400"}`}
      >
        {label}
      </span>
    </div>
  );
}

function OEMCard({ oem, idx }: { oem: OEMPartner; idx: number }) {
  const lastSync = new Date(oem.lastSync);
  const syncAgo = Math.round((Date.now() - lastSync.getTime()) / 60000);
  const statusInfo = OEM_STATUS_MAP[oem.status] ?? OEM_STATUS_MAP.active;
  const gstin = OEM_GSTIN_MAP[oem.id] ?? oem.gstin;
  const isWarning = oem.id === "oem3"; // Schindler shows "Warning" per spec

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: idx * 0.08 }}
      data-ocid={`admin.oem.card.${idx + 1}`}
    >
      <Card
        className={`p-4 bg-card border-border hover:border-primary/30 transition-smooth h-full flex flex-col ${isWarning ? "border-amber-500/30" : ""}`}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-primary text-lg shrink-0">
              {oem.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-display font-bold text-foreground truncate">
                {oem.name
                  .replace(" Pvt Ltd", "")
                  .replace(" (ThyssenKrupp)", "")}
              </p>
              <p className="text-[10px] font-mono text-muted-foreground">
                {oem.city}, {oem.state}
              </p>
              <p className="text-[9px] font-mono text-muted-foreground/50 tracking-wider">
                GSTIN: {gstin}
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`${isWarning ? OEM_STATUS_MAP.pending.cls : statusInfo.cls} text-[9px] font-mono shrink-0 flex items-center gap-1`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isWarning ? "bg-amber-500" : statusInfo.dot} ${!isWarning ? "animate-pulse" : ""}`}
            />
            {isWarning ? "WARNING" : statusInfo.label}
          </Badge>
        </div>

        {/* API Health */}
        <div className="p-2 rounded-lg bg-muted/20 border border-border mb-3 grid grid-cols-3 gap-1.5">
          <APIHealthDot label="Webhook" ok={!isWarning} />
          <APIHealthDot label="Parts Sync" ok={true} />
          <APIHealthDot label="Job Push" ok={!isWarning} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono flex-1">
          <div>
            <p className="text-muted-foreground/60">Last Webhook</p>
            <p className="text-foreground font-semibold">{syncAgo}m ago</p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Warranty Jobs</p>
            <p className="text-amber-400 font-semibold">
              {oem.totalWarrantyJobs} active
            </p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Routing Fee/Job</p>
            <p className="text-foreground font-semibold">₹{oem.routingFee}</p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Contract Expiry</p>
            <p
              className={`font-semibold ${new Date(oem.contractExpiry) < new Date("2026-03-01") ? "text-amber-400" : "text-foreground"}`}
            >
              {oem.contractExpiry}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Parts Synced</p>
            <p className="text-teal-400 font-semibold">{oem.totalPartsSync}</p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Contact</p>
            <p className="text-foreground font-semibold truncate">
              {oem.contactName}
            </p>
          </div>
        </div>

        <div className="flex gap-2 mt-3 pt-3 border-t border-border/40">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 text-[10px] font-mono h-7 border-border hover:border-primary/40 hover:text-primary"
            data-ocid={`admin.oem.view_button.${idx + 1}`}
          >
            <Activity className="h-3 w-3 mr-1.5" />
            View Jobs
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-[10px] font-mono h-7 border-border hover:border-teal-500/40 hover:text-teal-400 px-2.5"
            data-ocid={`admin.oem.sync_button.${idx + 1}`}
          >
            <RefreshCw className="h-3 w-3" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function WarrantyStatusBadge({ status }: { status: WarrantyJob["status"] }) {
  const map: Record<WarrantyJob["status"], { cls: string }> = {
    PUSHED: { cls: "border-sky-500/30 text-sky-400 bg-sky-500/10" },
    MATCHED: { cls: "border-purple-500/30 text-purple-400 bg-purple-500/10" },
    ASSIGNED: { cls: "border-amber-500/30 text-amber-400 bg-amber-500/10" },
    COMPLETED: {
      cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    },
  };
  return (
    <Badge
      variant="outline"
      className={`text-[9px] font-mono px-1.5 py-0 ${map[status].cls}`}
    >
      {status}
    </Badge>
  );
}

export default function OEMTab() {
  const activePartners = oemPartners.filter(
    (o) => o.status === "active",
  ).length;
  const pendingJobs = warrantyJobs.filter(
    (w) => w.status === "PUSHED" || w.status === "MATCHED",
  ).length;
  const completedJobs = warrantyJobs.filter(
    (w) => w.status === "COMPLETED",
  ).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      data-ocid="admin.oem_tab"
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
          <Link className="h-4 w-4 text-sky-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-display font-bold text-foreground">
            OEM Partner API Integration
          </p>
          <p className="text-[10px] font-mono text-muted-foreground">
            Real-time warranty job push · Parts catalog sync · Completion report
            delivery · Flat routing fee per job
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <Wifi className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[10px] font-mono text-emerald-400">
              {activePartners} active
            </span>
          </div>
          <Badge
            variant="outline"
            className="border-amber-500/30 text-amber-400 text-[9px] font-mono"
          >
            {warrantyJobs.length} warranty jobs
          </Badge>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          {
            label: "OEM Partners",
            value: oemPartners.length,
            color: "text-sky-400",
            sub: "KONE · Otis · Schindler · TK",
          },
          {
            label: "Warranty Jobs Active",
            value: pendingJobs,
            color: "text-amber-400",
            sub: "Pending assignment",
          },
          {
            label: "Completed This Month",
            value: completedJobs,
            color: "text-emerald-400",
            sub: "With completion report",
          },
          {
            label: "Routing Fees This Month",
            value: `₹${(ROUTING_FEE_MONTH_TOTAL / 1000).toFixed(1)}K`,
            color: "text-primary",
            sub: "Std ₹250 / Emg ₹450",
          },
        ].map((s) => (
          <Card
            key={s.label}
            className="p-3 bg-card border-border"
            data-ocid={`admin.oem.stat.${s.label.toLowerCase().replace(/[^a-z]/g, "_")}`}
          >
            <p className={`text-2xl font-display font-bold ${s.color}`}>
              {s.value}
            </p>
            <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide mt-0.5">
              {s.label}
            </p>
            <p className="text-[9px] font-mono text-muted-foreground/50 mt-0.5">
              {s.sub}
            </p>
          </Card>
        ))}
      </div>

      {/* OEM partner cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {oemPartners.map((oem, idx) => (
          <OEMCard key={oem.id} oem={oem} idx={idx} />
        ))}
      </div>

      {/* Routing fee breakdown */}
      <Card className="p-4 bg-card border-border mb-6">
        <div className="flex items-center gap-2 mb-3">
          <IndianRupee className="h-4 w-4 text-primary" />
          <p className="text-sm font-display font-bold text-foreground">
            Routing Fee Summary
          </p>
          <Badge
            variant="outline"
            className="border-primary/30 text-primary text-[9px] font-mono ml-auto"
          >
            This Month: ₹{ROUTING_FEE_MONTH_TOTAL.toLocaleString("en-IN")}
          </Badge>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {ROUTING_FEE_BREAKDOWN.map((r) => (
            <div
              key={r.type}
              className={`p-3 rounded-lg border ${r.border} bg-muted/10 text-center`}
            >
              <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide">
                {r.type}
              </p>
              <p className={`text-2xl font-display font-bold ${r.color} mt-1`}>
                ₹{r.fee}
              </p>
              <p className="text-[9px] font-mono text-muted-foreground/50">
                per job
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Warranty jobs table */}
      <div data-ocid="admin.oem.warranty_jobs_table">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="h-4 w-4 text-amber-400" />
          <p className="text-sm font-display font-bold text-foreground">
            Incoming Warranty Jobs
          </p>
          <Badge
            variant="outline"
            className="text-[9px] font-mono border-amber-500/30 text-amber-400 px-1.5 py-0"
          >
            {warrantyJobs.length} total
          </Badge>
          <p className="text-[9px] font-mono text-muted-foreground/60 ml-auto">
            Auto-matched certified technicians · Flat routing fee applied
          </p>
        </div>
        <Card className="bg-card border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/10">
                  {[
                    "Job ID",
                    "OEM Partner",
                    "Elevator Serial",
                    "Building",
                    "Issue",
                    "Priority",
                    "Status",
                    "Auto-matched Tech",
                    "Pushed At",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-2.5 text-left font-mono text-[9px] uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {warrantyJobs.map((wj, idx) => (
                  <tr
                    key={wj.id}
                    className={`border-b border-border/40 hover:bg-muted/10 transition-colors ${wj.priority === "CRITICAL" ? "bg-red-500/3" : ""}`}
                    data-ocid={`admin.oem.warranty.item.${idx + 1}`}
                  >
                    <td className="px-3 py-2.5 font-mono text-[10px] text-primary font-bold">
                      {wj.id.toUpperCase()}
                    </td>
                    <td className="px-3 py-2.5">
                      <p className="text-[11px] text-foreground font-medium whitespace-nowrap">
                        {wj.oemName
                          .replace(" Pvt Ltd", "")
                          .replace(" India Ltd", "")
                          .replace(" (ThyssenKrupp)", "")}
                      </p>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {wj.elevatorSerial}
                    </td>
                    <td className="px-3 py-2.5">
                      <p className="text-[11px] text-foreground truncate max-w-[150px]">
                        {wj.buildingName}
                      </p>
                    </td>
                    <td className="px-3 py-2.5">
                      <p className="text-[10px] text-muted-foreground truncate max-w-[180px]">
                        {wj.issueDescription}
                      </p>
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge
                        variant="outline"
                        className={`text-[9px] font-mono px-1.5 py-0 ${
                          wj.priority === "CRITICAL"
                            ? "border-red-500/40 text-red-400"
                            : wj.priority === "HIGH"
                              ? "border-orange-500/40 text-orange-400"
                              : wj.priority === "MEDIUM"
                                ? "border-amber-500/40 text-amber-400"
                                : "border-border text-muted-foreground"
                        }`}
                      >
                        {wj.priority}
                      </Badge>
                    </td>
                    <td className="px-3 py-2.5">
                      <WarrantyStatusBadge status={wj.status} />
                    </td>
                    <td className="px-3 py-2.5 text-[11px] text-muted-foreground">
                      {wj.assignedTechnicianName ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="h-2.5 w-2.5 text-emerald-400 shrink-0" />
                          {wj.assignedTechnicianName}
                        </span>
                      ) : (
                        <span className="italic text-muted-foreground/30 text-[10px]">
                          Matching...
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {new Date(wj.pushedAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-2.5 border-t border-border bg-muted/10 flex items-center justify-between">
            <p className="text-[9px] font-mono text-muted-foreground">
              {warrantyJobs.length} warranty jobs · Algorithm matches certified
              OEM technicians within 5km
            </p>
            <p className="text-[9px] font-mono text-muted-foreground/50">
              Parts Synced:{" "}
              {oemPartners.reduce((s, o) => s + o.totalPartsSync, 0)} items
            </p>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
