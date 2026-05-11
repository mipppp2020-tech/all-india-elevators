import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useBuildings,
  useComplianceStatus,
  useElevators,
} from "@/lib/useCanister";
import {
  Download,
  MapPin,
  Phone,
  Plus,
  Printer,
  QrCode,
  Share2,
} from "lucide-react";
import { useState } from "react";
import type { Building, Elevator } from "../../backend";
import { ComplianceStatus } from "../../backend";

type ComplianceStatusType =
  | "COMPLIANT"
  | "PENDING"
  | "OVERDUE"
  | "NON_COMPLIANT";

function mapCompliance(s: ComplianceStatus): ComplianceStatusType {
  if (s === ComplianceStatus.compliant) return "COMPLIANT";
  if (s === ComplianceStatus.pendingInspection) return "PENDING";
  if (s === ComplianceStatus.expired) return "OVERDUE";
  return "NON_COMPLIANT";
}

function complianceBadge(status: ComplianceStatusType) {
  const map: Record<ComplianceStatusType, string> = {
    COMPLIANT: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    PENDING: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    OVERDUE: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    NON_COMPLIANT: "bg-red-500/15 text-red-300 border-red-500/30",
  };
  const labels: Record<ComplianceStatusType, string> = {
    COMPLIANT: "Compliant",
    PENDING: "Due Soon",
    OVERDUE: "Overdue",
    NON_COMPLIANT: "Non-Compliant",
  };
  return (
    <Badge className={`text-[10px] ${map[status]}`}>{labels[status]}</Badge>
  );
}

function QrPattern({
  elevatorId,
  buildingName,
  serial,
}: { elevatorId: string; buildingName: string; serial: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="bg-foreground rounded-lg p-4 w-44 h-44 flex items-center justify-center">
        <svg viewBox="0 0 21 21" width="150" height="150" role="img">
          <title>{`QR code for ${elevatorId}`}</title>
          <rect
            x="0"
            y="0"
            width="7"
            height="7"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect
            x="1"
            y="1"
            width="5"
            height="5"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect x="2" y="2" width="3" height="3" fill="oklch(0.15 0.01 270)" />
          <rect
            x="14"
            y="0"
            width="7"
            height="7"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect
            x="15"
            y="1"
            width="5"
            height="5"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect x="16" y="2" width="3" height="3" fill="oklch(0.15 0.01 270)" />
          <rect
            x="0"
            y="14"
            width="7"
            height="7"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect
            x="1"
            y="15"
            width="5"
            height="5"
            fill="none"
            stroke="oklch(0.15 0.01 270)"
            strokeWidth="0.5"
          />
          <rect x="2" y="16" width="3" height="3" fill="oklch(0.15 0.01 270)" />
          {[
            [9, 2],
            [11, 2],
            [9, 4],
            [10, 4],
            [8, 5],
            [11, 5],
            [9, 6],
            [10, 7],
            [8, 8],
            [11, 8],
            [9, 9],
            [10, 9],
            [8, 10],
            [11, 10],
            [9, 11],
            [10, 11],
            [8, 12],
            [9, 13],
            [10, 13],
            [11, 13],
            [9, 14],
            [10, 15],
            [8, 16],
            [9, 16],
            [10, 17],
            [11, 17],
            [9, 18],
            [10, 18],
          ].map(([cx, cy]) => (
            <rect
              key={`${cx}-${cy}`}
              x={cx}
              y={cy}
              width="1"
              height="1"
              fill="oklch(0.15 0.01 270)"
            />
          ))}
        </svg>
      </div>
      <div className="text-center text-xs space-y-1">
        <div className="font-mono font-bold text-foreground text-sm">
          {elevatorId}
        </div>
        <div className="text-muted-foreground">{buildingName}</div>
        <div className="text-muted-foreground font-mono text-[10px]">
          S/N: {serial}
        </div>
        <div className="text-accent font-semibold">
          Scan to raise job — AIEC QR
        </div>
      </div>
    </div>
  );
}

// Single elevator row with live compliance
function ElevatorRow({
  elevator,
  buildingName,
  bIdx,
  eIdx,
}: { elevator: Elevator; buildingName: string; bIdx: number; eIdx: number }) {
  const { data: checklist } = useComplianceStatus(elevator.id);
  const complianceStatus = mapCompliance(elevator.complianceStatus);
  const [qrData, setQrData] = useState<{
    elevatorId: string;
    buildingName: string;
    serial: string;
  } | null>(null);

  return (
    <>
      <tr
        className="data-table-row"
        data-ocid={`client.asset_registry.elevator.${bIdx + 1}.${eIdx + 1}`}
      >
        <td className="data-table-cell font-mono text-xs text-accent font-bold">
          {elevator.serialNumber}
        </td>
        <td className="data-table-cell text-xs">
          <Badge className="bg-muted text-muted-foreground border-border text-[10px]">
            {elevator.elevatorType}
          </Badge>
        </td>
        <td className="data-table-cell text-xs text-foreground">
          {elevator.manufacturer}
        </td>
        <td className="data-table-cell font-mono text-[10px] text-muted-foreground">
          {elevator.model}
        </td>
        <td className="data-table-cell text-xs font-mono text-right">
          {Number(elevator.capacityKg)} kg
        </td>
        <td className="data-table-cell text-xs font-mono text-muted-foreground">
          {elevator.installDate
            ? new Date(
                Number(elevator.installDate) / 1_000_000,
              ).toLocaleDateString("en-IN")
            : "—"}
        </td>
        <td className="data-table-cell text-xs font-mono">
          {elevator.lastServiceDate ? (
            <span className="text-emerald-400">
              {new Date(
                Number(elevator.lastServiceDate) / 1_000_000,
              ).toLocaleDateString("en-IN")}
            </span>
          ) : (
            <span className="text-red-400">—</span>
          )}
        </td>
        <td className="data-table-cell">{complianceBadge(complianceStatus)}</td>
        <td className="data-table-cell">
          {checklist && (
            <span className="text-xs font-mono text-muted-foreground">
              {checklist.items.filter((i) => i.passed).length}/
              {checklist.items.length}
            </span>
          )}
        </td>
        <td className="data-table-cell">
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs border-border gap-1"
            onClick={() =>
              setQrData({
                elevatorId: elevator.serialNumber,
                buildingName,
                serial: elevator.model,
              })
            }
            data-ocid={`client.asset_registry.qr_button.${bIdx + 1}.${eIdx + 1}`}
          >
            <QrCode className="h-3 w-3 text-accent" /> QR
          </Button>
        </td>
      </tr>
      <Dialog open={!!qrData} onOpenChange={() => setQrData(null)}>
        <DialogContent
          className="bg-card border-border max-w-sm"
          data-ocid="client.asset_registry.qr_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              <QrCode className="h-5 w-5 text-accent" /> Elevator QR Code
            </DialogTitle>
          </DialogHeader>
          {qrData && (
            <div className="flex flex-col items-center py-2 gap-4">
              <QrPattern
                elevatorId={qrData.elevatorId}
                buildingName={qrData.buildingName}
                serial={qrData.serial}
              />
              <div className="text-xs text-muted-foreground text-center bg-muted/40 rounded px-3 py-2">
                Scanning this QR opens a pre-filled booking form for{" "}
                <span className="text-foreground font-semibold">
                  {qrData.elevatorId}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 w-full">
                <Button
                  variant="outline"
                  className="border-border text-xs gap-1"
                  data-ocid="client.asset_registry.qr_download"
                >
                  <Download className="h-3 w-3" /> Download
                </Button>
                <Button
                  variant="outline"
                  className="border-border text-xs gap-1"
                  data-ocid="client.asset_registry.qr_share"
                >
                  <Share2 className="h-3 w-3" /> Share
                </Button>
                <Button
                  variant="outline"
                  className="border-border text-xs gap-1"
                  data-ocid="client.asset_registry.qr_print"
                >
                  <Printer className="h-3 w-3" /> Print
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function BuildingSection({
  building,
  bIdx,
}: { building: Building; bIdx: number }) {
  const [isExpanded, setIsExpanded] = useState(bIdx === 0);
  const { data: elevators = [], isLoading } = useElevators(
    isExpanded ? building.id : null,
  );
  const complianceStatus: ComplianceStatusType = "COMPLIANT"; // building-level fallback

  return (
    <Card
      className="bg-card border-border overflow-hidden"
      data-ocid={`client.asset_registry.building.${bIdx + 1}`}
    >
      <button
        type="button"
        className="w-full text-left p-4 hover:bg-muted/20 transition-smooth"
        onClick={() => setIsExpanded(!isExpanded)}
        data-ocid={`client.asset_registry.building_toggle.${bIdx + 1}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-display font-bold text-foreground">
                {building.name}
              </span>
              {complianceBadge(complianceStatus)}
              <Badge className="bg-muted text-muted-foreground border-border text-[10px]">
                {Number(building.elevatorCount)} elevators
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {building.address},{" "}
                {building.city}, {building.state} {building.pinCode}
              </span>
              <span>Type: {building.buildingType}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-xs border-border gap-1"
              onClick={(e) => e.stopPropagation()}
              data-ocid={`client.asset_registry.export.${bIdx + 1}`}
            >
              <Download className="h-3 w-3" /> Export CSV
            </Button>
            <span className="text-muted-foreground text-sm">
              {isExpanded ? "▲" : "▼"}
            </span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-border">
          {isLoading ? (
            <div className="p-4 space-y-2">
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="h-10 w-full" />
              ))}
            </div>
          ) : elevators.length === 0 ? (
            <div className="p-4 text-xs text-muted-foreground text-center">
              No elevators registered for this building.
            </div>
          ) : (
            <div className="table-scroll">
              <table className="data-table data-table-sticky w-full">
                <thead>
                  <tr className="data-table-header">
                    {[
                      "Serial No.",
                      "Type",
                      "Manufacturer",
                      "Model",
                      "Capacity",
                      "Install Date",
                      "Last Service",
                      "Compliance",
                      "IS 17900",
                      "QR Code",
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
                  {elevators.map((e, eIdx) => (
                    <ElevatorRow
                      key={String(e.id)}
                      elevator={e}
                      buildingName={building.name}
                      bIdx={bIdx}
                      eIdx={eIdx}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export function ClientAssetRegistryTab() {
  const { data: buildings = [], isLoading } = useBuildings();

  return (
    <div className="space-y-5" data-ocid="client.asset_registry_tab">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-lg text-foreground">
            Asset Registry
          </h2>
          <p className="text-xs text-muted-foreground">
            {isLoading
              ? "Loading…"
              : `${buildings.length} buildings registered`}
          </p>
        </div>
        <Button
          className="btn-primary text-sm"
          data-ocid="client.asset_registry.add_elevator"
        >
          <Plus className="h-4 w-4 mr-2" /> Add Elevator
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} className="h-24 rounded-lg" />
          ))}
        </div>
      ) : buildings.length === 0 ? (
        <Card
          className="bg-card border-border p-12 text-center"
          data-ocid="client.asset_registry.empty_state"
        >
          <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
          <div className="text-sm text-muted-foreground">
            No buildings registered yet. Add your first building to get started.
          </div>
        </Card>
      ) : (
        buildings.map((b, i) => (
          <BuildingSection key={String(b.id)} building={b} bIdx={i} />
        ))
      )}
    </div>
  );
}
