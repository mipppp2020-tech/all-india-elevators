import {
  type ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { type AiecRole, ROLE_THEME } from "./roles";

interface AiecThemeContextValue {
  role: AiecRole;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
  night: boolean;
  setNight: (v: boolean) => void;
}

const AiecThemeContext = createContext<AiecThemeContextValue | null>(null);

export function useAiecTheme() {
  const ctx = useContext(AiecThemeContext);
  if (!ctx) {
    throw new Error("useAiecTheme must be used within <AiecThemeProvider>");
  }
  return ctx;
}

/**
 * Applies the active role's theme/variant as data-attributes on a wrapping
 * element. Each theme's tokens (src/styles/tokens/*.css) are scoped under
 * [data-theme="..."][data-variant="..."] selectors — see command.css for
 * the one theme with a real variant fork. Reduced motion is handled purely
 * in CSS (primitives.css media query) and needs no JS state here.
 *
 * `role` is a controlled prop — the caller (App.tsx) owns the single source
 * of truth for which role is active, synced with the URL. Only
 * high-contrast/night stay as this provider's own state, since they're
 * per-viewer display preferences, not navigation state.
 */
export function AiecThemeProvider({
  role,
  children,
}: { role: AiecRole; children: ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [night, setNight] = useState(false);

  const config = ROLE_THEME[role];

  const value = useMemo(
    () => ({ role, highContrast, setHighContrast, night, setNight }),
    [role, highContrast, night],
  );

  return (
    <AiecThemeContext.Provider value={value}>
      <div
        data-theme={config.theme}
        data-variant={config.variant}
        data-contrast={highContrast ? "high" : undefined}
        data-mode={night ? "night" : undefined}
        data-role={role}
        className="min-h-screen bg-background text-foreground font-aiec"
      >
        {children}
      </div>
    </AiecThemeContext.Provider>
  );
}
