/**
 * The 8-state lifecycle ramp. Source: 02_AIEC_Design_System.md §2.1.
 * Each state carries hue AND shape, so it survives colour-blindness and
 * glare independent of hue. Pins own these — never apply a lifecycle
 * colour to a control (Reserved Spectrum rule, ui-context.md).
 */
export type LifecycleState =
  | "new"
  | "sales"
  | "won"
  | "transit"
  | "installing"
  | "complete"
  | "blocked"
  | "lost";

const COLOR_VAR: Record<LifecycleState, string> = {
  new: "var(--aiec-lifecycle-new-dark)",
  sales: "var(--aiec-lifecycle-sales-dark)",
  won: "var(--aiec-lifecycle-won-dark)",
  transit: "var(--aiec-lifecycle-transit-dark)",
  installing: "var(--aiec-lifecycle-installing-dark)",
  complete: "var(--aiec-lifecycle-complete-dark)",
  blocked: "var(--aiec-lifecycle-blocked-dark)",
  lost: "var(--aiec-lifecycle-lost-dark)",
};

const LABEL: Record<LifecycleState, string> = {
  new: "New lead",
  sales: "In sales",
  won: "Won, awaiting shaft",
  transit: "Container in transit",
  installing: "Installing",
  complete: "Complete",
  blocked: "Blocked",
  lost: "Lost / cancelled",
};

export function LifecyclePin({
  state,
  progress,
  size = 20,
  className,
}: {
  state: LifecycleState;
  /** 0-100, only used by "installing" (segmented ring, % filled) */
  progress?: number;
  size?: number;
  className?: string;
}) {
  const color = `rgb(${COLOR_VAR[state]})`;
  const c = COLOR_VAR[state];
  const common = { width: size, height: size, viewBox: "0 0 24 24" };

  return (
    <svg
      {...common}
      role="img"
      aria-label={LABEL[state]}
      className={className}
      style={{ color: `rgb(${c})` }}
    >
      <title>{LABEL[state]}</title>
      {state === "new" && (
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
        />
      )}
      {state === "sales" && (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <path d="M12 3a9 9 0 0 1 0 18Z" fill={color} />
        </>
      )}
      {state === "won" && (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <circle cx="12" cy="12" r="3" fill={color} />
        </>
      )}
      {state === "transit" && (
        <path
          d="M8 4 16 12 8 20"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {state === "installing" && (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.5"
          />
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={`${((progress ?? 50) / 100) * 56.5} 56.5`}
            transform="rotate(-90 12 12)"
          />
        </>
      )}
      {state === "complete" && (
        <path
          d="M5 13l4 4 10-10"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {state === "blocked" && (
        <>
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <rect x="11" y="8" width="2" height="6" fill={color} />
          <rect x="11" y="16" width="2" height="2" fill={color} />
        </>
      )}
      {state === "lost" && (
        <>
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <line
            x1="4"
            y1="20"
            x2="20"
            y2="4"
            stroke={color}
            strokeWidth="2.5"
          />
        </>
      )}
    </svg>
  );
}

export const LIFECYCLE_LABEL = LABEL;
