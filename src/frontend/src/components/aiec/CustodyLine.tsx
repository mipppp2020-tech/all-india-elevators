import { cn } from "@/lib/utils";

/**
 * Law II: no status without custody, requirement, clock, consequence.
 * Four lines, no button, no colour — quiet by design. Amber only at 75%
 * of the SLA window, red only at breach, and even then stays four lines.
 * Source: 01_AIEC_UX_Architecture.md §3.3.
 */
export interface CustodyLineProps {
  owner: string;
  requirement: string;
  clock: string;
  consequence: string;
  slaState?: "normal" | "atRisk" | "breached";
  className?: string;
}

export function CustodyLine({
  owner,
  requirement,
  clock,
  consequence,
  slaState = "normal",
  className,
}: CustodyLineProps) {
  return (
    <div
      className={cn(
        "space-y-0.5 border-l-2 pl-aiec-12 text-field-caption sm:text-caption",
        slaState === "normal" && "border-border text-muted-foreground",
        slaState === "atRisk" && "border-lifecycle-installing text-foreground",
        slaState === "breached" && "border-lifecycle-blocked text-foreground",
        className,
      )}
    >
      <p className="font-semibold text-foreground">Waiting on {owner}</p>
      <p>{requirement}</p>
      <p>{clock}</p>
      <p>{consequence}</p>
    </div>
  );
}
