import { cn } from "@/lib/utils";

/**
 * Law VI: money is never a bare number. Every element states amount,
 * state, cause and consequence. `MoneyFeedback` is the event (lands
 * within 3s of the act); `MoneyMeter` is the persistent strip.
 * Source: 01_AIEC_UX_Architecture.md §3.9.
 */
export function MoneyFeedback({
  amount,
  state,
  cause,
  consequence,
  className,
}: {
  amount: string;
  state: "Pending" | "Cleared" | "Held" | "Deducted";
  cause: string;
  consequence: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-aiec-card border border-border bg-card p-aiec-16",
        className,
      )}
    >
      <p className="aiec-tabular-nums text-field-title font-extrabold sm:text-title">
        {amount}
      </p>
      <p className="text-field-body text-muted-foreground sm:text-body">
        added to {state}
      </p>
      <p className="mt-1 text-field-caption text-muted-foreground sm:text-caption">
        {cause}
      </p>
      <p className="text-field-caption text-muted-foreground sm:text-caption">
        {consequence}
      </p>
    </div>
  );
}

export function MoneyMeter({
  today,
  week,
  pending,
  cleared,
  nextThresholdNote,
  className,
}: {
  today: string;
  week: string;
  pending: string;
  cleared: string;
  nextThresholdNote?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-aiec-16 border-y border-border bg-card px-aiec-16 py-aiec-8",
        className,
      )}
    >
      <div>
        <p className="text-field-caption text-muted-foreground sm:text-micro">
          TODAY
        </p>
        <p className="aiec-tabular-nums text-field-body font-bold sm:text-body">
          {today}
        </p>
      </div>
      <div>
        <p className="text-field-caption text-muted-foreground sm:text-micro">
          WEEK
        </p>
        <p className="aiec-tabular-nums text-field-body font-bold sm:text-body">
          {week}
        </p>
      </div>
      <div className="text-right">
        <p className="text-field-caption text-muted-foreground sm:text-micro">
          PENDING <span className="aiec-tabular-nums">{pending}</span> · CLEARED{" "}
          <span className="aiec-tabular-nums">{cleared}</span>
        </p>
        {nextThresholdNote && (
          <p className="text-field-caption text-muted-foreground sm:text-micro">
            {nextThresholdNote}
          </p>
        )}
      </div>
    </div>
  );
}
