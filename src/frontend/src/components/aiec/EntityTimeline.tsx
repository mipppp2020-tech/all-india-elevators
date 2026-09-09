import { cn } from "@/lib/utils";
import { CustodyLine } from "./CustodyLine";

/**
 * Six node states, distinguishable without colour. The current node is
 * always expanded; everything above collapses to one line; everything
 * below shows only its name and gate — progressive disclosure applied to
 * time, so a 24-step installation fits a 360px screen.
 * Source: 01_AIEC_UX_Architecture.md §3.11.
 */
export type TimelineNodeState =
  | "complete"
  | "current"
  | "upcoming"
  | "blocked"
  | "failed"
  | "escalated";

export interface TimelineNode {
  id: string;
  title: string;
  state: TimelineNodeState;
  timestamp?: string;
  gateNote?: string;
  custody?: {
    owner: string;
    requirement: string;
    clock: string;
    consequence: string;
  };
}

const MARK: Record<TimelineNodeState, string> = {
  complete: "●",
  current: "◉",
  upcoming: "○",
  blocked: "■",
  failed: "▨",
  escalated: "◎",
};

export function EntityTimeline({
  nodes,
  className,
}: { nodes: TimelineNode[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col gap-aiec-12", className)}>
      {nodes.map((node) => (
        <li key={node.id} className="flex gap-aiec-12">
          <span
            aria-hidden
            className={cn(
              "mt-0.5 shrink-0 text-body leading-none",
              node.state === "complete" && "text-lifecycle-complete",
              node.state === "current" && "text-primary",
              node.state === "upcoming" && "text-muted-foreground/50",
              node.state === "blocked" && "text-lifecycle-blocked",
              node.state === "failed" && "text-lifecycle-blocked",
              node.state === "escalated" && "text-lifecycle-blocked",
            )}
          >
            {MARK[node.state]}
          </span>
          <div
            className={cn("flex-1", node.state === "upcoming" && "opacity-55")}
          >
            <div className="flex items-baseline justify-between gap-aiec-8">
              <p className="text-field-body font-semibold sm:text-body">
                {node.title}
              </p>
              {node.timestamp && (
                <span className="aiec-tabular-nums text-field-caption text-muted-foreground sm:text-caption">
                  {node.timestamp}
                </span>
              )}
            </div>
            {node.state === "current" && node.gateNote && (
              <p className="text-field-caption text-muted-foreground sm:text-caption">
                {node.gateNote}
              </p>
            )}
            {(node.state === "blocked" || node.state === "current") &&
              node.custody && (
                <CustodyLine
                  owner={node.custody.owner}
                  requirement={node.custody.requirement}
                  clock={node.custody.clock}
                  consequence={node.custody.consequence}
                  slaState={node.state === "blocked" ? "breached" : "normal"}
                  className="mt-2"
                />
              )}
            {node.state === "upcoming" && node.gateNote && (
              <p className="text-field-caption text-muted-foreground sm:text-caption">
                {node.gateNote}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
