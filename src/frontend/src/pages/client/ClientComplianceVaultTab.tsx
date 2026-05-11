import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useBuildings,
  useComplianceStatus,
  useElevators,
} from "@/lib/useCanister";
import {
  AlertTriangle,
  Archive,
  Calendar,
  CheckCircle2,
  Download,
  FileSignature,
  FileText,
  Shield,
  Upload,
  XCircle,
} from "lucide-react";
import type { Building, ComplianceChecklist, Elevator } from "../../backend";
import { ComplianceStatus } from "../../backend";

const COMPLIANCE_DOCS_TABLE = [
  {
    id: "d1",
    type: "IS 17900 Annual Certificate",
    building: "DLF Cyber City Tower A",
    elevator: "DLF-A-L01",
    expiry: "2025-11-15",
    uploaded: "2024-11-16",
    docusign: "Signed" as const,
  },
  {
    id: "d2",
    type: "BIS License",
    building: "DLF Cyber City Tower A",
    elevator: "DLF-A-L01",
    expiry: "2026-03-01",
    uploaded: "2025-03-02",
    docusign: "Signed" as const,
  },
  {
    id: "d3",
    type: "Lift License",
    building: "Godrej Hinjewadi",
    elevator: "GH-H01",
    expiry: "2024-12-31",
    uploaded: "2024-12-20",
    docusign: "Pending" as const,
  },
  {
    id: "d4",
    type: "IS 17900 Annual Certificate",
    building: "Oberoi Nariman Point",
    elevator: "ONP-L01",
    expiry: "2024-11-15",
    uploaded: "2023-11-16",
    docusign: "Expired" as const,
  },
  {
    id: "d5",
    type: "Third-party Inspection Report",
    building: "Embassy Tech Village",
    elevator: "ETV-L01",
    expiry: "2025-12-10",
    uploaded: "2024-12-11",
    docusign: "Signed" as const,
  },
  {
    id: "d6",
    type: "AMC Contract",
    building: "Prestige Central",
    elevator: "PC-L01",
    expiry: "2025-12-31",
    uploaded: "2025-01-01",
    docusign: "Signed" as const,
  },
];

function mapCompliance(
  s: ComplianceStatus,
): "COMPLIANT" | "PENDING" | "OVERDUE" | "NON_COMPLIANT" {
  if (s === ComplianceStatus.compliant) return "COMPLIANT";
  if (s === ComplianceStatus.pendingInspection) return "PENDING";
  if (s === ComplianceStatus.expired) return "OVERDUE";
  return "NON_COMPLIANT";
}

function complianceBadge(
  status: "COMPLIANT" | "PENDING" | "OVERDUE" | "NON_COMPLIANT",
) {
  const map: Record<string, string> = {
    COMPLIANT: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    PENDING: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    OVERDUE: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    NON_COMPLIANT: "bg-red-500/15 text-red-300 border-red-500/30",
  };
  const labels: Record<string, string> = {
    COMPLIANT: "Compliant",
    PENDING: "Due Soon",
    OVERDUE: "Overdue",
    NON_COMPLIANT: "Non-Compliant",
  };
  return (
    <Badge className={`text-[10px] ${map[status]}`}>{labels[status]}</Badge>
  );
}

function docusignBadge(status: "Signed" | "Pending" | "Expired") {
  if (status === "Signed")
    return (
      <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] gap-1">
        <CheckCircle2 className="h-2.5 w-2.5" /> Signed ✓
      </Badge>
    );
  if (status === "Pending")
    return (
      <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[10px] gap-1">
        <FileSignature className="h-2.5 w-2.5" /> Pending
      </Badge>
    );
  return (
    <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[10px] gap-1">
      <XCircle className="h-2.5 w-2.5" /> Expired
    </Badge>
  );
}

function expiryStatus(dateStr: string) {
  if (dateStr === "—" || dateStr === "Overdue")
    return { label: "Overdue", cls: "text-red-400" };
  const d = new Date(dateStr);
  const diff = (d.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  if (diff < 0) return { label: "Expired", cls: "text-red-400" };
  if (diff < 30)
    return { label: `${Math.round(diff)}d`, cls: "text-amber-400" };
  return { label: dateStr, cls: "text-muted-foreground" };
}

// Per-elevator compliance card using live data
function ElevatorComplianceCard({
  elevator,
  building,
  index,
}: {
  elevator: Elevator;
  building: Building;
  index: number;
}) {
  const { data: checklist, isLoading } = useComplianceStatus(elevator.id);
  const status = mapCompliance(elevator.complianceStatus);
  const passedItems = checklist?.items.filter((i) => i.passed).length ?? 0;
  const totalItems = checklist?.items.length ?? 50;
  const pct =
    totalItems > 0
      ? Math.round((passedItems / totalItems) * 100)
      : status === "COMPLIANT"
        ? 100
        : status === "PENDING"
          ? 76
          : 44;

  const isOverdue = status === "OVERDUE" || status === "NON_COMPLIANT";

  return (
    <Card
      className="bg-card border-border p-4"
      data-ocid={`client.compliance.elevator_card.${index + 1}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="font-mono font-bold text-foreground">
            {elevator.serialNumber}
          </span>
          <span className="text-xs text-muted-foreground ml-2">
            · {building.name}
          </span>
        </div>
        {complianceBadge(status)}
      </div>
      {/* IS 17900 Progress */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">IS 17900:2025 Checklist</span>
          {isLoading ? (
            <Skeleton className="h-4 w-20" />
          ) : (
            <span
              className={`font-mono font-bold ${pct >= 90 ? "text-emerald-400" : pct >= 60 ? "text-amber-400" : "text-red-400"}`}
            >
              {passedItems}/{totalItems} items ({pct}%)
            </span>
          )}
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full ${pct >= 90 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      {/* BIS Cert */}
      <div className="flex items-center justify-between text-xs mb-3">
        <div className="flex items-center gap-2">
          <Shield className="h-3.5 w-3.5 text-blue-400" />
          <span className="text-muted-foreground">BIS Certification:</span>
          <span
            className={`font-semibold ${status === "COMPLIANT" ? "text-emerald-400" : status === "PENDING" ? "text-amber-400" : "text-red-400"}`}
          >
            {status === "COMPLIANT"
              ? "Valid"
              : status === "PENDING"
                ? "Pending"
                : "Expired"}
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="h-6 text-[10px] border-border gap-1"
          data-ocid={`client.compliance.bis_download.${index + 1}`}
        >
          <Download className="h-2.5 w-2.5" /> Certificate
        </Button>
      </div>
      {/* Inspection Info */}
      <div className="grid grid-cols-3 gap-2 text-xs mb-3">
        <div>
          <div className="text-muted-foreground">Last Service</div>
          <div className="text-foreground">
            {elevator.lastServiceDate
              ? new Date(
                  Number(elevator.lastServiceDate) / 1_000_000,
                ).toLocaleDateString("en-IN")
              : "—"}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Manufacturer</div>
          <div className="text-foreground truncate">
            {elevator.manufacturer}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Status</div>
          <div
            className={
              isOverdue ? "text-red-400 font-semibold" : "text-foreground"
            }
          >
            {isOverdue ? "Overdue" : "On Schedule"}
          </div>
        </div>
      </div>
      {/* Checklist items from live data */}
      {checklist && checklist.items.length > 0 && (
        <div className="space-y-1.5 border-t border-border pt-3">
          {checklist.items.slice(0, 3).map((item) => (
            <div
              key={item.code}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <FileText className="h-3 w-3 text-muted-foreground shrink-0" />
                <span className="text-foreground">{item.description}</span>
              </div>
              {item.passed ? (
                <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] gap-1">
                  <CheckCircle2 className="h-2.5 w-2.5" /> Pass
                </Badge>
              ) : (
                <Badge className="bg-red-500/15 text-red-300 border-red-500/30 text-[10px] gap-1">
                  <XCircle className="h-2.5 w-2.5" /> Fail
                </Badge>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="flex gap-2 mt-3">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 h-7 text-xs border-border gap-1"
          data-ocid={`client.compliance.download_all.${index + 1}`}
        >
          <Archive className="h-3 w-3" /> Download All (ZIP)
        </Button>
      </div>
    </Card>
  );
}

function BuildingElevatorCompliance({
  building,
  bIdx,
}: { building: Building; bIdx: number }) {
  const { data: elevators = [], isLoading } = useElevators(building.id);

  if (isLoading)
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[1, 2].map((n) => (
          <Skeleton key={n} className="h-48 rounded-lg" />
        ))}
      </div>
    );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {elevators.map((e, eIdx) => (
        <ElevatorComplianceCard
          key={String(e.id)}
          elevator={e}
          building={building}
          index={bIdx * 10 + eIdx}
        />
      ))}
    </div>
  );
}

export function ClientComplianceVaultTab() {
  const { data: buildings = [], isLoading: loadingBuildings } = useBuildings();

  return (
    <div className="space-y-6" data-ocid="client.compliance_vault_tab">
      {/* DocuSign Banner */}
      <div className="flex items-center justify-between bg-purple-500/10 border border-purple-500/30 rounded-lg px-4 py-3">
        <div className="flex items-center gap-3">
          <FileSignature className="h-5 w-5 text-purple-400" />
          <div>
            <div className="font-semibold text-sm text-purple-300">
              DocuSign e-Signature Enabled
            </div>
            <div className="text-xs text-muted-foreground">
              All compliance documents are digitally signed and legally binding
              per DPDPA 2023
            </div>
          </div>
        </div>
        <Badge className="bg-purple-500/15 text-purple-300 border-purple-500/30">
          Connected
        </Badge>
      </div>

      {/* Per-Elevator Compliance Cards */}
      <div>
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2 mb-4">
          <Shield className="h-4 w-4 text-accent" /> IS 17900:2025 Status per
          Elevator
        </h3>
        {loadingBuildings ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <Skeleton key={n} className="h-48 rounded-lg" />
            ))}
          </div>
        ) : buildings.length === 0 ? (
          <Card
            className="bg-card border-border p-8 text-center"
            data-ocid="client.compliance.empty_state"
          >
            <Shield className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
            <div className="text-sm text-muted-foreground">
              No buildings registered — add buildings to view compliance status.
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {buildings.map((b, i) => (
              <div key={String(b.id)}>
                <h4 className="font-semibold text-foreground text-sm mb-3 flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-muted-foreground" />{" "}
                  {b.name}
                </h4>
                <BuildingElevatorCompliance building={b} bIdx={i} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document Vault Table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
            <FileText className="h-4 w-4 text-accent" /> Document Vault
          </h3>
          <Button
            className="btn-primary text-sm"
            data-ocid="client.compliance.upload_button"
          >
            <Upload className="h-4 w-4 mr-2" /> Upload Document
          </Button>
        </div>
        <Card className="bg-card border-border overflow-hidden">
          <div className="table-scroll">
            <table className="data-table data-table-sticky">
              <thead>
                <tr className="data-table-header">
                  {[
                    "Document Type",
                    "Building",
                    "Elevator",
                    "Expiry",
                    "Uploaded",
                    "DocuSign",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="data-table-cell text-left font-semibold text-xs whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPLIANCE_DOCS_TABLE.map((doc, i) => {
                  const exp = expiryStatus(doc.expiry);
                  return (
                    <tr
                      key={doc.id}
                      className="data-table-row"
                      data-ocid={`client.compliance.item.${i + 1}`}
                    >
                      <td className="data-table-cell">
                        <div className="flex items-center gap-2">
                          <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className="text-sm text-foreground">
                            {doc.type}
                          </span>
                        </div>
                      </td>
                      <td className="data-table-cell text-xs text-muted-foreground">
                        {doc.building}
                      </td>
                      <td className="data-table-cell font-mono text-xs text-accent">
                        {doc.elevator}
                      </td>
                      <td className="data-table-cell text-xs">
                        <span className={exp.cls}>{exp.label}</span>
                      </td>
                      <td className="data-table-cell text-xs font-mono text-muted-foreground">
                        {doc.uploaded}
                      </td>
                      <td className="data-table-cell">
                        {docusignBadge(doc.docusign)}
                      </td>
                      <td className="data-table-cell">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border h-7 text-xs gap-1"
                          data-ocid={`client.compliance.download.${i + 1}`}
                        >
                          <Download className="h-3 w-3" /> Download
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* DPDPA Notice */}
      <div className="flex items-start gap-3 bg-muted/30 border border-border rounded-lg p-3 text-xs text-muted-foreground">
        <Calendar className="h-4 w-4 text-accent shrink-0 mt-0.5" />
        <span>
          Compliance data is stored in compliance with{" "}
          <span className="text-foreground font-semibold">DPDPA 2023</span>{" "}
          (Digital Personal Data Protection Act). IS 17900:2025 BIS standard is
          mandatory from December 2025 per BIS notification. All documents are
          encrypted at rest and accessible only to authorized personnel per
          RBAC.
        </span>
      </div>
    </div>
  );
}
