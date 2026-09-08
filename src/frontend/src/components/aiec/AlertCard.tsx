import { cn } from "@/lib/utils";

/**
 * The Admin's working unit. Fixed four-block order, always: what happened,
 * what the AI already did, the evidence, the decision. A 90-second median
 * is impossible if the layout moves between alert types.
 * Source: 01_AIEC_UX_Architecture.md §3.17.
 */
export interface AlertCardProps {
  priority: "P0" | "P1" | "P2" | "P3" | "P4";
  title: string;
  locationLabel: string;
  whatHappened: string;
  whatAiDid: string;
  evidenceThumbs?: number;
  decisions: { label: string; onClick: () => void; primary?: boolean }[];
  className?: string;
}

const PRIORITY_TONE: Record<AlertCardProps["priority"], string> = {
  P0: "border-lifecycle-blocked",
  P1: "border-lifecycle-blocked",
  P2: "border-lifecycle-installing",
  P3: "border-border",
  P4: "border-border",
};

export function AlertCard({
  priority,
  title,
  locationLabel,
  whatHappened,
  whatAiDid,
  evidenceThumbs = 0,
  decisions,
  className,
}: AlertCardProps) {
  return (
    <div
      className={cn(
        "rounded-aiec-card border bg-card p-aiec-16",
        PRIORITY_TONE[priority],
        className,
      )}
    >
      <p className="text-caption font-extrabold text-lifecycle-blocked">
        {priority === "P0" ? "🚨" : "🔴"} {priority} &nbsp;{title}
      </p>
      <p className="mt-0.5 text-caption text-muted-foreground">
        {locationLabel}
      </p>

      <p className="mt-aiec-8 text-micro font-semibold uppercase text-muted-foreground">
        What happened
      </p>
      <p className="text-caption text-foreground">{whatHappened}</p>

      <p className="mt-aiec-8 text-micro font-semibold uppercase text-muted-foreground">
        What AI did
      </p>
      <p className="text-caption text-foreground">{whatAiDid}</p>

      {evidenceThumbs > 0 && (
        <>
          <p className="mt-aiec-8 text-micro font-semibold uppercase text-muted-foreground">
            Evidence
          </p>
          <div className="mt-1 flex gap-1.5">
            {Array.from(
              { length: evidenceThumbs },
              (_, i) => `${title}-thumb-${i}`,
            ).map((thumbKey) => (
              <div
                key={thumbKey}
                className="h-14 flex-1 rounded-md border border-border bg-background"
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-aiec-12 flex gap-aiec-8">
        {decisions.map((d) => (
          <button
            key={d.label}
            type="button"
            onClick={d.onClick}
            className={cn(
              "flex-1 rounded-md py-2 text-micro font-semibold",
              d.primary
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-transparent text-foreground",
            )}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
