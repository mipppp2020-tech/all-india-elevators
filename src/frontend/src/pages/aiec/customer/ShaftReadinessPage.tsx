import { Skeleton } from "@/components/ui/skeleton";
import { useShaftReadiness } from "@/hooks/aiec/useAiecData";
import { useTranslation } from "react-i18next";

export default function ShaftReadinessPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useShaftReadiness();

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-md space-y-aiec-12 p-aiec-24">
        <Skeleton className="h-6 w-40" />
        {[1, 2, 3].map((k) => (
          <Skeleton key={k} className="h-16 w-full rounded-aiec-card" />
        ))}
      </div>
    );
  }

  const done = data.items.filter((i) => i.done).length;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-aiec-16 p-aiec-24">
      <header>
        <h1 className="font-aiec-serif text-title-l font-bold text-foreground">
          {t("customer.shaftReadinessTitle")}
        </h1>
        <p className="mt-1 text-caption text-muted-foreground">
          {t("customer.shaftProgress", {
            done,
            total: data.items.length,
            date: data.dueDate,
            days: data.daysLeft,
          })}
        </p>
        <div className="mt-aiec-8 h-2 rounded-full bg-muted">
          <div
            className="h-2 rounded-full bg-primary transition-[width]"
            style={{
              width: `${(done / data.items.length) * 100}%`,
              transitionDuration: "var(--aiec-motion-progress)",
            }}
          />
        </div>
      </header>

      <ul className="flex flex-col gap-aiec-8">
        {data.items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-aiec-12 rounded-aiec-card border border-border bg-card p-aiec-12"
          >
            <span
              className={
                item.done
                  ? "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lifecycle-complete text-caption font-bold text-white"
                  : "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-bold text-muted-foreground"
              }
            >
              {item.done ? "✓" : item.id}
            </span>
            <div className="flex-1">
              <p className="text-caption font-semibold text-foreground">
                {item.name}
              </p>
              <p className="text-micro text-muted-foreground">{item.sub}</p>
            </div>
            {!item.done && <span aria-hidden>📷</span>}
          </li>
        ))}
      </ul>

      <div className="rounded-aiec-card border border-border bg-card p-aiec-16">
        <p className="text-caption font-semibold text-foreground">
          {t("customer.delegateTitle")}
        </p>
        <p className="mt-1 text-micro text-muted-foreground">
          {t("customer.delegateBody")}
        </p>
        <button
          type="button"
          className="mt-aiec-12 w-full rounded-full bg-muted py-2.5 text-caption font-semibold text-foreground"
        >
          {t("customer.delegateCta")}
        </button>
      </div>

      <p className="text-center text-micro text-muted-foreground">
        {t("customer.shaftSlaNote")}
      </p>
    </div>
  );
}
