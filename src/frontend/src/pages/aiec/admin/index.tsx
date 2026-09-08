import { AlertCard, LanguageSwitch, LifecyclePin } from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminAlerts,
  useAdminMapPins,
  useResolveAlert,
} from "@/hooks/aiec/useAiecData";
import { useTranslation } from "react-i18next";

export default function AdminApp() {
  const { t } = useTranslation();
  const { data: alerts, isLoading } = useAdminAlerts();
  const { data: pins } = useAdminMapPins();
  const resolveAlert = useResolveAlert();

  return (
    <div className="flex min-h-screen">
      <div className="flex-[1.3] bg-background p-aiec-16">
        <div className="flex items-center justify-between">
          <p className="text-caption text-muted-foreground">
            {t("admin.mapCalm", { count: alerts?.length ?? 0 })}
          </p>
          <LanguageSwitch />
        </div>
        <div className="mt-aiec-16 flex flex-wrap gap-aiec-16 rounded-aiec-sheet border border-border bg-card p-aiec-24">
          {(pins ?? []).map((p) => (
            <LifecyclePin key={p.id} state={p.lifecycle} size={28} />
          ))}
        </div>
      </div>

      <div className="flex-1 border-l border-border bg-background p-aiec-16">
        <div className="flex items-center justify-between">
          <h1 className="text-body font-semibold text-foreground">
            {t("admin.alertQueue")}
          </h1>
          <span className="text-caption text-muted-foreground">
            {t("admin.medianTarget", { value: "71s", target: "90s" })}
          </span>
        </div>

        <div className="mt-aiec-16 flex flex-col gap-aiec-12">
          {isLoading && (
            <>
              <Skeleton className="h-40 w-full rounded-aiec-card" />
              <Skeleton className="h-40 w-full rounded-aiec-card" />
            </>
          )}
          {(alerts ?? []).map((alert) => (
            <AlertCard
              key={alert.id}
              priority={alert.priority}
              title={alert.title}
              locationLabel={alert.locationLabel}
              whatHappened={alert.whatHappened}
              whatAiDid={alert.whatAiDid}
              evidenceThumbs={alert.evidenceThumbs}
              decisions={
                alert.priority === "P0"
                  ? [
                      {
                        label: t("admin.confirmTamper"),
                        onClick: () =>
                          resolveAlert.mutate({
                            id: alert.id,
                            decision: "confirm",
                          }),
                        primary: true,
                      },
                      {
                        label: t("admin.falseAlarm"),
                        onClick: () =>
                          resolveAlert.mutate({
                            id: alert.id,
                            decision: "false-alarm",
                          }),
                      },
                    ]
                  : [
                      {
                        label: t("admin.uphold"),
                        onClick: () =>
                          resolveAlert.mutate({
                            id: alert.id,
                            decision: "uphold",
                          }),
                      },
                      {
                        label: t("admin.overturnPay"),
                        onClick: () =>
                          resolveAlert.mutate({
                            id: alert.id,
                            decision: "overturn",
                          }),
                        primary: true,
                      },
                      {
                        label: t("admin.callTechnician"),
                        onClick: () =>
                          resolveAlert.mutate({
                            id: alert.id,
                            decision: "call",
                          }),
                      },
                    ]
              }
            />
          ))}
          {!isLoading && (alerts ?? []).length === 0 && (
            <p className="text-caption text-muted-foreground">
              {t("common.empty")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
