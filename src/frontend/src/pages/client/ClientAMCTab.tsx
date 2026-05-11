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
import { useAMCContracts } from "@/lib/useCanister";
import {
  CalendarCheck,
  FileSignature,
  RefreshCw,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import type { AMCContract } from "../../backend";
import { AMCStatus as AMCStatusEnum } from "../../backend";

type AMCStatusDisplay = "ACTIVE" | "EXPIRING" | "EXPIRED" | "RENEWED";

function mapAMCStatus(s: AMCStatusEnum): AMCStatusDisplay {
  if (s === AMCStatusEnum.active) return "ACTIVE";
  if (s === AMCStatusEnum.expired) return "EXPIRED";
  if (s === AMCStatusEnum.cancelled) return "EXPIRED";
  return "EXPIRING"; // pending
}

const STATUS_MAP: Record<AMCStatusDisplay, { label: string; cls: string }> = {
  ACTIVE: {
    label: "Active",
    cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  EXPIRING: {
    label: "Expiring Soon",
    cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  EXPIRED: {
    label: "Expired",
    cls: "bg-red-500/15 text-red-300 border-red-500/30",
  },
  RENEWED: {
    label: "Renewed",
    cls: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  },
};

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN");
}

function formatAmount(paise: bigint): string {
  return `₹${(Number(paise) / 100).toLocaleString("en-IN")}`;
}

function RenewalModal({
  contract,
  onClose,
}: { contract: AMCContract; onClose: () => void }) {
  const [docuSigning, setDocuSigning] = useState(false);
  const [signed, setSigned] = useState(false);

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="client.amc.renewal_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground flex items-center justify-between">
            <span className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-accent" /> Renew AMC Contract
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="client.amc.renewal_close_button"
            >
              <X className="h-4 w-4" />
            </button>
          </DialogTitle>
        </DialogHeader>
        {!signed ? (
          <div className="space-y-4">
            <div className="bg-muted/40 rounded-lg p-3 text-xs space-y-2">
              <div className="font-semibold text-foreground">
                Contract: AMC-{String(contract.id)}
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Buildings</span>
                <span>
                  {contract.buildingIds.length} building
                  {contract.buildingIds.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Elevators</span>
                <span>{contract.coveredElevators.length} covered</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Renewal Period</span>
                <span>Jan 1, 2025 – Dec 31, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Annual Value</span>
                <span className="font-mono font-bold text-foreground">
                  {formatAmount(contract.valueInPaise)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Platform Commission (12%)
                </span>
                <span className="font-mono text-amber-400">
                  {formatAmount((contract.valueInPaise * 12n) / 100n)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Expiry</span>
                <span className="font-mono">
                  {formatDate(contract.endDate)}
                </span>
              </div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded p-3 text-xs text-amber-300">
              Updated terms: IS 17900:2025 compliance now mandatory per all AMC
              visits from Jan 2025. BIS certification required.
            </div>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3 text-xs text-purple-300 flex items-center gap-2">
              <FileSignature className="h-4 w-4 shrink-0" />
              <span>
                DocuSign e-signature required. A contract will be sent to your
                registered email.
              </span>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border"
                onClick={onClose}
                data-ocid="client.amc.renewal_cancel_button"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white gap-2"
                onClick={() => {
                  setDocuSigning(true);
                  setTimeout(() => {
                    setDocuSigning(false);
                    setSigned(true);
                  }, 1500);
                }}
                data-ocid="client.amc.renewal_docusign_button"
              >
                <FileSignature className="h-4 w-4" />{" "}
                {docuSigning ? "Signing..." : "Sign & Renew via DocuSign"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CalendarCheck className="h-12 w-12 text-emerald-400 mx-auto" />
            <div className="font-display font-bold text-emerald-400">
              AMC Renewed Successfully!
            </div>
            <div className="text-sm text-muted-foreground">
              DocuSign agreement sent to registered email
            </div>
            <div className="text-xs text-muted-foreground font-mono">
              AMC-{String(contract.id)}-RENEWAL-2025
            </div>
            <Button
              className="btn-primary w-full mt-2"
              onClick={onClose}
              data-ocid="client.amc.renewal_done_button"
            >
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ClientAMCTab() {
  const { data: contracts = [], isLoading } = useAMCContracts();
  const [renewingContract, setRenewingContract] = useState<AMCContract | null>(
    null,
  );

  const totalActive = contracts.filter(
    (c) => c.status === AMCStatusEnum.active,
  ).length;
  const totalValue = contracts
    .filter(
      (c) =>
        c.status !== AMCStatusEnum.expired &&
        c.status !== AMCStatusEnum.cancelled,
    )
    .reduce((s, c) => s + Number(c.valueInPaise), 0);
  const totalCommission = Math.round(totalValue * 0.12);

  return (
    <div className="space-y-6" data-ocid="client.amc_tab">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card border-border p-4 text-center">
          <div className="text-2xl font-bold font-mono text-accent">
            {isLoading ? (
              <Skeleton className="h-8 w-12 mx-auto" />
            ) : (
              totalActive
            )}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Active AMC Contracts
          </div>
        </Card>
        <Card className="bg-card border-border p-4 text-center">
          <div className="text-2xl font-bold font-mono text-foreground">
            {isLoading ? (
              <Skeleton className="h-8 w-20 mx-auto" />
            ) : (
              `₹${(totalValue / 10_000_000).toFixed(2)}L`
            )}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Total Annual Value
          </div>
        </Card>
        <Card className="bg-card border-border p-4 text-center">
          <div className="text-2xl font-bold font-mono text-amber-400">
            {isLoading ? (
              <Skeleton className="h-8 w-20 mx-auto" />
            ) : (
              `₹${Math.round(totalCommission / 100).toLocaleString("en-IN")}`
            )}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Platform Commission (12%)
          </div>
        </Card>
      </div>

      {/* AMC Contracts Table */}
      <div>
        <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
          <Shield className="h-4 w-4 text-accent" /> AMC Contracts
        </h3>
        <Card className="bg-card border-border overflow-hidden">
          <div className="table-scroll">
            <table className="data-table data-table-sticky">
              <thead>
                <tr className="data-table-header">
                  {[
                    "Contract ID",
                    "Buildings",
                    "Elevators",
                    "Annual Value",
                    "Start Date",
                    "End Date",
                    "Status",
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
                {isLoading ? (
                  [1, 2, 3].map((n) => (
                    <tr key={n} className="data-table-row">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((c) => (
                        <td key={c} className="data-table-cell">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : contracts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="data-table-cell text-center py-12 text-muted-foreground"
                      data-ocid="client.amc.empty_state"
                    >
                      No AMC contracts found. Contact your service manager to
                      set up an Annual Maintenance Contract.
                    </td>
                  </tr>
                ) : (
                  contracts.map((c, i) => {
                    const displayStatus = mapAMCStatus(c.status);
                    const s = STATUS_MAP[displayStatus];
                    return (
                      <tr
                        key={String(c.id)}
                        className="data-table-row"
                        data-ocid={`client.amc.item.${i + 1}`}
                      >
                        <td className="data-table-cell font-mono text-xs text-accent">
                          AMC-{String(c.id)}
                        </td>
                        <td className="data-table-cell text-xs text-muted-foreground">
                          {c.buildingIds.length} building
                          {c.buildingIds.length !== 1 ? "s" : ""}
                        </td>
                        <td className="data-table-cell text-xs text-muted-foreground">
                          {c.coveredElevators.length} elevators
                        </td>
                        <td className="data-table-cell text-xs font-mono text-right">
                          {formatAmount(c.valueInPaise)}/yr
                        </td>
                        <td className="data-table-cell text-xs font-mono">
                          {formatDate(c.startDate)}
                        </td>
                        <td className="data-table-cell text-xs font-mono">
                          <span
                            className={
                              new Date(Number(c.endDate) / 1_000_000) <
                              new Date()
                                ? "text-red-400"
                                : "text-emerald-400"
                            }
                          >
                            {formatDate(c.endDate)}
                          </span>
                        </td>
                        <td className="data-table-cell">
                          <Badge className={`text-[10px] ${s.cls}`}>
                            {s.label}
                          </Badge>
                        </td>
                        <td className="data-table-cell">
                          <div className="flex gap-1">
                            {(displayStatus === "EXPIRING" ||
                              displayStatus === "EXPIRED") && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-xs border-amber-500/30 text-amber-400 hover:bg-amber-500/10 gap-1"
                                onClick={() => setRenewingContract(c)}
                                data-ocid={`client.amc.renew.${i + 1}`}
                              >
                                <RefreshCw className="h-2.5 w-2.5" /> Renew
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs border-purple-500/30 text-purple-400 hover:bg-purple-500/10 gap-1"
                              data-ocid={`client.amc.docusign.${i + 1}`}
                            >
                              <FileSignature className="h-2.5 w-2.5" /> DocuSign
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {renewingContract && (
        <RenewalModal
          contract={renewingContract}
          onClose={() => setRenewingContract(null)}
        />
      )}
    </div>
  );
}
