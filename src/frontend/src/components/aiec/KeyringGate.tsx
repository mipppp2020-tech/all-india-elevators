import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Law I: every lock names its key. A disabled control is never a bare
 * `disabled` state (DS §5) — it renders as a KeyringGate naming the
 * requirement, the progress toward it, and who can satisfy it.
 * Source: 01_AIEC_UX_Architecture.md §3.4.
 */
export interface KeyringGateProps {
  lockName: string;
  requirement: string;
  progress?: { current: string; total: string; pct: number };
  unlocksNote?: string;
  deadline?: string;
  action?: { label: string; onClick: () => void; disabled?: boolean };
  className?: string;
  children?: ReactNode;
}

export function KeyringGate({
  lockName,
  requirement,
  progress,
  unlocksNote,
  deadline,
  action,
  className,
  children,
}: KeyringGateProps) {
  return (
    <section
      aria-label={lockName}
      className={cn(
        "rounded-aiec-card border border-border bg-card p-aiec-16 text-card-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-field-body font-semibold sm:text-body">
        <Lock className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        <span>{lockName}</span>
      </div>
      <p className="mt-1 text-field-caption text-muted-foreground sm:text-body">
        {requirement}
      </p>
      {progress && (
        <div className="mt-aiec-12">
          <div className="flex justify-between text-field-caption text-muted-foreground sm:text-caption">
            <span>Received</span>
            <span className="aiec-tabular-nums">
              {progress.current} of {progress.total}
            </span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-muted">
            <div
              className="h-1.5 rounded-full bg-primary transition-[width]"
              style={{
                width: `${Math.max(0, Math.min(100, progress.pct))}%`,
                transitionDuration: "var(--aiec-motion-progress)",
              }}
            />
          </div>
        </div>
      )}
      {unlocksNote && (
        <p className="mt-aiec-12 text-field-caption text-muted-foreground sm:text-caption">
          {unlocksNote}
        </p>
      )}
      {deadline && (
        <p className="mt-1 text-field-caption font-medium text-muted-foreground sm:text-caption">
          {deadline}
        </p>
      )}
      {children}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          disabled={action.disabled}
          className="mt-aiec-12 h-target-primary w-full rounded-full bg-primary px-aiec-16 text-field-body font-bold text-primary-foreground disabled:opacity-50 sm:h-12 sm:text-body"
        >
          {action.label}
        </button>
      )}
    </section>
  );
}
