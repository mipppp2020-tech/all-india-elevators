import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Activity,
  Download,
  FileSignature,
  Send,
  Upload,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import type { DocuSignStatus } from "./complianceData";
import { DOCUSIGN_DOCS, DOCUSIGN_WEBHOOK_EVENTS } from "./complianceData";

const STATUS_CONFIG: Record<DocuSignStatus, { label: string; cls: string }> = {
  SIGNED: {
    label: "SIGNED",
    cls: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
  },
  AWAITING: {
    label: "AWAITING",
    cls: "border-amber-500/30 text-amber-400 bg-amber-500/10",
  },
  EXPIRED: {
    label: "EXPIRED",
    cls: "border-red-500/30 text-red-400 bg-red-500/10",
  },
  DRAFT: {
    label: "DRAFT",
    cls: "border-border text-muted-foreground bg-muted/30",
  },
};

const DOC_TEMPLATES = [
  {
    name: "Service Agreement",
    description: "Standard service agreement for one-time jobs",
    usageCount: 145,
  },
  {
    name: "Safety Checklist",
    description: "IS 17900:2025 safety inspection checklist",
    usageCount: 89,
  },
  {
    name: "Completion Report",
    description: "Work completion certificate signed by all parties",
    usageCount: 203,
  },
  {
    name: "AMC Contract",
    description: "Annual Maintenance Contract with SLA terms",
    usageCount: 67,
  },
];

const DOC_TYPES = [
  "All Types",
  "Service Agreement",
  "Safety Checklist",
  "Completion Report",
  "AMC Contract",
];

export function ComplianceDocuSignTab() {
  const [docTypeFilter, setDocTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState<"ALL" | DocuSignStatus>(
    "ALL",
  );

  const filtered = DOCUSIGN_DOCS.filter((d) => {
    const typeMatch =
      docTypeFilter === "All Types" || d.docType === docTypeFilter;
    const statusMatch = statusFilter === "ALL" || d.status === statusFilter;
    return typeMatch && statusMatch;
  });

  const signedCount = DOCUSIGN_DOCS.filter((d) => d.status === "SIGNED").length;
  const awaitingCount = DOCUSIGN_DOCS.filter(
    (d) => d.status === "AWAITING",
  ).length;
  const expiredCount = DOCUSIGN_DOCS.filter(
    (d) => d.status === "EXPIRED",
  ).length;
  const draftCount = DOCUSIGN_DOCS.filter((d) => d.status === "DRAFT").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
          <FileSignature className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-display font-bold text-lg text-foreground">
              DocuSign e-Signature Integration
            </h2>
            <Badge
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs font-mono flex items-center gap-1.5"
            >
              <Wifi className="h-3 w-3" /> ACTIVE · Envelope API
            </Badge>
            <Badge
              variant="outline"
              className="border-border text-muted-foreground text-xs font-mono"
            >
              API calls today: 47/1000
            </Badge>
            <Badge
              variant="outline"
              className="border-border text-muted-foreground text-xs font-mono"
            >
              ESIGN Act compliant
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            DocuSign Envelope API · Digital signatures with legal validity · IS
            17900 & AMC document workflows
          </p>
          <div className="flex items-center gap-4 mt-3 text-xs flex-wrap">
            <span className="text-emerald-400 font-mono">
              {signedCount} Signed
            </span>
            <span className="text-amber-400 font-mono">
              {awaitingCount} Awaiting
            </span>
            <span className="text-red-400 font-mono">
              {expiredCount} Expired
            </span>
            <span className="text-muted-foreground font-mono">
              {draftCount} Draft
            </span>
          </div>
        </div>
        <Button
          className="gap-2 shrink-0"
          data-ocid="docusign.send_for_signature_button"
        >
          <Send className="h-4 w-4" /> Send for Signature
        </Button>
      </div>

      {/* Template List */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="docusign.templates"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h3 className="font-display font-semibold text-sm text-foreground">
            Document Templates
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            4 active templates · DocuSign Template Library
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border">
          {DOC_TEMPLATES.map((t) => (
            <div key={t.name} className="p-4 space-y-1">
              <p className="font-display font-semibold text-xs text-foreground">
                {t.name}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {t.description}
              </p>
              <p className="font-mono text-[10px] text-primary">
                {t.usageCount} uses
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-border bg-muted/20 px-4 py-3 flex items-center gap-3">
          <Upload className="h-4 w-4 text-muted-foreground" />
          <div className="flex-1 rounded-md border border-dashed border-border px-4 py-2 text-xs text-muted-foreground flex items-center justify-center gap-2">
            <span>Drop template PDF here to upload, or</span>
            <button
              type="button"
              className="text-primary hover:underline font-semibold"
              data-ocid="docusign.upload_button"
            >
              click to browse
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div
        className="flex items-center gap-3 flex-wrap"
        data-ocid="docusign.filters"
      >
        <div className="flex items-center gap-2 flex-wrap">
          {(["ALL", "SIGNED", "AWAITING", "EXPIRED", "DRAFT"] as const).map(
            (s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                data-ocid={`docusign.filter.${s.toLowerCase()}`}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  statusFilter === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
              >
                {s === "ALL" ? "All Status" : s}
              </button>
            ),
          )}
        </div>
        <select
          value={docTypeFilter}
          onChange={(e) => setDocTypeFilter(e.target.value)}
          data-ocid="docusign.type_select"
          className="ml-auto h-8 rounded-md border border-input bg-background text-xs text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {DOC_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Envelope Table */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="docusign.documents_table"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between">
          <h3 className="font-display font-semibold text-sm text-foreground">
            Envelopes ({filtered.length})
          </h3>
          <p className="text-xs text-muted-foreground">
            DocuSign Envelope ID · Legal validity per ESIGN Act
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[1000px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Envelope ID",
                  "Template",
                  "Recipient",
                  "Status",
                  "Sent Date",
                  "Signed Date",
                  "Certificate ID",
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
              {filtered.map((doc, idx) => {
                const st = STATUS_CONFIG[doc.status];
                return (
                  <tr
                    key={doc.id}
                    className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors"
                    data-ocid={`docusign.document.${idx + 1}`}
                  >
                    <td className="px-3 py-3 font-mono text-[9px] text-primary/80 whitespace-nowrap">
                      {doc.envelopeId}
                    </td>
                    <td className="px-3 py-3 text-[10px] text-muted-foreground whitespace-nowrap">
                      {doc.docType}
                    </td>
                    <td className="px-3 py-3 max-w-[200px]">
                      <p className="font-semibold text-foreground text-xs line-clamp-1">
                        {doc.signatory}
                      </p>
                      <p className="text-[10px] text-muted-foreground line-clamp-1">
                        {doc.building}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <Badge
                        variant="outline"
                        className={cn("text-[9px] font-mono", st.cls)}
                      >
                        {st.label}
                      </Badge>
                    </td>
                    <td className="px-3 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {doc.sentDate}
                    </td>
                    <td className="px-3 py-3 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                      {doc.signedDate ?? "—"}
                    </td>
                    <td className="px-3 py-3 font-mono text-[9px] text-emerald-400">
                      {doc.certId ?? "—"}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1.5">
                        {doc.status === "SIGNED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1"
                            data-ocid={`docusign.download_signed.${idx + 1}`}
                          >
                            <Download className="h-3 w-3" /> PDF
                          </Button>
                        )}
                        {(doc.status === "AWAITING" ||
                          doc.status === "DRAFT") && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1"
                            data-ocid={`docusign.send_reminder.${idx + 1}`}
                          >
                            <Send className="h-3 w-3" />{" "}
                            {doc.status === "DRAFT" ? "Send" : "Remind"}
                          </Button>
                        )}
                        {doc.status === "EXPIRED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[10px] px-2 gap-1 border-amber-500/30 text-amber-400"
                            data-ocid={`docusign.renew.${idx + 1}`}
                          >
                            <Send className="h-3 w-3" /> Renew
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
        <div className="border-t border-border bg-muted/20 px-4 py-2.5">
          <p className="text-xs text-muted-foreground">
            All signed documents stored in Firebase Storage · DocuSign
            Certificate of Completion attached · ESIGN Act 2000 legally binding
          </p>
        </div>
      </div>

      {/* Webhook Event Log */}
      <div
        className="rounded-xl border border-border overflow-hidden"
        data-ocid="docusign.webhook_log"
      >
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="font-display font-semibold text-sm text-foreground">
            Webhook Event Log
          </h3>
          <Badge
            variant="outline"
            className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono ml-auto"
          >
            Live Events
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Event Type",
                  "Timestamp",
                  "Envelope ID",
                  "Status",
                  "Response Code",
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
              {DOCUSIGN_WEBHOOK_EVENTS.map((ev) => (
                <tr
                  key={ev.id}
                  className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors"
                >
                  <td className="px-4 py-2.5">
                    <Badge
                      variant="outline"
                      className="border-primary/30 text-primary bg-primary/5 text-[9px] font-mono"
                    >
                      {ev.eventType}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                    {ev.timestamp}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[9px] text-primary/80">
                    {ev.envelopeId}
                  </td>
                  <td className="px-4 py-2.5">
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-[9px] font-mono"
                    >
                      {ev.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-emerald-400 font-semibold text-xs">
                    {ev.responseCode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
