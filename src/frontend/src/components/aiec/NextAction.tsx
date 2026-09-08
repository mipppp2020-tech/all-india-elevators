import { cn } from "@/lib/utils";
import { CustodyLine, type CustodyLineProps } from "./CustodyLine";

/**
 * The most-used component in the app. Law III screen grammar: directive
 * first, then context, one dominant action, subordinate alternatives.
 * The "none" state — "nothing needed from you today" — is a complete,
 * valuable answer, not an empty state to apologize for.
 * Source: 01_AIEC_UX_Architecture.md §3.2.
 */
export type NextActionState =
  | {
      kind: "available";
      directive: string;
      context?: string;
      primary: { label: string; onClick: () => void };
      secondary?: { label: string; onClick: () => void };
    }
  | {
      kind: "blocked";
      directive: string;
      gate: { lockName: string; requirement: string };
    }
  | { kind: "waiting"; directive: string; custody: CustodyLineProps }
  | { kind: "none"; message: string };

export function NextAction({
  state,
  className,
}: { state: NextActionState; className?: string }) {
  if (state.kind === "none") {
    return (
      <div
        className={cn(
          "rounded-aiec-card border border-border bg-card p-aiec-16",
          className,
        )}
      >
        <p className="text-field-body text-muted-foreground sm:text-body">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-aiec-card border border-border bg-card p-aiec-16",
        className,
      )}
    >
      <p className="text-field-title font-bold text-foreground sm:text-title">
        {state.directive}
      </p>

      {state.kind === "available" && (
        <>
          {state.context && (
            <p className="mt-1 text-field-caption text-muted-foreground sm:text-caption">
              {state.context}
            </p>
          )}
          <div className="mt-aiec-16 flex flex-col gap-aiec-8">
            <button
              type="button"
              onClick={state.primary.onClick}
              className="h-target-primary rounded-full bg-primary text-field-body font-bold text-primary-foreground sm:h-12 sm:text-body"
            >
              {state.primary.label}
            </button>
            {state.secondary && (
              <button
                type="button"
                onClick={state.secondary.onClick}
                className="text-field-caption font-medium text-muted-foreground underline sm:text-caption"
              >
                {state.secondary.label}
              </button>
            )}
          </div>
        </>
      )}

      {state.kind === "blocked" && (
        <p className="mt-aiec-8 text-field-caption text-muted-foreground sm:text-caption">
          🔒 {state.gate.lockName} — {state.gate.requirement}
        </p>
      )}

      {state.kind === "waiting" && (
        <CustodyLine {...state.custody} className="mt-aiec-8" />
      )}
    </div>
  );
}
