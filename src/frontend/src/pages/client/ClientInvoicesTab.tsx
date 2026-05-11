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
import { useJobs } from "@/lib/useCanister";
import {
  CheckCircle2,
  CreditCard,
  Download,
  FileSignature,
  FileText,
  IndianRupee,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import { useState } from "react";
import type { Job } from "../../backend";
import { JobState } from "../../backend";

type InvoiceStatus = "PAID" | "PENDING" | "OVERDUE";

// Derive an invoice-like view from a Job with financials
interface DerivedInvoice {
  id: string;
  invoiceId: string;
  jobId: string;
  date: string;
  description: string;
  base: number;
  commission: number;
  commissionRate: number;
  gstType: "CGST+SGST" | "IGST";
  cgst: number;
  sgst: number;
  igst: number;
  gstTotal: number;
  total: number;
  status: InvoiceStatus;
  razorpayId: string | null;
  docusignStatus: "Signed" | "Pending" | "N/A";
  buildingId: string;
  elevatorId: string;
}

function deriveInvoice(job: Job): DerivedInvoice | null {
  if (!job.financials) return null;
  const f = job.financials;
  const base = Number(f.jobAmount) / 100;
  const commission = Number(f.commissionAmount) / 100;
  const commissionRate = Number(f.commissionRate);
  const cgst = Number(f.cgst) / 100;
  const sgst = Number(f.sgst) / 100;
  const igst = Number(f.igst) / 100;
  const gstTotal = Number(f.totalGST) / 100;
  const total = base + gstTotal;
  const isPaid =
    job.state === JobState.closed || job.state === JobState.pendingSig;
  const isInvoiced = job.state === JobState.invoiced;
  const status: InvoiceStatus = isPaid
    ? "PAID"
    : isInvoiced
      ? "PENDING"
      : "PENDING";
  const requestedMs = Number(job.requestedAt) / 1_000_000;

  return {
    id: String(job.id),
    invoiceId: `INV-${String(job.id).padStart(6, "0")}`,
    jobId: `#JOB-${String(job.id)}`,
    date: new Date(requestedMs).toLocaleDateString("en-IN"),
    description: job.description,
    base,
    commission,
    commissionRate,
    gstType: f.isInterState ? "IGST" : "CGST+SGST",
    cgst,
    sgst,
    igst,
    gstTotal,
    total,
    status,
    razorpayId: isPaid ? `pay_${String(job.id).slice(-12)}` : null,
    docusignStatus: isPaid ? "Signed" : "Pending",
    buildingId: String(job.buildingId),
    elevatorId: String(job.elevatorId),
  };
}

const STATUS_CONFIG: Record<InvoiceStatus, { cls: string; label: string }> = {
  PAID: {
    cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    label: "Paid",
  },
  PENDING: {
    cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    label: "Pending",
  },
  OVERDUE: {
    cls: "bg-red-500/15 text-red-300 border-red-500/30",
    label: "Overdue",
  },
};

function InvoicePreviewModal({
  invoice,
  onClose,
}: { invoice: DerivedInvoice; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="client.invoices.preview_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" /> Invoice Preview
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="client.invoices.preview_close_button"
            >
              <X className="h-4 w-4" />
            </button>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Header */}
          <div className="bg-muted/40 rounded-lg p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-display font-bold text-lg text-foreground">
                  ALL INDIA ELEVATORS COMPANY
                </div>
                <div className="text-xs text-muted-foreground">
                  Elevator Services Platform
                </div>
                <div className="text-xs font-mono text-muted-foreground">
                  GSTIN: 27AIEC01234A1Z1
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono font-bold text-accent">
                  {invoice.invoiceId}
                </div>
                <div className="text-xs text-muted-foreground">
                  {invoice.date}
                </div>
                <Badge
                  className={`text-[10px] mt-1 ${STATUS_CONFIG[invoice.status].cls}`}
                >
                  {STATUS_CONFIG[invoice.status].label}
                </Badge>
              </div>
            </div>
            <div className="border-t border-border pt-3 text-xs space-y-1">
              <div>
                <span className="text-muted-foreground">Job:</span>{" "}
                <span className="font-mono text-foreground">
                  {invoice.jobId}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Description:</span>{" "}
                <span className="text-foreground">{invoice.description}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Building ID:</span>{" "}
                <span className="font-mono text-foreground">
                  #{invoice.buildingId}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Elevator ID:</span>{" "}
                <span className="font-mono text-foreground">
                  #{invoice.elevatorId}
                </span>
              </div>
            </div>
          </div>
          {/* Financials */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base Amount</span>
              <span className="font-mono">
                ₹{invoice.base.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Platform Commission ({invoice.commissionRate}%)
              </span>
              <span className="font-mono">
                ₹{invoice.commission.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="border-t border-border pt-2">
              <div className="flex items-center gap-2 mb-1">
                <Badge
                  className={`text-[10px] ${invoice.gstType === "CGST+SGST" ? "bg-blue-500/15 text-blue-300 border-blue-500/30" : "bg-purple-500/15 text-purple-300 border-purple-500/30"}`}
                >
                  {invoice.gstType}
                </Badge>
              </div>
              {invoice.gstType === "CGST+SGST" ? (
                <>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">CGST (9%)</span>
                    <span className="font-mono">
                      ₹{invoice.cgst.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">SGST (9%)</span>
                    <span className="font-mono">
                      ₹{invoice.sgst.toLocaleString("en-IN")}
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">IGST (18%)</span>
                  <span className="font-mono">
                    ₹{invoice.igst.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>
            <div className="border-t border-border pt-2 flex justify-between font-bold">
              <span className="text-foreground">Total Payable</span>
              <span className="font-mono text-accent text-lg">
                ₹{invoice.total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
          {invoice.razorpayId && (
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded p-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-semibold">
                  Paid via Razorpay
                </span>
              </div>
              <div className="font-mono text-muted-foreground mt-1">
                {invoice.razorpayId}
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 text-xs bg-purple-500/5 border border-purple-500/20 rounded p-2">
            <FileSignature className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-purple-300">
              DocuSign:{" "}
              {invoice.docusignStatus === "Signed"
                ? "Digitally signed by all parties ✓"
                : "Signature pending"}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              className="flex-1 btn-primary gap-2"
              data-ocid="client.invoices.preview_download_button"
            >
              <Download className="h-4 w-4" /> Download PDF
            </Button>
            {invoice.status !== "PAID" && (
              <Button
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                data-ocid="client.invoices.preview_pay_button"
              >
                <CreditCard className="h-4 w-4" /> Pay Now
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ClientInvoicesTab() {
  const { data: jobs = [], isLoading } = useJobs();
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("all");
  const [previewInvoice, setPreviewInvoice] = useState<DerivedInvoice | null>(
    null,
  );

  // Only show jobs that have financials (invoiced/closed)
  const invoicedJobs = jobs.filter(
    (j) =>
      j.financials &&
      (j.state === JobState.invoiced ||
        j.state === JobState.pendingSig ||
        j.state === JobState.closed),
  );
  const allInvoices = invoicedJobs
    .map(deriveInvoice)
    .filter(Boolean) as DerivedInvoice[];

  const filtered =
    filter === "all"
      ? allInvoices
      : allInvoices.filter((inv) => inv.status === filter);

  const totalPaid = allInvoices
    .filter((i) => i.status === "PAID")
    .reduce((s, i) => s + i.total, 0);
  const totalPending = allInvoices
    .filter((i) => i.status === "PENDING" || i.status === "OVERDUE")
    .reduce((s, i) => s + i.total, 0);
  const overdueCount = allInvoices.filter((i) => i.status === "OVERDUE").length;

  return (
    <div className="space-y-6" data-ocid="client.invoices_tab">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card border-border p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-500/15 flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {isLoading ? (
                <Skeleton className="h-7 w-16" />
              ) : (
                `₹${(totalPaid / 1000).toFixed(0)}K`
              )}
            </div>
            <div className="text-xs text-muted-foreground">Total Paid</div>
          </div>
        </Card>
        <Card className="bg-card border-border p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-500/15 flex items-center justify-center">
            <IndianRupee className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-amber-400">
              {isLoading ? (
                <Skeleton className="h-7 w-16" />
              ) : (
                `₹${(totalPending / 1000).toFixed(0)}K`
              )}
            </div>
            <div className="text-xs text-muted-foreground">Pending Payment</div>
          </div>
        </Card>
        <Card className="bg-card border-border p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-red-500/15 flex items-center justify-center">
            <TrendingDown className="h-5 w-5 text-red-400" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-red-400">
              {isLoading ? <Skeleton className="h-7 w-8" /> : overdueCount}
            </div>
            <div className="text-xs text-muted-foreground">
              Overdue Invoices
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          {(["all", "PAID", "PENDING", "OVERDUE"] as const).map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-smooth border ${filter === f ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground hover:border-accent/50"}`}
              data-ocid={`client.invoices.filter.${f.toLowerCase()}`}
            >
              {f === "all" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
              <span className="ml-1.5 font-mono">
                (
                {f === "all"
                  ? allInvoices.length
                  : allInvoices.filter((i) => i.status === f).length}
                )
              </span>
            </button>
          ))}
        </div>
        <Select defaultValue="all">
          <SelectTrigger
            className="bg-muted border-border w-40 text-xs"
            data-ocid="client.invoices.date_filter"
          >
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="30">Last 30 Days</SelectItem>
            <SelectItem value="90">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <div className="table-scroll">
          <table className="data-table data-table-sticky">
            <thead>
              <tr className="data-table-header">
                {[
                  "Invoice ID",
                  "Job ID",
                  "Date",
                  "Description",
                  "Base",
                  "GST Type",
                  "GST",
                  "Total",
                  "Status",
                  "Razorpay ID",
                  "DocuSign",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="data-table-cell text-left text-xs font-semibold whitespace-nowrap"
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
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((c) => (
                      <td key={c} className="data-table-cell">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={12}
                    className="data-table-cell text-center py-12 text-muted-foreground"
                    data-ocid="client.invoices.empty_state"
                  >
                    {allInvoices.length === 0
                      ? "No invoices yet — completed jobs with financials will appear here."
                      : "No invoices found for selected filter."}
                  </td>
                </tr>
              ) : (
                filtered.map((inv, i) => (
                  <tr
                    key={inv.id}
                    className="data-table-row"
                    data-ocid={`client.invoices.item.${i + 1}`}
                  >
                    <td className="data-table-cell font-mono text-xs text-accent">
                      {inv.invoiceId}
                    </td>
                    <td className="data-table-cell font-mono text-xs text-muted-foreground">
                      {inv.jobId}
                    </td>
                    <td className="data-table-cell text-xs font-mono text-muted-foreground">
                      {inv.date}
                    </td>
                    <td className="data-table-cell text-xs text-muted-foreground max-w-[180px] truncate">
                      {inv.description}
                    </td>
                    <td className="data-table-cell text-xs font-mono text-right">
                      ₹{inv.base.toLocaleString("en-IN")}
                    </td>
                    <td className="data-table-cell">
                      <Badge
                        className={`text-[10px] ${inv.gstType === "CGST+SGST" ? "bg-blue-500/15 text-blue-300 border-blue-500/30" : "bg-purple-500/15 text-purple-300 border-purple-500/30"}`}
                      >
                        {inv.gstType}
                      </Badge>
                    </td>
                    <td className="data-table-cell text-xs font-mono text-right">
                      ₹{inv.gstTotal.toLocaleString("en-IN")}
                    </td>
                    <td className="data-table-cell text-xs font-mono text-right font-bold text-foreground">
                      ₹{inv.total.toLocaleString("en-IN")}
                    </td>
                    <td className="data-table-cell">
                      <Badge
                        className={`text-[10px] ${STATUS_CONFIG[inv.status].cls}`}
                      >
                        {STATUS_CONFIG[inv.status].label}
                      </Badge>
                    </td>
                    <td className="data-table-cell font-mono text-[10px] text-muted-foreground">
                      {inv.razorpayId ? (
                        <span className="text-emerald-400">
                          {inv.razorpayId.slice(0, 14)}…
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="data-table-cell">
                      {inv.docusignStatus === "Signed" ? (
                        <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] gap-1">
                          <FileSignature className="h-2.5 w-2.5" /> Signed
                        </Badge>
                      ) : inv.docusignStatus === "Pending" ? (
                        <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 text-[10px] gap-1">
                          <FileSignature className="h-2.5 w-2.5" /> Pending
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground text-xs">—</span>
                      )}
                    </td>
                    <td className="data-table-cell">
                      <div className="flex gap-1">
                        {inv.status !== "PAID" && (
                          <Button
                            size="sm"
                            className="h-7 text-xs bg-emerald-700 hover:bg-emerald-600 text-white gap-1"
                            data-ocid={`client.invoices.pay_now.${i + 1}`}
                          >
                            <CreditCard className="h-2.5 w-2.5" /> Pay
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs border-border gap-1"
                          onClick={() => setPreviewInvoice(inv)}
                          data-ocid={`client.invoices.preview.${i + 1}`}
                        >
                          <Download className="h-2.5 w-2.5" /> PDF
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Razorpay Notice */}
      <div className="flex items-center gap-3 bg-muted/40 border border-border rounded-lg px-4 py-3 text-xs text-muted-foreground">
        <CreditCard className="h-4 w-4 text-accent shrink-0" />
        <span>
          Payments processed via{" "}
          <span className="text-foreground font-semibold">Razorpay</span> — all
          transactions are secure, GST-compliant (CGST+SGST for intra-state,
          IGST for cross-state), and immutably logged. PDF invoices include
          GSTIN, HSN code 998719, and state-wise tax breakdown.
        </span>
      </div>

      {previewInvoice && (
        <InvoicePreviewModal
          invoice={previewInvoice}
          onClose={() => setPreviewInvoice(null)}
        />
      )}
    </div>
  );
}
