/**
 * AIEC lifecycle ramp descriptor — the single source for state -> shape.
 *
 * Colour is defined in lifecycle.css (`--aiec-lifecycle-*`); shape lives
 * here because CSS custom properties cannot carry a vector shape. Any
 * component that renders a lifecycle pin/badge must read both from this
 * module and lifecycle.css, never hard-code either.
 *
 * Source: 02_AIEC_Design_System.md §2.1, context/ui-context.md
 * "Lifecycle ramp — theme-independent, global (Law 2)".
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

export type LifecycleShape =
  | "hollow-circle"
  | "half-filled-circle"
  | "circle-centre-dot"
  | "chevron"
  | "segmented-ring"
  | "check"
  | "square-with-bang"
  | "slashed-square";

interface LifecycleDescriptor {
  readonly label: string;
  readonly shape: LifecycleShape;
  /** CSS custom property (without var()) holding this state's active colour. */
  readonly colorVar: string;
  /** Only the Blocked pin animates — UX Arch §3.14. */
  readonly animates: boolean;
}

export const LIFECYCLE_ORDER: readonly LifecycleState[] = [
  "new",
  "sales",
  "won",
  "transit",
  "installing",
  "complete",
  "blocked",
  "lost",
];

export const LIFECYCLE: Readonly<Record<LifecycleState, LifecycleDescriptor>> =
  {
    new: {
      label: "New lead",
      shape: "hollow-circle",
      colorVar: "--aiec-lifecycle-new",
      animates: false,
    },
    sales: {
      label: "In sales",
      shape: "half-filled-circle",
      colorVar: "--aiec-lifecycle-sales",
      animates: false,
    },
    won: {
      label: "Won, awaiting shaft",
      shape: "circle-centre-dot",
      colorVar: "--aiec-lifecycle-won",
      animates: false,
    },
    transit: {
      label: "Container in transit",
      shape: "chevron",
      colorVar: "--aiec-lifecycle-transit",
      animates: false,
    },
    installing: {
      label: "Installing",
      shape: "segmented-ring",
      colorVar: "--aiec-lifecycle-installing",
      animates: false,
    },
    complete: {
      label: "Complete",
      shape: "check",
      colorVar: "--aiec-lifecycle-complete",
      animates: false,
    },
    blocked: {
      label: "Blocked",
      shape: "square-with-bang",
      colorVar: "--aiec-lifecycle-blocked",
      animates: true,
    },
    lost: {
      label: "Lost / cancelled",
      shape: "slashed-square",
      colorVar: "--aiec-lifecycle-lost",
      animates: false,
    },
  };
