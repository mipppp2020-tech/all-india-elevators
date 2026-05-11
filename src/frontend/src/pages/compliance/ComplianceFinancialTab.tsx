import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useConfirmPayment, useCreatePaymentIntent } from "@/lib/useCanister";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  CreditCard,
  Download,
  Receipt,
  TrendingUp,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  COMMISSION_JOBS,
  COMMISSION_SUMMARY,
  TOTAL_BASE,
  TOTAL_COMMISSION,
  TOTAL_GST,
  TOTAL_PAYOUT,
  formatINR,
} from "./complianceData";

// ─── Revenue Chart Data ───────────────────────────────────────────────────────

const REVENUE_DATA = [
  { day: "01 Apr", standard: 68000, emergency: 22000, amc: 8000 },
  { day: "02 Apr", standard: 80000, emergency: 30000, amc: 10000 },
  { day: "03 Apr", standard: 55000, emergency: 18000, amc: 14000 },
  { day: "04 Apr", standard: 92000, emergency: 36000, amc: 12000 },
  { day: "05 Apr", standard: 72000, emergency: 24000, amc: 14000 },
  { day: "06 Apr", standard: 48000, emergency: 16000, amc: 12000 },
  { day: "07 Apr", standard: 28000, emergency: 9000, amc: 8000 },
  { day: "08 Apr", standard: 74000, emergency: 26000, amc: 12000 },
  { day: "09 Apr", standard: 88000, emergency: 34000, amc: 13000 },
  { day: "10 Apr", standard: 64000, emergency: 22000, amc: 12500 },
  { day: "11 Apr", standard: 95000, emergency: 37000, amc: 12000 },
  { day: "12 Apr", standard: 56000, emergency: 20000, amc: 12000 },
  { day: "13 Apr", standard: 82000, emergency: 30000, amc: 13000 },
  { day: "14 Apr", standard: 40000, emergency: 16000, amc: 6000 },
];
const MAX_REV = Math.max(
  ...REVENUE_DATA.map((d) => d.standard + d.emergency + d.amc),
);

function StatCard({
  label,
  value,
  sub,
  accent,
}: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 flex flex-col gap-1",
        accent ? "border-primary/30 bg-primary/5" : "border-border bg-card",
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "font-display text-2xl font-bold tracking-tight",
          accent ? "text-primary" : "text-foreground",
        )}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

// ─── GST Calc Diagram ─────────────────────────────────────────────────────────

function GSTCalcDiagram({
  type,
  base,
}: { type: "intra" | "inter"; base: number }) {
  const cgst = type === "intra" ? base * 0.09 : 0;
  const sgst = type === "intra" ? base * 0.09 : 0;
  const igst = type === "inter" ? base * 0.18 : 0;
  const total = base + cgst + sgst + igst;
  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        type === "intra"
          ? "border-emerald-500/20 bg-emerald-500/5"
          : "border-blue-500/20 bg-blue-500/5",
      )}
    >
      <p
        className={cn(
          "font-semibold text-xs mb-3",
          type === "intra" ? "text-emerald-300" : "text-blue-300",
        )}
      >
        {type === "intra"
          ? "INTRA-STATE EXAMPLE (MH→MH)"
          : "INTER-STATE EXAMPLE (MH→KA)"}
      </p>
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <div className="rounded bg-card border border-border px-2.5 py-1.5 text-center">
          <p className="text-muted-foreground text-[10px]">Base Amount</p>
          <p className="font-mono font-bold text-foreground">
            {formatINR(base)}
          </p>
        </div>
        <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
        {type === "intra" ? (
          <div className="flex items-center gap-1.5">
            <div className="rounded bg-emerald-500/10 border border-emerald-500/20 px-2 py-1.5 text-center">
              <p className="text-emerald-400 text-[10px]">CGST 9%</p>
              <p className="font-mono font-bold text-emerald-300">
                {formatINR(cgst)}
              </p>
            </div>
            <span className="text-muted-foreground">+</span>
            <div className="rounded bg-emerald-500/10 border border-emerald-500/20 px-2 py-1.5 text-center">
              <p className="text-emerald-400 text-[10px]">SGST 9%</p>
              <p className="font-mono font-bold text-emerald-300">
                {formatINR(sgst)}
              </p>
            </div>
            <span className="text-muted-foreground">→</span>
            <div className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-1.5 text-center">
              <p className="text-emerald-400 text-[10px]">Total GST</p>
              <p className="font-mono font-bold text-emerald-300">
                {formatINR(cgst + sgst)}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <div className="rounded bg-blue-500/10 border border-blue-500/20 px-2 py-1.5 text-center">
              <p className="text-blue-400 text-[10px]">IGST 18%</p>
              <p className="font-mono font-bold text-blue-300">
                {formatINR(igst)}
              </p>
            </div>
            <span className="text-muted-foreground">→</span>
            <div className="rounded bg-blue-500/15 border border-blue-500/30 px-2 py-1.5 text-center">
              <p className="text-blue-400 text-[10px]">Total GST</p>
              <p className="font-mono font-bold text-blue-300">
                {formatINR(igst)}
              </p>
            </div>
          </div>
        )}
        <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
        <div className="rounded bg-primary/10 border border-primary/25 px-2.5 py-1.5 text-center">
          <p className="text-primary text-[10px] font-semibold">
            Invoice Total
          </p>
          <p className="font-mono font-bold text-primary">{formatINR(total)}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Commission Calculator ─────────────────────────────────────────────────────

function CommissionCalculator() {
  const [base, setBase] = useState("5200");
  const [commType, setCommType] = useState<"STANDARD" | "EMERGENCY" | "AMC">(
    "STANDARD",
  );
  const [gstType, setGstType] = useState<"intra" | "inter">("intra");

  const rates = { STANDARD: 0.15, EMERGENCY: 0.18, AMC: 0.12 };
  const baseNum = Number.parseFloat(base) || 0;
  const rate = rates[commType];
  const commission = baseNum * rate;
  const cgst = gstType === "intra" ? commission * 0.09 : 0;
  const sgst = gstType === "intra" ? commission * 0.09 : 0;
  const igst = gstType === "inter" ? commission * 0.18 : 0;
  const totalGst = cgst + sgst + igst;
  const netPayout = baseNum - commission;

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center gap-2">
        <Calculator className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Commission Calculator
        </h3>
      </div>
      <div
        className="p-4 space-y-4"
        data-ocid="financial.commission_calculator"
      >
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="calc-base"
              className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5"
            >
              Base Amount (₹)
            </label>
            <input
              id="calc-base"
              type="number"
              value={base}
              onChange={(e) => setBase(e.target.value)}
              data-ocid="financial.calc_base_input"
              className="h-8 w-full rounded border border-input bg-background text-sm font-mono text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label
              htmlFor="calc-type"
              className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5"
            >
              Job Type
            </label>
            <select
              id="calc-type"
              value={commType}
              onChange={(e) => setCommType(e.target.value as typeof commType)}
              data-ocid="financial.calc_type_select"
              className="h-8 w-full rounded border border-input bg-background text-xs text-foreground px-2 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="STANDARD">Standard (15%)</option>
              <option value="EMERGENCY">Emergency (18%)</option>
              <option value="AMC">AMC (12%)</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="calc-gst"
              className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block mb-1.5"
            >
              Transaction Type
            </label>
            <select
              id="calc-gst"
              value={gstType}
              onChange={(e) => setGstType(e.target.value as typeof gstType)}
              data-ocid="financial.calc_gst_select"
              className="h-8 w-full rounded border border-input bg-background text-xs text-foreground px-2 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="intra">Intra-state (CGST+SGST)</option>
              <option value="inter">Inter-state (IGST)</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {[
            {
              label: "Base Amount",
              value: formatINR(baseNum),
              cls: "border-border bg-muted/20",
            },
            {
              label: `Commission (${Math.round(rate * 100)}%)`,
              value: formatINR(commission),
              cls: "border-primary/30 bg-primary/5 text-primary",
            },
            {
              label: gstType === "intra" ? "CGST 9%" : "IGST 18%",
              value: formatINR(gstType === "intra" ? cgst : igst),
              cls: "border-amber-500/30 bg-amber-500/5",
            },
            {
              label: gstType === "intra" ? "SGST 9%" : "—",
              value: gstType === "intra" ? formatINR(sgst) : "—",
              cls: "border-amber-500/30 bg-amber-500/5",
            },
            {
              label: "Net Payout to Tech",
              value: formatINR(netPayout),
              cls: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
            },
          ].map((r) => (
            <div key={r.label} className={cn("rounded-lg border p-2.5", r.cls)}>
              <p className="text-[9px] text-muted-foreground uppercase tracking-wide">
                {r.label}
              </p>
              <p
                className={cn(
                  "font-mono font-bold text-sm mt-0.5 text-foreground",
                  r.cls.includes("primary") && "text-primary",
                  r.cls.includes("emerald") && "text-emerald-400",
                )}
              >
                {r.value}
              </p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground font-mono">
          Total GST on Commission:{" "}
          <strong className="text-amber-400">{formatINR(totalGst)}</strong> ·
          Platform Revenue (after GST):{" "}
          <strong className="text-primary">{formatINR(commission)}</strong> ·
          Invoice Total to Client:{" "}
          <strong className="text-foreground">
            {formatINR(baseNum + totalGst)}
          </strong>
        </p>
      </div>
    </div>
  );
}

// ─── Stripe Payment Modal ─────────────────────────────────────────────────────

function StripePaymentModal({
  jobId,
  amountInPaise,
  jobIdStr,
  onClose,
}: {
  jobId: bigint;
  amountInPaise: bigint;
  jobIdStr: string;
  onClose: () => void;
}) {
  const createIntent = useCreatePaymentIntent();
  const confirmPayment = useConfirmPayment();
  const [step, setStep] = useState<"idle" | "processing" | "success" | "error">(
    "idle",
  );
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleInitiatePayment() {
    setStep("processing");
    setErrorMsg(null);
    try {
      const secret = await createIntent.mutateAsync({ jobId, amountInPaise });
      setClientSecret(secret);
      // In production: initialize Stripe.js with `secret` and mount payment element
      // For demo: auto-confirm after showing the client secret
      setStep("idle"); // ready for confirm
    } catch (e) {
      setStep("error");
      setErrorMsg(
        e instanceof Error ? e.message : "Failed to create payment intent",
      );
    }
  }

  async function handleConfirm() {
    if (!clientSecret) return;
    setStep("processing");
    try {
      // In production: Stripe.js confirmPayment() → get stripePaymentId from webhook
      // For demo: use clientSecret as the payment ID to confirm on backend
      const paymentId = clientSecret.split("_secret_")[0];
      await confirmPayment.mutateAsync(paymentId);
      setStep("success");
      toast.success(`Payment confirmed for ${jobIdStr}`);
    } catch (e) {
      setStep("error");
      setErrorMsg(
        e instanceof Error ? e.message : "Payment confirmation failed",
      );
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      data-ocid="stripe.dialog"
    >
      <div className="w-full max-w-md bg-card rounded-xl border border-border shadow-2xl p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">
                Invoice Payment
              </p>
              <p className="text-xs text-muted-foreground font-mono">
                {jobIdStr}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-muted/50 transition-colors"
            data-ocid="stripe.close_button"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        {/* Amount */}
        <div className="rounded-lg border border-border bg-muted/20 px-4 py-3 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Amount Due</span>
          <span className="font-mono font-bold text-xl text-primary">
            {formatINR(Number(amountInPaise) / 100)}
          </span>
        </div>

        {/* Payment status */}
        {step === "success" && (
          <div
            className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-center gap-3"
            data-ocid="stripe.success_state"
          >
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-300">
                Payment Confirmed
              </p>
              <p className="text-xs text-emerald-400/80 mt-0.5">
                Job state updated. Funds in escrow.
              </p>
            </div>
          </div>
        )}

        {step === "error" && errorMsg && (
          <div
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 flex items-center gap-3"
            data-ocid="stripe.error_state"
          >
            <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
            <p className="text-sm text-red-300">{errorMsg}</p>
          </div>
        )}

        {/* Client secret (demo) */}
        {clientSecret && step !== "success" && (
          <div className="rounded-lg border border-border bg-muted/10 px-3 py-2.5">
            <p className="text-[10px] font-mono text-muted-foreground mb-1">
              Stripe Client Secret (demo)
            </p>
            <p className="text-[10px] font-mono text-primary/70 break-all select-all">
              {clientSecret}
            </p>
          </div>
        )}

        {/* Stripe mount point placeholder */}
        {!clientSecret && step !== "success" && (
          <div className="rounded-lg border border-dashed border-border bg-muted/5 px-4 py-8 text-center">
            <CreditCard className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Stripe Elements will mount here
            </p>
            <p className="text-[10px] text-muted-foreground/70 mt-1">
              Card · UPI · Net Banking · Wallets
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          {step === "success" ? (
            <Button
              className="flex-1"
              onClick={onClose}
              data-ocid="stripe.confirm_button"
            >
              Done
            </Button>
          ) : clientSecret ? (
            <>
              <Button
                variant="outline"
                className="flex-1"
                onClick={onClose}
                disabled={step === "processing"}
                data-ocid="stripe.cancel_button"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 gap-2"
                onClick={handleConfirm}
                disabled={step === "processing"}
                data-ocid="stripe.confirm_button"
              >
                {step === "processing" ? "Processing…" : "Confirm Payment"}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                className="flex-1"
                onClick={onClose}
                disabled={step === "processing"}
                data-ocid="stripe.cancel_button"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 gap-2"
                onClick={handleInitiatePayment}
                disabled={step === "processing"}
                data-ocid="stripe.open_modal_button"
              >
                <CreditCard className="h-4 w-4" />
                {step === "processing" ? "Initiating…" : "Initiate Payment"}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Tab ──────────────────────────────────────────────────────────────────────

export function ComplianceFinancialTab() {
  const [typeFilter, setTypeFilter] = useState<
    "ALL" | "STANDARD" | "EMERGENCY" | "AMC"
  >("ALL");
  const [paymentModal, setPaymentModal] = useState<{
    jobId: string;
    amount: number;
  } | null>(null);

  const filtered =
    typeFilter === "ALL"
      ? COMMISSION_JOBS
      : COMMISSION_JOBS.filter((j) => j.type === typeFilter);
  const intraMhJobs = COMMISSION_JOBS.filter((j) => j.state === "Intra-state");
  const interKaJobs = COMMISSION_JOBS.filter((j) => j.state === "Inter-state");
  const intraCgst = intraMhJobs.reduce((s, j) => s + j.cgst, 0);
  const intraSgst = intraMhJobs.reduce((s, j) => s + j.sgst, 0);
  const interIgst = interKaJobs.reduce((s, j) => s + j.igst, 0);
  const totalCgst = COMMISSION_JOBS.reduce((s, j) => s + j.cgst, 0);
  const totalSgst = COMMISSION_JOBS.reduce((s, j) => s + j.sgst, 0);
  const totalIgst = COMMISSION_JOBS.reduce((s, j) => s + j.igst, 0);
  const avgPerJob = TOTAL_COMMISSION / COMMISSION_JOBS.length;

  return (
    <div className="space-y-6">
      {/* Summary KPIs */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        data-ocid="financial.summary_stats"
      >
        <StatCard
          label="Total Commission MTD"
          value={formatINR(18_42_500)}
          sub="Avg 15.2% across all job types"
          accent
        />
        <StatCard
          label="Base Amount MTD"
          value={formatINR(1_22_83_333)}
          sub="30 completed jobs"
        />
        <StatCard
          label="Total GST Collected"
          value={formatINR(TOTAL_GST)}
          sub={`CGST+SGST: ${formatINR(totalCgst + totalSgst)} · IGST: ${formatINR(totalIgst)}`}
        />
        <StatCard
          label="Avg Commission / Job"
          value={formatINR(Math.round(avgPerJob))}
          sub="Based on current 30 jobs"
        />
      </div>

      {/* Commission Type Breakdown */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h3 className="font-display font-semibold text-sm text-foreground">
            Commission Type Breakdown — MTD
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Standard 15% · Emergency 18% · AMC 12%
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Job Type",
                  "Rate",
                  "# Jobs",
                  "Base Amount",
                  "Commission",
                  "GST on Commission",
                  "Net to Platform",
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
              {(["STANDARD", "EMERGENCY", "AMC"] as const).map((type) => {
                const s = COMMISSION_SUMMARY[type];
                const netGst = s.commission * 0.18;
                return (
                  <tr
                    key={type}
                    className="border-b border-border/50 hover:bg-muted/10 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px] font-mono font-semibold",
                          type === "STANDARD"
                            ? "border-blue-500/30 text-blue-400 bg-blue-500/10"
                            : type === "EMERGENCY"
                              ? "border-red-500/30 text-red-400 bg-red-500/10"
                              : "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
                        )}
                      >
                        {type}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-foreground">
                      {s.rate}%
                    </td>
                    <td className="px-4 py-3 font-mono text-foreground">
                      {s.jobs}
                    </td>
                    <td className="px-4 py-3 font-mono text-foreground">
                      {formatINR(s.base)}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-primary">
                      {formatINR(s.commission)}
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-400">
                      {formatINR(netGst)}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-emerald-400">
                      {formatINR(s.commission - netGst)}
                    </td>
                  </tr>
                );
              })}
              <tr className="border-t-2 border-border bg-muted/20">
                <td
                  colSpan={2}
                  className="px-4 py-3 font-display font-bold text-sm text-foreground"
                >
                  TOTAL
                </td>
                <td className="px-4 py-3 font-mono font-bold text-foreground">
                  {COMMISSION_JOBS.length}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-foreground">
                  {formatINR(TOTAL_BASE)}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-primary">
                  {formatINR(TOTAL_COMMISSION)}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-amber-400">
                  {formatINR(TOTAL_COMMISSION * 0.18)}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-emerald-400">
                  {formatINR(TOTAL_COMMISSION * 0.82)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* GST Calculation Diagrams */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-sm text-foreground">
          GST Calculation Flow Diagrams
        </h3>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          data-ocid="financial.gst_diagrams"
        >
          <GSTCalcDiagram type="intra" base={5200} />
          <GSTCalcDiagram type="inter" base={5200} />
        </div>
      </div>

      {/* Commission Calculator */}
      <CommissionCalculator />

      {/* GSTIN Block */}
      <div className="rounded-xl border border-border bg-card px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
            <Receipt className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Platform GSTIN
            </p>
            <p className="font-mono font-bold text-foreground text-sm mt-0.5">
              27AAACL5966A1ZP
            </p>
            <p className="text-xs text-muted-foreground">
              All India Elevators Company Pvt Ltd · Maharashtra · SAC: 998721
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2 text-xs"
            data-ocid="financial.gstr_download_button"
          >
            <Download className="h-3.5 w-3.5" /> GSTR-1
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 text-xs"
            data-ocid="financial.pdf_download_button"
          >
            <Download className="h-3.5 w-3.5" /> PDF Invoices
          </Button>
        </div>
      </div>

      {/* Commission Jobs Table */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              Commission Detail — {filtered.length} Jobs MTD
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Intra-state: CGST 9% + SGST 9% · Inter-state: IGST 18% · Puppeteer
              PDF generation
            </p>
          </div>
          <div
            className="flex items-center gap-2"
            data-ocid="financial.type_filter"
          >
            {(["ALL", "STANDARD", "EMERGENCY", "AMC"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                data-ocid={`financial.filter.${t.toLowerCase()}`}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  typeFilter === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[920px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {[
                  "Job ID",
                  "Type",
                  "Building",
                  "Client GSTIN",
                  "State",
                  "Base",
                  "Rate",
                  "Commission",
                  "CGST 9%",
                  "SGST 9%",
                  "IGST 18%",
                  "Total GST",
                  "Net Payout",
                  "Status",
                  "Pay",
                ].map((h) => (
                  <th
                    key={h}
                    className={cn(
                      "px-3 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap",
                      [
                        "Base",
                        "Rate",
                        "Commission",
                        "CGST 9%",
                        "SGST 9%",
                        "IGST 18%",
                        "Total GST",
                        "Net Payout",
                      ].includes(h)
                        ? "text-right"
                        : "text-left",
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((j, idx) => (
                <tr
                  key={j.jobId}
                  className="border-b border-border/50 last:border-0 hover:bg-muted/10 transition-colors"
                  data-ocid={`financial.job.${idx + 1}`}
                >
                  <td className="px-3 py-2.5 font-mono text-[10px] text-foreground font-semibold whitespace-nowrap">
                    {j.jobId}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] font-mono",
                        j.type === "STANDARD"
                          ? "border-blue-500/30 text-blue-400 bg-blue-500/10"
                          : j.type === "EMERGENCY"
                            ? "border-red-500/30 text-red-400 bg-red-500/10"
                            : "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
                      )}
                    >
                      {j.type}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground max-w-[100px]">
                    <span className="line-clamp-1">{j.building}</span>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-muted-foreground">
                    {j.clientGstin}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] font-mono",
                        j.state === "Intra-state"
                          ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                          : "border-blue-500/30 text-blue-400 bg-blue-500/10",
                      )}
                    >
                      {j.state === "Intra-state" ? "Intra" : "Inter"}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-foreground">
                    {formatINR(j.baseAmount)}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground">
                    {j.commissionRate}%
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right font-semibold text-primary">
                    {formatINR(j.commissionAmount)}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground">
                    {j.cgst > 0 ? formatINR(j.cgst) : "—"}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground">
                    {j.sgst > 0 ? formatINR(j.sgst) : "—"}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-muted-foreground">
                    {j.igst > 0 ? formatINR(j.igst) : "—"}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-foreground">
                    {formatINR(j.gstAmount)}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[10px] text-right text-emerald-400 font-semibold">
                    {formatINR(j.netPayout)}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] font-mono",
                        j.status === "PAID"
                          ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                          : j.status === "PROCESSING"
                            ? "border-amber-500/30 text-amber-400 bg-amber-500/10"
                            : "border-border text-muted-foreground",
                      )}
                    >
                      {j.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    {j.status === "PENDING" || j.status === "PROCESSING" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 text-[10px] px-2 gap-1 border-primary/30 text-primary"
                        onClick={() =>
                          setPaymentModal({
                            jobId: j.jobId,
                            amount: j.baseAmount + j.gstAmount,
                          })
                        }
                        data-ocid={`financial.pay_button.${idx + 1}`}
                      >
                        <CreditCard className="h-3 w-3" /> Pay
                      </Button>
                    ) : (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        —
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-border bg-muted/20">
                <td
                  colSpan={5}
                  className="px-3 py-3 font-display font-bold text-sm text-foreground"
                >
                  TOTAL ({filtered.length} jobs)
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-foreground">
                  {formatINR(filtered.reduce((s, j) => s + j.baseAmount, 0))}
                </td>
                <td className="px-3 py-3 font-mono text-xs text-right text-muted-foreground">
                  avg{" "}
                  {(
                    (filtered.reduce((s, j) => s + j.commissionAmount, 0) /
                      filtered.reduce((s, j) => s + j.baseAmount, 0)) *
                    100
                  ).toFixed(1)}
                  %
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-primary">
                  {formatINR(
                    filtered.reduce((s, j) => s + j.commissionAmount, 0),
                  )}
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-foreground">
                  {formatINR(filtered.reduce((s, j) => s + j.cgst, 0))}
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-foreground">
                  {formatINR(filtered.reduce((s, j) => s + j.sgst, 0))}
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-foreground">
                  {formatINR(filtered.reduce((s, j) => s + j.igst, 0))}
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-primary">
                  {formatINR(filtered.reduce((s, j) => s + j.gstAmount, 0))}
                </td>
                <td className="px-3 py-3 font-mono font-bold text-sm text-right text-emerald-400">
                  {formatINR(filtered.reduce((s, j) => s + j.netPayout, 0))}
                </td>
                <td className="px-3 py-3" />
                <td className="px-3 py-3" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* GST Breakdown + Revenue Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* GST breakdown */}
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="border-b border-border bg-muted/30 px-4 py-3">
            <h3 className="font-display font-semibold text-sm text-foreground">
              GST Breakdown — Razorpay + GST Portal
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Maharashtra→Maharashtra (Intra) · Maharashtra→Karnataka (Inter)
            </p>
          </div>
          <div className="p-4 space-y-4" data-ocid="financial.gst_breakdown">
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-sm text-emerald-300">
                  Intra-state (MH→MH)
                </p>
                <Badge
                  variant="outline"
                  className="border-emerald-500/30 text-emerald-400 text-[9px] font-mono"
                >
                  {intraMhJobs.length} jobs
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <p className="text-muted-foreground">CGST @ 9%</p>
                  <p className="font-mono font-bold text-foreground mt-0.5">
                    {formatINR(intraCgst)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">SGST @ 9%</p>
                  <p className="font-mono font-bold text-foreground mt-0.5">
                    {formatINR(intraSgst)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total</p>
                  <p className="font-mono font-bold text-emerald-400 mt-0.5">
                    {formatINR(intraCgst + intraSgst)}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-sm text-blue-300">
                  Inter-state (MH→KA)
                </p>
                <Badge
                  variant="outline"
                  className="border-blue-500/30 text-blue-400 text-[9px] font-mono"
                >
                  {interKaJobs.length} jobs
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <p className="text-muted-foreground">CGST</p>
                  <p className="font-mono font-bold text-muted-foreground mt-0.5">
                    —
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">SGST</p>
                  <p className="font-mono font-bold text-muted-foreground mt-0.5">
                    —
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">IGST @ 18%</p>
                  <p className="font-mono font-bold text-blue-400 mt-0.5">
                    {formatINR(interIgst)}
                  </p>
                </div>
              </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm">
                Grand Total GST
              </span>
              <span className="font-mono font-bold text-xl text-primary">
                {formatINR(TOTAL_GST)}
              </span>
            </div>
            <div className="rounded-lg border border-border p-3 grid grid-cols-3 gap-3 text-xs">
              <div>
                <p className="text-muted-foreground">Net Tech Payouts</p>
                <p className="font-mono font-bold text-foreground mt-0.5">
                  {formatINR(TOTAL_PAYOUT)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Platform Revenue</p>
                <p className="font-mono font-bold text-primary mt-0.5">
                  {formatINR(TOTAL_COMMISSION)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">GST to Govt</p>
                <p className="font-mono font-bold text-amber-400 mt-0.5">
                  {formatINR(TOTAL_GST)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue chart */}
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="border-b border-border bg-muted/30 px-4 py-3 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground">
                Daily Revenue by Job Type — Apr 2025
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                30-day revenue area chart · INR totals
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm inline-block bg-blue-500/70" />
                Standard
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm inline-block bg-red-500/60" />
                Emergency
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm inline-block bg-emerald-500/60" />
                AMC
              </span>
            </div>
          </div>
          <div className="p-4" data-ocid="financial.revenue_chart">
            <div className="flex items-end gap-1 h-44">
              {REVENUE_DATA.map((d, i) => {
                const total = d.standard + d.emergency + d.amc;
                const totalH = (total / MAX_REV) * 100;
                const isLatest = i === REVENUE_DATA.length - 1;
                return (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-1 h-full"
                  >
                    <div className="flex-1 w-full flex flex-col justify-end">
                      {isLatest && (
                        <span className="font-mono text-[9px] text-primary font-semibold text-center block mb-0.5">
                          {(total / 1000).toFixed(0)}K
                        </span>
                      )}
                      <div
                        className="relative w-full rounded-t-sm overflow-hidden"
                        style={{ height: `${totalH}%` }}
                      >
                        <div
                          className="absolute bottom-0 w-full"
                          style={{
                            height: `${(d.amc / total) * 100}%`,
                            background: "oklch(0.65 0.18 145 / 0.6)",
                          }}
                        />
                        <div
                          className="absolute bottom-0 w-full"
                          style={{
                            height: `${((d.emergency + d.amc) / total) * 100}%`,
                            background: "oklch(0.55 0.22 25 / 0.55)",
                            zIndex: -1,
                          }}
                        />
                        <div
                          className={cn(
                            "w-full h-full",
                            isLatest ? "bg-blue-500/70" : "bg-blue-500/40",
                          )}
                        />
                      </div>
                    </div>
                    <span
                      className={cn(
                        "font-body text-[9px] rotate-45 origin-left",
                        isLatest
                          ? "text-primary font-semibold"
                          : "text-muted-foreground",
                      )}
                    >
                      {d.day.split(" ")[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="border-t border-border bg-muted/20 px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-muted-foreground flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              MTD Revenue:{" "}
              <strong className="text-foreground ml-1">
                {formatINR(
                  REVENUE_DATA.reduce(
                    (s, d) => s + d.standard + d.emergency + d.amc,
                    0,
                  ),
                )}
              </strong>
            </span>
            <span className="text-muted-foreground">
              MTD Commission:{" "}
              <strong className="text-primary">
                {formatINR(TOTAL_COMMISSION)}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Stripe Payment Modal */}
      {paymentModal && (
        <StripePaymentModal
          jobId={BigInt(0)} // Use 0 as demo jobId — in production: resolve from job registry
          amountInPaise={BigInt(Math.round(paymentModal.amount * 100))}
          jobIdStr={paymentModal.jobId}
          onClose={() => setPaymentModal(null)}
        />
      )}
    </div>
  );
}
