import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  FileSignature,
  FileText,
  Shield,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { ComplianceAuditTab } from "./compliance/ComplianceAuditTab";
import { ComplianceBISTab } from "./compliance/ComplianceBISTab";
import { ComplianceDPDPATab } from "./compliance/ComplianceDPDPATab";
import { ComplianceDocuSignTab } from "./compliance/ComplianceDocuSignTab";
import { ComplianceFinancialTab } from "./compliance/ComplianceFinancialTab";
import { ComplianceIS17900Tab } from "./compliance/ComplianceIS17900Tab";

// ─── Tab definitions ──────────────────────────────────────────────────────────

type TabKey =
  | "is17900"
  | "financial"
  | "auditlog"
  | "dpdpa"
  | "docusign"
  | "bis";

const TABS: Array<{
  key: TabKey;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}> = [
  {
    key: "is17900",
    label: "IS 17900:2025",
    icon: <Shield className="h-4 w-4" />,
  },
  {
    key: "financial",
    label: "Financial & GST",
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    key: "auditlog",
    label: "Audit Log",
    icon: <FileText className="h-4 w-4" />,
    badge: "Immutable",
  },
  {
    key: "dpdpa",
    label: "DPDPA 2023",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    key: "docusign",
    label: "DocuSign Documents",
    icon: <FileSignature className="h-4 w-4" />,
  },
  {
    key: "bis",
    label: "BIS Certification",
    icon: <Award className="h-4 w-4" />,
  },
];

// ─── Compliance standards badges ─────────────────────────────────────────────

const STANDARDS = [
  { label: "IS 17900:2025", ok: true },
  { label: "DPDPA 2023", ok: true },
  { label: "GST Act", ok: true },
  { label: "Maharashtra Lift Act", ok: true },
  { label: "NBC 2016", ok: true },
];

// ─── Header stats ─────────────────────────────────────────────────────────────

const HEADER_STATS = [
  { count: 30, label: "Total Elevators", cls: "bg-muted/50 text-foreground" },
  { count: 23, label: "Compliant", cls: "bg-emerald-500/10 text-emerald-300" },
  { count: 4, label: "Non-Compliant", cls: "bg-red-500/10 text-red-300" },
  { count: 3, label: "Pending", cls: "bg-amber-500/10 text-amber-300" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("is17900");

  return (
    <div className="min-h-screen bg-background" data-ocid="compliance.page">
      {/* Page Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="h-5 w-5 text-primary" />
                <h1 className="font-display text-2xl font-bold text-foreground">
                  ALL INDIA ELEVATORS COMPANY — Compliance & Financial Hub
                </h1>
              </div>
              <p className="text-sm text-muted-foreground font-mono tracking-wide">
                IS 17900:2025 · DPDPA 2023 · GST Act · BIS · DocuSign
              </p>

              {/* Compliance standards badges */}
              <div
                className="flex items-center gap-2 mt-3 flex-wrap"
                data-ocid="compliance.standards_badges"
              >
                {STANDARDS.map((s) => (
                  <div
                    key={s.label}
                    className={cn(
                      "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold border",
                      s.ok
                        ? "border-emerald-500/30 bg-emerald-500/8 text-emerald-300"
                        : "border-red-500/30 bg-red-500/8 text-red-300",
                    )}
                  >
                    {s.ok ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <XCircle className="h-3 w-3" />
                    )}
                    {s.label}
                    {s.ok ? (
                      <span className="font-mono text-[10px]">✅</span>
                    ) : (
                      <span className="font-mono text-[10px]">❌</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Elevator stats */}
              <div
                className="flex items-center gap-2 mt-2 flex-wrap"
                data-ocid="compliance.summary_bar"
              >
                {HEADER_STATS.map((s) => (
                  <div
                    key={s.label}
                    className={cn(
                      "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold",
                      s.cls,
                    )}
                  >
                    <span className="font-mono text-sm font-bold">
                      {s.count}
                    </span>
                    <span className="text-muted-foreground">{s.label}</span>
                  </div>
                ))}
                <span className="text-xs text-muted-foreground">
                  · Next BIS Deadline:{" "}
                  <strong className="text-amber-400">Dec 2025</strong>
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 flex-wrap shrink-0">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Last updated</p>
                <p className="font-mono text-xs text-foreground font-semibold">
                  14 Apr 2025, 10:42 AM IST
                </p>
              </div>
              <Button
                className="gap-2"
                data-ocid="compliance.generate_report_button"
              >
                <Download className="h-4 w-4" /> Generate Compliance Report
              </Button>
            </div>
          </div>

          {/* Alert banners */}
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-md bg-red-500/10 border border-red-500/25 px-3 py-1.5 text-xs text-red-300">
              <XCircle className="h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>2 FAIL clauses:</strong> Rope tension variance 12% (max
                10%) · Emergency lighting battery below minimum
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-amber-500/10 border border-amber-500/25 px-3 py-1.5 text-xs text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>IS 17900:2025</strong> BIS mandatory Dec 2025 — 7
                elevators require renewal action
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 text-xs text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                DPDPA 2023 §14 — audit log cryptographically sealed · GSTIN
                27AAACL5966A1ZP active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div className="border-b border-border bg-card/50 sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className="flex gap-1 overflow-x-auto"
            data-ocid="compliance.tabs"
          >
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                data-ocid={`compliance.tab.${tab.key}`}
                className={cn(
                  "flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
                  activeTab === tab.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                )}
              >
                {tab.icon}
                {tab.label}
                {tab.badge && (
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 text-emerald-400 bg-emerald-500/8 text-[9px] font-mono ml-0.5 px-1.5"
                  >
                    {tab.badge}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === "is17900" && <ComplianceIS17900Tab />}
        {activeTab === "financial" && <ComplianceFinancialTab />}
        {activeTab === "auditlog" && <ComplianceAuditTab />}
        {activeTab === "dpdpa" && <ComplianceDPDPATab />}
        {activeTab === "docusign" && <ComplianceDocuSignTab />}
        {activeTab === "bis" && <ComplianceBISTab />}
      </div>
    </div>
  );
}
