import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

/**
 * Law VIII: offline is a posture, not a failure. Neutral, never red;
 * queue depth, not failure. "Error" never appears for a shaft with no
 * signal. Source: 01_AIEC_UX_Architecture.md §3.16.
 */
export function OfflineQueue({
  count,
  syncing,
  syncedOfMessage,
  className,
}: {
  count: number;
  syncing?: boolean;
  /** e.g. "3 of 3 synced · ₹4,200 cleared" shown during the one expressive
   * reconnection sweep animation Slate allows. */
  syncedOfMessage?: string;
  className?: string;
}) {
  const { t } = useTranslation();

  if (syncing && syncedOfMessage) {
    return (
      <div
        className={cn(
          "rounded-aiec-card border border-border bg-muted px-aiec-16 py-aiec-12 text-field-caption text-foreground sm:text-caption",
          className,
        )}
      >
        {syncedOfMessage}
      </div>
    );
  }

  if (count === 0) return null;

  return (
    <div
      className={cn(
        "rounded-aiec-card border border-border bg-muted px-aiec-16 py-aiec-12",
        className,
      )}
    >
      <p className="text-field-body font-semibold sm:text-body">
        {t("common.offlineQueue", { count })}
      </p>
      <p className="text-field-caption text-muted-foreground sm:text-caption">
        {t("common.offlineBody")}
      </p>
    </div>
  );
}
