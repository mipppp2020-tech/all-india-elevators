import { Skeleton } from "@/components/ui/skeleton";
import { useHandover } from "@/hooks/aiec/useAiecData";
import { useTranslation } from "react-i18next";

export default function HandoverPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useHandover();

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-md space-y-aiec-12 p-aiec-24">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-24 w-full rounded-aiec-card" />
      </div>
    );
  }

  const allSigned = data.signatures.every((s) => s.signed);

  return (
    <div className="mx-auto flex max-w-md flex-col gap-aiec-16 p-aiec-24">
      <header>
        <h1 className="font-aiec-serif text-title-l font-bold text-foreground">
          {t("customer.handoverTitle")}
        </h1>
        <p className="mt-1 text-caption text-muted-foreground">
          {t("customer.handoverSubtitle")}
        </p>
      </header>

      <section>
        <h2 className="text-caption font-semibold text-foreground">
          {t("customer.trialRuns")}
        </h2>
        <div className="mt-aiec-8 flex gap-1">
          {Array.from({ length: data.trialRunsTotal }, (_, i) => (
            <div
              key={`run-${i + 1}`}
              className={
                i < data.trialRunsDone
                  ? "h-7 flex-1 rounded-md bg-aiec-accent-2"
                  : "h-7 flex-1 rounded-md bg-muted"
              }
            />
          ))}
        </div>
        <p className="mt-aiec-8 text-micro text-muted-foreground">
          {t("customer.trialRunsNote", {
            done: data.trialRunsDone,
            total: data.trialRunsTotal,
          })}
        </p>
      </section>

      <section className="rounded-aiec-card border border-border bg-card p-aiec-16">
        <p className="text-caption font-semibold text-foreground">
          {t("customer.rateLift")}
        </p>
        <p className="mt-1.5 text-title" aria-hidden>
          ★★★★★
        </p>
        <p className="mt-aiec-12 text-caption font-semibold text-foreground">
          {t("customer.rateTechnician")}
        </p>
        <p className="mt-1.5 text-title" aria-hidden>
          ★★★★☆
        </p>
      </section>

      <section>
        <h2 className="text-caption font-semibold text-foreground">
          {t("customer.signaturesTitle")}
        </h2>
        <div className="mt-aiec-8 flex flex-col gap-aiec-8">
          {data.signatures.map((s) => (
            <div
              key={s.party}
              className={
                s.signed
                  ? "flex items-center justify-between rounded-aiec-card border border-lifecycle-complete bg-card px-aiec-16 py-aiec-8"
                  : "flex items-center justify-between rounded-aiec-card border border-aiec-accent bg-muted px-aiec-16 py-aiec-8"
              }
            >
              <span className="text-caption text-foreground">{s.party}</span>
              <span
                className={
                  s.signed
                    ? "text-caption font-semibold text-lifecycle-complete"
                    : "text-caption font-semibold text-aiec-accent"
                }
              >
                {s.signed ? `✓ ${t("customer.signed")}` : t("customer.waiting")}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-aiec-card bg-foreground p-aiec-16 text-background">
        <p className="text-caption font-semibold">{t("customer.gate5Title")}</p>
        <p className="mt-1.5 aiec-tabular-nums text-title font-extrabold">
          {data.finalAmount}
        </p>
        <p className="mt-1.5 text-micro opacity-75">
          {t("customer.gate5Note")}
        </p>
      </section>

      {!allSigned && (
        <p className="text-center text-micro text-muted-foreground">
          {t("customer.waiting")}:{" "}
          {data.signatures.find((s) => !s.signed)?.party}
        </p>
      )}
    </div>
  );
}
