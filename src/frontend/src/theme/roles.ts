/**
 * The nine AIEC roles and their theme assignment.
 * Source: 01_AIEC_UX_Architecture.md Part 2 "Role UX at a glance";
 * theme/variant resolution: decision-log.md C6.
 */

export type AiecRole =
  | "rider"
  | "salesDesk"
  | "customer"
  | "qc"
  | "supplier"
  | "technician"
  | "candidate"
  | "admin"
  | "owner";

export type AiecTheme =
  | "sunlight"
  | "slate"
  | "premium"
  | "command"
  | "executive";
export type AiecThemeVariant =
  | "default"
  | "light"
  | "aspirational"
  | "judicial"
  | "warehouse";

export interface RoleThemeConfig {
  theme: AiecTheme;
  variant: AiecThemeVariant;
  label: string;
  /** Whether this role's real screens ship in this build, or only the
   * Claude Design canvas covers it so far. Never silently 404 a role —
   * unimplemented roles get a named placeholder instead. */
  implemented: boolean;
}

export const ROLE_THEME: Record<AiecRole, RoleThemeConfig> = {
  rider: {
    theme: "sunlight",
    variant: "default",
    label: "Rider",
    implemented: false,
  },
  salesDesk: {
    theme: "command",
    variant: "light",
    label: "Sales Desk",
    implemented: false,
  },
  customer: {
    theme: "premium",
    variant: "default",
    label: "Customer",
    implemented: true,
  },
  qc: {
    theme: "slate",
    variant: "judicial",
    label: "QC Inspector",
    implemented: false,
  },
  supplier: {
    theme: "command",
    variant: "warehouse",
    label: "Supplier",
    implemented: false,
  },
  technician: {
    theme: "slate",
    variant: "default",
    label: "Technician",
    implemented: true,
  },
  candidate: {
    theme: "sunlight",
    variant: "aspirational",
    label: "Candidate",
    implemented: false,
  },
  admin: {
    theme: "command",
    variant: "default",
    label: "Admin",
    implemented: true,
  },
  owner: {
    theme: "executive",
    variant: "default",
    label: "Owner",
    implemented: false,
  },
};

export const IMPLEMENTED_ROLES: AiecRole[] = (
  Object.keys(ROLE_THEME) as AiecRole[]
).filter((r) => ROLE_THEME[r].implemented);

export const ALL_ROLES: AiecRole[] = Object.keys(ROLE_THEME) as AiecRole[];
