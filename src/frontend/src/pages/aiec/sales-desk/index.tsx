import { LanguageSwitch } from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useSalesDeskDeal, useSendCounter } from "@/hooks/aiec/useAiecData";
import { formatRupees } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

/**
 * Sales Desk — bot-escalated negotiation, desk role. Command theme, light
 * variant: no accent fill by design, hue reserved for the one thing that
 * earns it here (the hard margin wall). The 20% floor is a real, sourced
 * constraint (NN2, feature-specs/13-pricing-and-margin-floor.md) but real
 * enforcement is server-side only — this slider's `min` makes the floor
 * un-draggable in the UI, matching spec 13's "never a field the operator
 * can type past," not a substitute for `assertMarginFloor`.
 * Source: 01_AIEC_UX_Architecture.md Part 2; SalesDesk.dc.html canvas artboard.
 */
export default function SalesDeskApp() {
  const { t } = useTranslation();
  const { data: deal, isLoading } = useSalesDeskDeal();
  const sendCounter = useSendCounter();
  const [offer, setOffer] = useState<number | null>(null);
  const [sentAmount, setSentAmount] = useState<string | null>(null);

  useEffect(() => {
    if (deal) setOffer(deal.currentOffer);
  }, [deal]);

  if (isLoading || !deal || offer === null) {
    return (
      <div className="flex min-h-screen flex-col gap-aiec-16 bg-background p-aiec-24 md:flex-row">
        <Skeleton className="h-64 w-full md:w-[420px]" />
        <Skeleton className="h-64 flex-1" />
      </div>
    );
  }

  // Back-solved from the sourced 20% floor (marginWallPrice is defined as the
  // price at which margin == 20%, i.e. cost == 0.8 * that price), not an
  // invented pricing formula — the real cost ladder lives server-side
  // (services/pricing/cost-ladder.ts per spec 13).
  const costBasis = deal.marginWallPrice * 0.8;
  const marginPct = Math.round(((offer - costBasis) / offer) * 100);
  const range = deal.listPrice - deal.marginWallPrice;
  const botFloorPct = ((deal.botFloor - deal.marginWallPrice) / range) * 100;

  const handleSend = () => {
    sendCounter.mutate(
      { offer },
      {
        onSuccess: () => {
          setSentAmount(formatRupees(offer));
          setTimeout(() => setSentAmount(null), 2500);
        },
      },
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <aside className="flex flex-col gap-aiec-16 border-border border-b bg-card p-aiec-24 md:w-[420px] md:border-r md:border-b-0">
        <p className="text-caption text-muted-foreground">
          {deal.escalatedNote} · {deal.leadId} · {deal.customerName}
        </p>
        <p className="text-body font-bold text-foreground">
          “{deal.customerMessage}”
        </p>

        <div className="rounded-aiec-card bg-muted p-aiec-16">
          <p className="text-micro font-semibold text-muted-foreground">
            {t("salesDesk.marginPosition")}
          </p>
          <div className="relative mt-aiec-12 px-1">
            <div
              className="-left-1 absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded-full bg-destructive"
              aria-hidden
            />
            <div
              className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-foreground/40"
              style={{ left: `${botFloorPct}%` }}
              aria-hidden
            />
            <Slider
              min={deal.marginWallPrice}
              max={deal.listPrice}
              step={5_000}
              value={[offer]}
              onValueChange={([v]) => setOffer(v)}
              aria-label={t("salesDesk.marginPosition")}
              className="[&_[data-slot=slider-range]]:bg-foreground/70"
            />
          </div>
          <div className="mt-aiec-8 flex justify-between text-micro text-muted-foreground">
            <span>
              {t("salesDesk.listLabel", {
                amount: formatRupees(deal.listPrice),
              })}
            </span>
            <span>
              {t("salesDesk.botFloorLabel", {
                amount: formatRupees(deal.botFloor),
              })}
            </span>
            <span className="text-destructive">
              {t("salesDesk.wallLabel", {
                amount: formatRupees(deal.marginWallPrice),
              })}
            </span>
          </div>
          <p className="mt-aiec-8 text-body font-bold text-foreground">
            {t("salesDesk.currentOffer", {
              amount: formatRupees(offer),
              pct: marginPct,
            })}
          </p>
        </div>

        <p className="text-caption text-muted-foreground">
          <span className="font-semibold text-foreground">
            {t("salesDesk.aiRecommended")}
          </span>{" "}
          {deal.aiRecommendation}
        </p>

        {sentAmount ? (
          <output className="rounded-md bg-secondary px-aiec-12 py-aiec-8 text-center text-caption font-semibold text-secondary-foreground">
            {t("salesDesk.counterSent", { amount: sentAmount })}
          </output>
        ) : (
          <button
            type="button"
            onClick={handleSend}
            disabled={sendCounter.isPending}
            className="rounded-md bg-primary py-aiec-12 text-caption font-bold text-primary-foreground disabled:opacity-60"
          >
            {t("salesDesk.sendCounter")}
          </button>
        )}
        <p className="text-micro text-muted-foreground">
          {t("salesDesk.wallNote")}
        </p>
      </aside>

      <section className="flex flex-1 flex-col gap-aiec-12 p-aiec-24">
        <div className="flex items-center justify-between">
          <p className="text-body font-bold text-foreground">
            {t("salesDesk.transcriptTitle")}
          </p>
          <LanguageSwitch />
        </div>
        <div className="rounded-aiec-card border border-border bg-card p-aiec-12 text-caption text-muted-foreground">
          {deal.transcriptSummary}
        </div>
        <div className="flex flex-wrap gap-aiec-8">
          {deal.quoteHistory.map((q) => (
            <div
              key={q.id}
              className="flex-1 rounded-aiec-card border border-border bg-card p-aiec-8 text-micro text-foreground"
            >
              {q.id} {formatRupees(q.amount)}
            </div>
          ))}
        </div>
        <div className="mt-auto rounded-aiec-card bg-foreground p-aiec-16 text-background">
          <p className="text-micro text-background/60">
            {t("salesDesk.pipelineNote")}
          </p>
        </div>
      </section>
    </div>
  );
}
