import { LanguageSwitch, LifecyclePin } from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCaptureLead,
  useRiderMap,
  useRiderSummary,
} from "@/hooks/aiec/useAiecData";
import { cn } from "@/lib/utils";
import { Camera, MapPin, MoreHorizontal, Users, Wallet } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

/**
 * Rider — lead capture, field role. Sunlight theme, AAA contrast, no
 * `micro` text size (Law 7 field floor). One job on screen: find a lift,
 * capture the lead, see the money land.
 * Source: 01_AIEC_UX_Architecture.md Part 2; Rider.dc.html canvas artboard.
 */
const NAV_ITEMS = [
  { id: "map", labelKey: "rider.navMap", Icon: MapPin },
  { id: "leads", labelKey: "rider.navLeads", Icon: Users },
  { id: "earnings", labelKey: "rider.navEarnings", Icon: Wallet },
  { id: "more", labelKey: "rider.navMore", Icon: MoreHorizontal },
] as const;

export default function RiderApp() {
  const { t } = useTranslation();
  const { data: summary, isLoading: summaryLoading } = useRiderSummary();
  const { data: map, isLoading: mapLoading } = useRiderMap();
  const captureLead = useCaptureLead();
  const [nav, setNav] = useState<(typeof NAV_ITEMS)[number]["id"]>("map");
  const [justCapturedAmount, setJustCapturedAmount] = useState<string | null>(
    null,
  );

  const handleCapture = () => {
    setJustCapturedAmount(null);
    captureLead.mutate(undefined, {
      onSuccess: () => {
        setJustCapturedAmount(summary?.perLeadAmount ?? "");
        setTimeout(() => setJustCapturedAmount(null), 2500);
      },
    });
  };

  if (summaryLoading || mapLoading || !summary || !map) {
    return (
      <div className="flex min-h-screen flex-col gap-aiec-12 bg-background p-aiec-16">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="flex-1 w-full rounded-aiec-card" />
        <Skeleton className="h-16 w-full rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between bg-foreground px-aiec-16 py-aiec-16 text-background">
        <div>
          <p className="text-field-caption font-semibold uppercase tracking-wide text-background/60 sm:text-micro">
            {t("rider.today")}
          </p>
          <p className="text-field-title font-extrabold sm:text-title">
            {summary.todayEarnings}{" "}
            <span className="text-field-caption font-normal text-background/60 sm:text-caption">
              · {t("rider.leadsCount", { count: summary.leadsToday })}
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-field-caption font-semibold uppercase tracking-wide text-background/60 sm:text-micro">
            {t("rider.distance")}
          </p>
          <p className="text-field-body font-semibold sm:text-body">
            {summary.distanceKm}
          </p>
        </div>
      </header>

      <div className="relative min-h-[280px] flex-1 overflow-hidden bg-muted">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          role="presentation"
        >
          <title>Nearby lead activity</title>
          <path
            d="M0 68 Q30 61 51 71 T100 64"
            className="stroke-border"
            strokeWidth="4.5"
            fill="none"
          />
          <path
            d="M0 32 Q41 39 61 29 T100 36"
            className="stroke-border"
            strokeWidth="3"
            fill="none"
          />
          {map.heatZones.map((h) => (
            <circle
              key={h.id}
              cx={h.xPct}
              cy={h.yPct}
              r={h.rPct}
              className="fill-primary"
              opacity={0.15}
            />
          ))}
        </svg>

        {map.pins.map((p) => (
          <div
            key={p.id}
            className="-translate-x-1/2 -translate-y-1/2 absolute drop-shadow-sm"
            style={{ left: `${p.xPct}%`, top: `${p.yPct}%` }}
          >
            <LifecyclePin state={p.lifecycle} size={22} />
          </div>
        ))}

        <div
          className="absolute"
          style={{ left: `${map.live.xPct}%`, top: `${map.live.yPct}%` }}
          aria-hidden
        >
          <span className="-translate-x-1/2 -translate-y-1/2 absolute inline-flex h-4 w-4 animate-pulse-live rounded-full bg-primary/40" />
          <span className="-translate-x-1/2 -translate-y-1/2 absolute h-2.5 w-2.5 rounded-full bg-primary" />
        </div>

        <div className="absolute top-aiec-12 left-aiec-12 rounded-full bg-card px-aiec-12 py-1.5 text-caption font-semibold text-foreground shadow-card">
          {summary.zoneLabel}
        </div>
        <LanguageSwitch className="absolute top-aiec-12 right-aiec-12" />
      </div>

      <div className="flex flex-col items-center gap-aiec-8 bg-background px-aiec-20 pt-aiec-16 pb-aiec-8">
        {justCapturedAmount && (
          <output className="text-field-caption font-semibold text-foreground sm:text-caption">
            {t("rider.captured", { amount: justCapturedAmount })}
          </output>
        )}
        <button
          type="button"
          onClick={handleCapture}
          disabled={captureLead.isPending}
          className="flex h-target-primary w-full items-center justify-center gap-aiec-8 rounded-full bg-primary text-field-title font-extrabold text-primary-foreground disabled:opacity-70 sm:text-title"
        >
          <Camera className="h-6 w-6" aria-hidden />
          {captureLead.isPending ? t("rider.capturing") : t("rider.captureCta")}
        </button>
        <p className="text-field-caption text-muted-foreground sm:text-caption">
          {t("rider.captureSubtitle", {
            amount: summary.perLeadAmount,
            seconds: summary.targetSeconds,
          })}
        </p>
      </div>

      <nav
        aria-label="Rider navigation"
        className="flex border-border border-t pt-aiec-8 pb-aiec-16"
      >
        {NAV_ITEMS.map(({ id, labelKey, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setNav(id)}
            aria-current={nav === id ? "page" : undefined}
            className={cn(
              "flex flex-1 flex-col items-center gap-1",
              nav === id ? "text-primary" : "text-muted-foreground",
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
            <span className="text-field-caption font-semibold sm:text-micro">
              {t(labelKey)}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
