import { EntityTimeline, ProgressRing } from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import { useCustomerJourney } from "@/hooks/aiec/useAiecData";
import { useTranslation } from "react-i18next";

export default function CustomerDashboard() {
  const { t } = useTranslation();
  const { data, isLoading } = useCustomerJourney();

  if (isLoading || !data) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-aiec-16 p-aiec-24">
        <Skeleton className="h-[180px] w-[180px] rounded-full" />
        <Skeleton className="h-6 w-48" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-aiec-24 p-aiec-24">
      <header className="flex items-center justify-between">
        <h1 className="font-aiec-serif text-title-l font-bold text-foreground">
          {t("common.appName")}
        </h1>
      </header>

      <div className="flex flex-col items-center gap-aiec-12">
        <ProgressRing
          pct={data.progressPct}
          stageLabel={t("customer.stageInstalling")}
        />
        <div className="text-center">
          <p className="text-body font-semibold text-foreground">
            {data.custodyLine}
          </p>
          <p className="mt-0.5 text-caption text-muted-foreground">
            {t("customer.nothingNeeded")}
          </p>
        </div>
        <span className="rounded-full bg-muted px-aiec-12 py-1 text-caption text-primary">
          {t("customer.stageLabel", { lift: data.liftId, site: data.site })}
        </span>
      </div>

      <section>
        <h2 className="mb-aiec-12 text-micro font-semibold uppercase tracking-wide text-muted-foreground">
          {t("customer.journeyTitle")}
        </h2>
        <EntityTimeline nodes={data.timeline} />
      </section>

      <p className="text-center text-micro text-muted-foreground">
        {t("customer.nocDisclosure")}
      </p>
    </div>
  );
}
