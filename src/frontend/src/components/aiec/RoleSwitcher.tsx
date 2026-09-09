import { cn } from "@/lib/utils";
import { ALL_ROLES, type AiecRole, ROLE_THEME } from "@/theme/roles";
import { useTranslation } from "react-i18next";

/**
 * Demo-only, fast, built for the seven-minute pitch script (six role
 * changes in seven minutes, no visible loading state). Unimplemented
 * roles stay in the list with a named "coming soon" note rather than
 * silently disappearing or 404ing.
 * Source: 01_AIEC_UX_Architecture.md Part 0.8.
 */
export function RoleSwitcher({
  activeRole,
  onChange,
  className,
}: {
  activeRole: AiecRole;
  onChange: (role: AiecRole) => void;
  className?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className={cn("flex flex-wrap gap-aiec-8", className)}>
      <span className="sr-only">{t("common.roleSwitcher")}</span>
      {ALL_ROLES.map((role) => {
        const config = ROLE_THEME[role];
        const active = role === activeRole;
        return (
          <button
            key={role}
            type="button"
            onClick={() => onChange(role)}
            aria-pressed={active}
            className={cn(
              "rounded-full border px-aiec-12 py-1.5 text-caption font-semibold transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-transparent text-muted-foreground hover:text-foreground",
              !config.implemented && !active && "opacity-60",
            )}
            style={{ transitionDuration: "var(--aiec-motion-micro)" }}
          >
            {config.label}
            {!config.implemented && (
              <span className="ml-1 text-micro">· soon</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
