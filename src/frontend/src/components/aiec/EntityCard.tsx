import { cn } from "@/lib/utils";
import { CustodyLine, type CustodyLineProps } from "./CustodyLine";
import { LifecyclePin, type LifecycleState } from "./LifecyclePin";

/**
 * One card structure for LEAD/LIFT/CONT/TECH/JOB/CUST. Fixed internal
 * order so recognition is instant regardless of type. Same component,
 * every container (map bottom sheet, side panel, search result).
 * Source: 01_AIEC_UX_Architecture.md §3.10.
 */
export function EntityCard({
  id,
  type,
  lifecycleState,
  progressPct,
  moneyLine,
  custody,
  onOpenWorkflow,
  className,
}: {
  id: string;
  type: string;
  lifecycleState: LifecycleState;
  progressPct?: number;
  moneyLine?: string;
  custody?: CustodyLineProps;
  onOpenWorkflow?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-aiec-card border border-border bg-card p-aiec-16",
        className,
      )}
    >
      <div className="flex items-center gap-aiec-8">
        <LifecyclePin state={lifecycleState} progress={progressPct} size={22} />
        <span className="aiec-tabular-nums text-caption font-semibold text-foreground">
          {id}
        </span>
        <span className="text-caption text-muted-foreground">· {type}</span>
      </div>

      {progressPct !== undefined && (
        <div className="mt-aiec-8 h-1 rounded-full bg-muted">
          <div
            className="h-1 rounded-full bg-primary transition-[width]"
            style={{
              width: `${progressPct}%`,
              transitionDuration: "var(--aiec-motion-progress)",
            }}
          />
        </div>
      )}

      {moneyLine && (
        <p className="mt-aiec-8 aiec-tabular-nums text-caption text-muted-foreground">
          {moneyLine}
        </p>
      )}

      {custody && <CustodyLine {...custody} className="mt-aiec-8" />}

      {onOpenWorkflow && (
        <button
          type="button"
          onClick={onOpenWorkflow}
          className="mt-aiec-12 w-full rounded-md border border-border py-2 text-caption font-semibold text-foreground"
        >
          Open workflow
        </button>
      )}
    </div>
  );
}
