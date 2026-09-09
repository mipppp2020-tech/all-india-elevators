import { cn } from "@/lib/utils";
import { CustodyLine, type CustodyLineProps } from "./CustodyLine";

/**
 * Thin, quiet, three bands: on track (no colour), at risk (75% of window,
 * amber), breached (red). Always paired with a CustodyLine — an SLA with
 * no owner is a complaint, not a signal.
 * Source: 01_AIEC_UX_Architecture.md §3.18.
 */
export function SLAIndicator({
  pct,
  custody,
  className,
}: {
  /** 0-100+ of the SLA window elapsed */
  pct: number;
  custody: Omit<CustodyLineProps, "slaState">;
  className?: string;
}) {
  const slaState = pct >= 100 ? "breached" : pct >= 75 ? "atRisk" : "normal";
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="h-1 rounded-full bg-muted">
        <div
          className={cn(
            "h-1 rounded-full transition-[width]",
            slaState === "normal" && "bg-muted-foreground/40",
            slaState === "atRisk" && "bg-lifecycle-installing",
            slaState === "breached" && "bg-lifecycle-blocked",
          )}
          style={{
            width: `${Math.min(100, pct)}%`,
            transitionDuration: "var(--aiec-motion-progress)",
          }}
        />
      </div>
      <CustodyLine {...custody} slaState={slaState} />
    </div>
  );
}
