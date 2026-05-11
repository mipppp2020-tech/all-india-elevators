import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Award,
  Bell,
  Building2,
  CheckCircle2,
  Download,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { BIS_CERTIFICATES } from "./complianceData";

const STATUS_CONFIG: Record<string, { cls: string; label: string }> = {
  ACTIVE: {
    cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    label: "ACTIVE",
  },
  EXPIRING: {
    cls: "border-amber-500/30 text-amber-400 bg-amber-500/10 animate-pulse",
    label: "90-DAY ALERT",
  },
  EXPIRED: {
    cls: "border-red-500/30 text-red-400 bg-red-500/10",
    label: "EXPIRED",
  },
  PENDING: {
    cls: "border-border text-muted-foreground bg-muted/30",
    label: "PENDING",
  },
};

const ALERT_THRESHOLDS = [
  { days: 90, label: "90 days prior", active: true },
  { days: 30, label: "30 days prior", active: true },
  { days: 7, label: "7 days prior", active: true },
  { days: 0, label: "Day of expiry", active: true },
];

export function ComplianceBISTab() {
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const brands = Array.from(new Set(BIS_CERTIFICATES.map((c) => c.brand)));

  const filtered = BIS_CERTIFICATES.filter((c) => {
    const bMatch = brandFilter === "ALL" || c.brand === brandFilter;
    const sMatch = statusFilter === "ALL" || c.status === statusFilter;
    return bMatch && sMatch;
  });

  const activeCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "ACTIVE",
  ).length;
  const expiringCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "EXPIRING",
  ).length;
  const expiredCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "EXPIRED",
  ).length;
  const pendingCount = BIS_CERTIFICATES.filter(
    (c) => c.status === "PENDING",
  ).length;
  const requireRenewal = expiredCount + pendingCount + expiringCount;

  // For bulk renewal: get unique brands with expired/expiring certs
  const brandsNeedingRenewal = Array.from(
    new Set(
      BIS_CERTIFICATES.filter(
        (c) => c.status === "EXPIRED" || c.status === "EXPIRING",
      ).map((c) => c.brand),
    ),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
          <Award className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-display font-bold text-lg text-foreground">
              BIS Certification — IS 17900:2025 Mandatory Compliance (Effective
              December 2025)
            </h2>
            <Badge
              variant="outline"
              className="border-primary/30 text-primary bg-primary/10 text-xs font-mono"
            >
              BIS Accredited
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            IS 17900:2025 · Mandatory from December 2025 · BIS-accredited
            inspection bodies · Maharashtra Lift Act 1939
          </p>
        </div>
      </div>

      {/* Critical alert */}
      <div
        className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 flex items-start gap-3"
        data-ocid="bis.renewal_alert"
      >
        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-display font-bold text-amber-300 text-sm">
            IS 17900:2025 mandatory from December 2025 — {requireRenewal}{" "}
            elevators require renewal action
          </p>
          <p className="text-xs text-amber-400/80 mt-1">
            {expiredCount} expired certificates · {expiringCount} expiring
            within 90 days · {pendingCount} pending first certification · Action
            required before Dec 2025.
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        data-ocid="bis.summary_stats"
      >
        {[
          {
            label: "Active Certificates",
            value: activeCount.toString(),
            cls: "border-emerald-500/30 bg-emerald-500/5",
          },
          {
            label: "90-Day Alert (Expiring)",
            value: expiringCount.toString(),
            cls: "border-amber-500/30 bg-amber-500/5",
          },
          {
            label: "Expired / Suspended",
            value: expiredCount.toString(),
            cls: "border-red-500/30 bg-red-500/5",
          },
          {
            label: "Pending First Cert",
            value: pendingCount.toString(),
            cls: "border-border bg-card",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={cn("rounded-lg border p-3 text-center", s.cls)}
          >
            <p className="font-display font-bold text-2xl text-foreground">
              {s.value}
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Auto-alert configuration + Bulk renewal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Alert config */}
        <div
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="bis.alert_config"
        >
          <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <h3 className="font-display font-semibold text-sm text-foreground">
              Auto-Alert Configuration
            </h3>
          </div>
          <div className="p-4 space-y-2">
            {ALERT_THRESHOLDS.map((t) => (
              <div
                key={t.days}
                className="flex items-center justify-between rounded-lg border border-border px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full",
                      t.active ? "bg-emerald-500" : "bg-border",
                    )}
                  />
                  <span className="text-xs text-foreground font-semibold">
                    {t.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono"
                  >
                    {t.active ? "ACTIVE" : "INACTIVE"}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">
                    FCM + SMS + Email
                  </span>
                </div>
              </div>
            ))}
            <p className="text-[10px] text-muted-foreground mt-2">
              Alerts sent to: Building Manager, Platform Admin, Assigned
              Inspector via FCM + Twilio SMS + Email
            </p>
          </div>
        </div>

        {/* Bulk renewal */}
        <div
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="bis.bulk_renewal"
        >
          <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-amber-400" />
            <h3 className="font-display font-semibold text-sm text-foreground">
              Bulk Renewal by Brand
            </h3>
          </div>
          <div className="p-4 space-y-3">
            <p className="text-xs text-muted-foreground">
              Select a brand to schedule renewal for all expired/expiring
              elevators of that make simultaneously.
            </p>
            <div className="flex gap-2 flex-wrap">
              {brandsNeedingRenewal.map((brand) => {
                const count = BIS_CERTIFICATES.filter(
                  (c) =>
                    c.brand === brand &&
                    (c.status === "EXPIRED" || c.status === "EXPIRING"),
                ).length;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() =>
                      setSelectedBrand(selectedBrand === brand ? null : brand)
                    }
                    data-ocid={`bis.bulk_brand.${brand.toLowerCase().replace(" ", "_")}`}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                      selectedBrand === brand
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-border bg-muted/20 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {brand} ({count} elevators)
                  </button>
                );
              })}
            </div>
            {selectedBrand && (
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                <p className="text-xs text-amber-300 font-semibold mb-2">
                  Scheduling bulk renewal for all {selectedBrand} elevators
                  requiring certification
                </p>
                <Button
                  size="sm"
                  className="gap-2 text-xs"
                  data-ocid="bis.bulk_renew_confirm_button"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Schedule Bulk Renewal —{" "}
                  {selectedBrand}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Certificates Table with Filters */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="bis.certificates_table"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              BIS IS 17900:2025 Certificate Register
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {filtered.length} of {BIS_CERTIFICATES.length} elevators · Format:
              BIS-IS17900-YYYY-STATEXXXX
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Status filter */}
            {(["ALL", "ACTIVE", "EXPIRING", "EXPIRED", "PENDING"] as const).map(
              (s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  data-ocid={`bis.filter.${s.toLowerCase()}`}
                  className={cn(
                    "rounded px-2 py-1 text-[10px] font-semibold transition-colors",
                    statusFilter === s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground",
                  )}
                >
                  {s}
                </button>
              ),
            )}
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              data-ocid="bis.brand_filter_select"
              className="h-7 rounded border border-input bg-background text-[10px] text-foreground px-2 focus:outline-none"
            >
              <option value="ALL">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 text-xs"
              data-ocid="bis.export_register_button"
            >
              <Download className="h-3.5 w-3.5" /> Export
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[1000px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Elevator ID",
                  "Building",
                  "Brand",
                  "Issue Date",
                  "Expiry Date",
                  "Inspector",
                  "Status",
                  "Alert",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((cert, idx) => {
                const sConfig = STATUS_CONFIG[cert.status];
                return (
                  <tr
                    key={cert.id}
                    className={cn(
                      "border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors",
                      cert.status === "EXPIRED" && "bg-red-900/5",
                      cert.status === "EXPIRING" && "bg-amber-900/5",
                      cert.status === "PENDING" && "bg-muted/5",
                    )}
                    data-ocid={`bis.certificate.${idx + 1}`}
                  >
                    <td className="px-3 py-2.5 font-mono text-[10px] text-foreground whitespace-nowrap font-semibold">
                      {cert.elevatorId}
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground max-w-[140px]">
                      <span className="line-clamp-1">{cert.building}</span>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">
                      {cert.brand}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {cert.issueDate}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] whitespace-nowrap">
                      <span
                        className={cn(
                          cert.status === "EXPIRED"
                            ? "text-red-400 font-semibold"
                            : cert.status === "EXPIRING"
                              ? "text-amber-400 font-semibold"
                              : cert.status === "ACTIVE"
                                ? "text-emerald-400"
                                : "text-muted-foreground",
                        )}
                      >
                        {cert.expiryDate}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-foreground font-semibold whitespace-nowrap text-[11px]">
                      {cert.inspectorName}
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge
                        variant="outline"
                        className={cn("text-[9px] font-mono", sConfig.cls)}
                      >
                        {sConfig.label}
                      </Badge>
                    </td>
                    <td className="px-3 py-2.5 text-[10px] max-w-[160px]">
                      <span
                        className={cn(
                          cert.status === "EXPIRED"
                            ? "text-red-400"
                            : cert.status === "EXPIRING"
                              ? "text-amber-400"
                              : cert.status === "ACTIVE"
                                ? "text-emerald-400/70"
                                : "text-muted-foreground",
                        )}
                      >
                        {cert.alertNote ?? "Active"}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1.5">
                        {cert.status === "ACTIVE" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1"
                            data-ocid={`bis.download_cert.${idx + 1}`}
                          >
                            <Download className="h-3 w-3" /> PDF
                          </Button>
                        )}
                        {(cert.status === "EXPIRED" ||
                          cert.status === "EXPIRING") && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1 border-amber-500/30 text-amber-400"
                            data-ocid={`bis.schedule_renewal.${idx + 1}`}
                          >
                            <RefreshCw className="h-3 w-3" /> Schedule Renewal
                          </Button>
                        )}
                        {cert.status === "PENDING" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1 border-blue-500/30 text-blue-400"
                            data-ocid={`bis.schedule_first.${idx + 1}`}
                          >
                            Schedule First Cert
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Regulatory Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-3">
          <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-display font-bold text-sm text-foreground">
              IS 17900:2025 (BIS)
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Bureau of Indian Standards mandatory standard for passenger and
              freight lifts. Supersedes IS 14665. Mandatory compliance from
              December 2025.
            </p>
            <p className="font-mono text-[10px] text-primary mt-2">
              BIS Ref: CED 16:2025
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-3">
          <Building2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-display font-bold text-sm text-foreground">
              Maharashtra Lift Act 1939
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Annual inspection mandatory for all elevators in Maharashtra.
              Certificate of fitness renewed yearly. Non-compliance: ₹50,000
              fine + suspension.
            </p>
            <p className="font-mono text-[10px] text-amber-400 mt-2">
              Annual renewal: 1 Apr each year
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-display font-bold text-sm text-foreground">
              NBC 2016 Compliance
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              National Building Code of India 2016 compliance verified for all
              15 buildings. Section 7 (Lifts & Escalators) requirements met.
              Data retained 7 years per NBC §4.2.
            </p>
            <p className="font-mono text-[10px] text-emerald-400 mt-2">
              All 15 buildings verified ✅
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
