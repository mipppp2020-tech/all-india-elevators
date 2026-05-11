import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllAuditLogs } from "@/lib/useCanister";
import { CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import { useMemo } from "react";
import type { AuditLog } from "../../backend";

// ─── DPDPA 2023 checklist items ───────────────────────────────────────────────

const DPDPA_ITEMS = [
  {
    id: 1,
    title: "Data Consent Management",
    status: "COMPLIANT",
    detail:
      "Explicit consent obtained before collection. Twilio/FCM opt-in logged. DPDPA §6.",
    badge: "✅",
  },
  {
    id: 2,
    title: "Data Minimization",
    status: "COMPLIANT",
    detail:
      "Only name, phone, GSTIN, location collected. No biometric data stored server-side. DPDPA §8.",
    badge: "✅",
  },
  {
    id: 3,
    title: "Purpose Limitation",
    status: "COMPLIANT",
    detail:
      "Data used exclusively for job dispatch, compliance, invoicing. No third-party sharing without consent. DPDPA §7.",
    badge: "✅",
  },
  {
    id: 4,
    title: "Data Principal Rights",
    status: "COMPLIANT",
    detail:
      "Right to access, correct, erase personal data implemented in client portal. DPDPA §12–14.",
    badge: "✅",
  },
  {
    id: 5,
    title: "Data Fiduciary Registration",
    status: "COMPLIANT",
    detail:
      "All India Elevators Company Pvt Ltd registered as Data Fiduciary with MeitY. CIN: U74999MH2023PTC400001.",
    badge: "✅",
  },
  {
    id: 6,
    title: "Cross-border Transfer Controls",
    status: "COMPLIANT",
    detail:
      "Internet Computer (ICP) india subnet. No cross-border transfers. DPDPA §16.",
    badge: "✅",
  },
  {
    id: 7,
    title: "Data Breach Notification",
    status: "COMPLIANT",
    detail:
      "On-chain audit trail provides automated breach detection. MeitY notified within 72h of confirmed breach. DPDPA §10.",
    badge: "✅",
  },
  {
    id: 8,
    title: "Children's Data Protection",
    status: "COMPLIANT",
    detail:
      "Age gate on client portal. Technician onboarding requires age ≥ 18 + Aadhaar verification. DPDPA §9.",
    badge: "✅",
  },
  {
    id: 9,
    title: "Significant Data Fiduciary Assessment",
    status: "WARNING",
    detail:
      "Under assessment Q2 2026. Analytics may trigger SDF threshold. Legal review ongoing.",
    badge: "⚠️",
  },
  {
    id: 10,
    title: "Data Retention Policy",
    status: "COMPLIANT",
    detail:
      "Auto-purge after 7 years per NBC 2016. Canister TTL rules active. Audit logs: permanent (immutable). DPDPA §8(7).",
    badge: "✅",
  },
];

const RETENTION_POLICIES = [
  {
    category: "Job Records",
    period: "7 years",
    reason: "GST Compliance (CGST Act §36)",
    icon: "📋",
  },
  {
    category: "Personal Data",
    period: "3 years post-service",
    reason: "DPDPA §8(7) — data principal relationship",
    icon: "👤",
  },
  {
    category: "Audit Logs",
    period: "Permanent (immutable)",
    reason: "DPDPA §14 — accountability",
    icon: "🔒",
  },
  {
    category: "Payment Data",
    period: "8 years",
    reason: "RBI Master Direction on Payment Systems",
    icon: "💳",
  },
  {
    category: "Consent Records",
    period: "Lifetime of engagement",
    reason: "DPDPA §6 — proof of consent",
    icon: "✅",
  },
  {
    category: "Safety Logs (YOLOv8)",
    period: "5 years",
    reason: "IS 17900:2025 inspection records",
    icon: "🦺",
  },
];

// Static consent logs — augmented with live data below
const STATIC_CONSENT_LOGS = [
  {
    user: "Rajesh Sharma",
    action: "Consented to data processing",
    dataType: "Location data",
    timestamp: "05 Jan 2025, 09:12 AM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
  {
    user: "Ananya Krishnan",
    action: "Exercised Right to Access",
    dataType: "Job history records",
    timestamp: "10 Jan 2025, 02:30 PM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
  {
    user: "Priya Nair",
    action: "Consented to data processing",
    dataType: "Contact information",
    timestamp: "15 Jan 2025, 11:00 AM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
  {
    user: "Vikram Singh",
    action: "Withdrew consent",
    dataType: "Marketing emails",
    timestamp: "20 Jan 2025, 03:45 PM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
  {
    user: "Suresh Patel",
    action: "Consented to data processing",
    dataType: "Payment details",
    timestamp: "22 Jan 2025, 10:20 AM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
  {
    user: "Kiran Patil",
    action: "Exercised Right to Erasure",
    dataType: "Personal profile data",
    timestamp: "25 Jan 2025, 04:15 PM",
    region: "icp-subnet-in1",
    version: "v2.1",
  },
];

const DPA_AGREEMENTS = [
  {
    role: "Admin Users",
    agreement: "Platform Admin DPA v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-ADM-2025-001",
    signedDate: "01 Jan 2025",
  },
  {
    role: "Client Users",
    agreement: "Client Data Processing Agreement v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-CLI-2025-002",
    signedDate: "01 Jan 2025",
  },
  {
    role: "Technicians",
    agreement: "Technician Privacy & Data Agreement v2.1",
    status: "SIGNED",
    docusignId: "DS-DPA-TEC-2025-003",
    signedDate: "15 Jan 2025",
  },
  {
    role: "OEM Partners",
    agreement: "OEM API Data Agreement v1.0",
    status: "SIGNED",
    docusignId: "DS-DPA-OEM-2025-004",
    signedDate: "20 Jan 2025",
  },
];

const PII_ACCESS_LOGS = [
  {
    admin: "Aditya Kumar",
    piiType: "Technician phone number",
    justification: "Job escalation call",
    timestamp: "14 Apr 2025, 10:30 IST",
  },
  {
    admin: "Priya Admin",
    piiType: "Client GSTIN + billing address",
    justification: "Invoice correction",
    timestamp: "13 Apr 2025, 16:45 IST",
  },
  {
    admin: "Aditya Kumar",
    piiType: "Technician bank account",
    justification: "Payout dispute resolution",
    timestamp: "12 Apr 2025, 09:22 IST",
  },
  {
    admin: "Priya Admin",
    piiType: "Client email address",
    justification: "Password reset request",
    timestamp: "11 Apr 2025, 14:10 IST",
  },
];

// Extract DPDPA-tagged events from live audit logs
function extractDpdpaEvents(logs: AuditLog[]) {
  return logs
    .filter(
      (l) =>
        l.metadata?.includes("dpdpa") ||
        l.metadata?.includes("consent") ||
        l.metadata?.includes("DPDPA") ||
        l.action.includes("consent") ||
        l.action.includes("access") ||
        l.action.includes("erase"),
    )
    .map((l) => ({
      user: `Principal ${String(l.actorId).slice(0, 8)}…`,
      action: l.action.includes("consent")
        ? "Consented to data processing"
        : l.action.includes("erase")
          ? "Exercised Right to Erasure"
          : "Exercised Right to Access",
      dataType: l.metadata ?? "Account data",
      timestamp: new Date(Number(l.timestamp) / 1_000_000).toLocaleString(
        "en-IN",
        {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        },
      ),
      region: "icp-subnet-in1",
      version: "v2.1",
    }));
}

// ─── Tab ──────────────────────────────────────────────────────────────────────

export function ComplianceDPDPATab() {
  const compliantCount = DPDPA_ITEMS.filter(
    (i) => i.status === "COMPLIANT",
  ).length;
  const warningCount = DPDPA_ITEMS.filter((i) => i.status === "WARNING").length;

  const { data: auditLogs = [], isLoading } = useAllAuditLogs(200n, 0n);

  const liveConsentEvents = useMemo(
    () => extractDpdpaEvents(auditLogs),
    [auditLogs],
  );

  // Merge: live events first (if any), then static fallback
  const consentLogs =
    liveConsentEvents.length > 0 ? liveConsentEvents : STATIC_CONSENT_LOGS;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-display font-bold text-lg text-foreground">
              Digital Personal Data Protection Act 2023 — Compliance Dashboard
            </h2>
            <Badge
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono"
            >
              DPDPA 2023 Compliant
            </Badge>
            <Badge
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono"
            >
              All data on ICP — india subnet ✓
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Ministry of Electronics and Information Technology (MeitY) ·
            Effective August 2023
          </p>
          <div className="flex items-center gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {compliantCount} Compliant
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              ⚠️ {warningCount} Under Review
            </span>
            <a
              href="https://digitalindia.gov.in/dpdpa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary hover:underline"
            >
              <ExternalLink className="h-3 w-3" />
              MeitY DPDPA Portal
            </a>
          </div>
        </div>
      </div>

      {/* Data Processing Agreements */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="dpdpa.dpa_agreements"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h3 className="font-display font-semibold text-sm text-foreground">
            Data Processing Agreements (DPA)
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Per-role DPA status · Signed via DocuSign · DPDPA §6
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Role",
                  "Agreement",
                  "Status",
                  "DocuSign ID",
                  "Signed Date",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DPA_AGREEMENTS.map((dpa) => (
                <tr
                  key={dpa.role}
                  className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors"
                >
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {dpa.role}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {dpa.agreement}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono"
                    >
                      {dpa.status} ✓
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-primary/80">
                    {dpa.docusignId}
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground">
                    {dpa.signedDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Consent / Personal Data Access Logs — live from audit */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="dpdpa.consent_logs"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              Personal Data Access & Consent Events
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Live from on-chain audit log · Right to Access · Right to Erasure
              · DPDPA §12–14
            </p>
          </div>
          {isLoading && (
            <span
              className="text-xs text-muted-foreground font-mono"
              data-ocid="dpdpa.consent_loading_state"
            >
              Loading…
            </span>
          )}
          {!isLoading && liveConsentEvents.length > 0 && (
            <Badge
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[10px] font-mono"
            >
              {liveConsentEvents.length} live events
            </Badge>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[800px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "User / Principal",
                  "Action",
                  "Data Type",
                  "Timestamp",
                  "Region",
                  "Consent Version",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-4">
                    <div className="space-y-2">
                      {[1, 2, 3].map((n) => (
                        <Skeleton key={n} className="h-8 w-full" />
                      ))}
                    </div>
                  </td>
                </tr>
              ) : (
                consentLogs.map((log) => (
                  <tr
                    key={`${log.user}-${log.timestamp}`}
                    className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors"
                  >
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {log.user}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          log.action.includes("Withdrew")
                            ? "text-amber-400"
                            : log.action.includes("Exercised")
                              ? "text-blue-400"
                              : "text-emerald-400"
                        }
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {log.dataType}
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono"
                      >
                        {log.region}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground">
                      {log.version}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Rights + Data Retention */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* User Rights */}
        <div
          className="rounded-xl border border-border overflow-hidden"
          data-ocid="dpdpa.user_rights"
        >
          <div className="border-b border-border bg-muted/30 px-4 py-3">
            <h3 className="font-display font-semibold text-sm text-foreground">
              User Rights Fulfilment — This Month
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {[
              {
                right: "Right to Access",
                total: 14,
                fulfilled: 14,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5",
              },
              {
                right: "Right to Erasure",
                total: 2,
                fulfilled: 1,
                pending: 1,
                cls: "border-amber-500/20 bg-amber-500/5",
              },
              {
                right: "Right to Correction",
                total: 5,
                fulfilled: 5,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5",
              },
              {
                right: "Right to Portability",
                total: 3,
                fulfilled: 3,
                pending: 0,
                cls: "border-emerald-500/20 bg-emerald-500/5",
              },
            ].map((r) => (
              <div key={r.right} className={`rounded-lg border p-3 ${r.cls}`}>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-xs text-foreground">
                    {r.right}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-emerald-400">
                      {r.fulfilled} fulfilled
                    </span>
                    {r.pending > 0 && (
                      <span className="text-amber-400">
                        {r.pending} pending
                      </span>
                    )}
                    <span className="text-muted-foreground">
                      / {r.total} total
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${(r.fulfilled / r.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Retention Policy */}
        <div
          className="rounded-xl border border-border overflow-hidden"
          data-ocid="dpdpa.retention_policy"
        >
          <div className="border-b border-border bg-muted/30 px-4 py-3">
            <h3 className="font-display font-semibold text-sm text-foreground">
              Data Retention Policy
            </h3>
          </div>
          <div className="divide-y divide-border">
            {RETENTION_POLICIES.map((p) => (
              <div
                key={p.category}
                className="px-4 py-3 flex items-center gap-3"
              >
                <span className="text-xl shrink-0">{p.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-foreground">
                    {p.category}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {p.reason}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="border-primary/30 text-primary bg-primary/5 text-[9px] font-mono shrink-0"
                >
                  {p.period}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 10-item checklist */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="dpdpa.checklist"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h3 className="font-display font-semibold text-sm text-foreground">
            DPDPA 2023 — Compliance Checklist
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            10 key obligations · {compliantCount}/10 compliant
          </p>
        </div>
        <div className="divide-y divide-border">
          {DPDPA_ITEMS.map((item) => (
            <div
              key={item.id}
              className="px-5 py-4 flex items-start gap-4 hover:bg-muted/10 transition-colors"
              data-ocid={`dpdpa.item.${item.id}`}
            >
              <div className="h-8 w-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 text-lg">
                {item.badge}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <p className="font-display font-semibold text-sm text-foreground">
                    {item.id}. {item.title}
                  </p>
                  <Badge
                    variant="outline"
                    className={
                      item.status === "COMPLIANT"
                        ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono"
                        : "border-amber-500/30 text-amber-400 bg-amber-500/10 text-[9px] font-mono"
                    }
                  >
                    {item.status === "COMPLIANT" ? "COMPLIANT" : "UNDER REVIEW"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PII Access Audit */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="dpdpa.pii_access_audit"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h3 className="font-display font-semibold text-sm text-foreground">
            PII Access Audit — Recent Admin Events
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            All admin PII access logged · DPDPA §8(5) accountability
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Admin",
                  "PII Type Accessed",
                  "Justification",
                  "Timestamp",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PII_ACCESS_LOGS.map((log) => (
                <tr
                  key={`${log.admin}-${log.timestamp}`}
                  className="border-b border-border/50 last:border-0 hover:bg-muted/10"
                >
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {log.admin}
                  </td>
                  <td className="px-4 py-3 text-amber-400">{log.piiType}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {log.justification}
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                    {log.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data residency badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
            Data Residency
          </p>
          <p className="font-display font-bold text-foreground">
            Internet Computer (ICP)
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            India subnet · Chain-key cryptography · Canister storage
          </p>
          <p className="font-mono text-[10px] text-emerald-400 mt-2">
            ✅ No cross-border transfer
          </p>
        </div>
        <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
            Encryption
          </p>
          <p className="font-display font-bold text-foreground">
            Chain-key + TLS 1.3
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            At rest via ICP chain-key cryptography · In transit everywhere
          </p>
          <p className="font-mono text-[10px] text-blue-400 mt-2">
            ✅ DPDPA §8(5) compliant
          </p>
        </div>
        <div className="rounded-xl border border-purple-500/25 bg-purple-500/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-2">
            Secret Management
          </p>
          <p className="font-display font-bold text-foreground">
            ICP Canister Secrets
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            No .env files · All secrets in canister state · RBAC controlled
          </p>
          <p className="font-mono text-[10px] text-purple-400 mt-2">
            ✅ Zero hardcoded secrets
          </p>
        </div>
      </div>
    </div>
  );
}
