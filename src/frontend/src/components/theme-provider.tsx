import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * AIEC theme provider — spec 01 (design-tokens-and-themes).
 *
 * Owns exactly three attributes on the app root, nothing else:
 *   data-aiec-theme    sunlight | slate | premium | command | executive
 *   data-aiec-variant  role-flavor axis (Command only today: "light")
 *   data-aiec-a11y     high-contrast | night, independent of variant
 *   data-aiec-lang     en | hi | mr — drives the Devanagari line-height
 *                      boost in primitives.css, independent of the app's
 *                      i18n string catalogue (spec 05).
 *   data-aiec-motion   "reduced" when the user has explicitly asked for
 *                      it in-app; the OS preference is handled purely in
 *                      CSS via `prefers-reduced-motion` and needs no JS.
 *
 * Deliberately does not decide which theme a role gets — that mapping is
 * PRD §7 Law 7 and belongs to whatever slice wires auth/role to screens.
 * This provider only ever applies whatever theme it is told to.
 */

export type AiecThemeName =
  | "sunlight"
  | "slate"
  | "premium"
  | "command"
  | "executive";

export type AiecThemeVariant = "default" | "light";
export type AiecA11yVariant = "normal" | "high-contrast" | "night";
export type AiecLang = "en" | "hi" | "mr";

interface AiecThemeState {
  theme: AiecThemeName;
  variant: AiecThemeVariant;
  a11y: AiecA11yVariant;
  lang: AiecLang;
  reducedMotion: boolean;
}

interface AiecThemeContextValue extends AiecThemeState {
  setTheme: (theme: AiecThemeName) => void;
  setVariant: (variant: AiecThemeVariant) => void;
  setA11y: (a11y: AiecA11yVariant) => void;
  setLang: (lang: AiecLang) => void;
  setReducedMotion: (reduced: boolean) => void;
}

const STORAGE_KEY = "aiec_theme_state";

const DEFAULT_STATE: AiecThemeState = {
  theme: "command",
  variant: "default",
  a11y: "normal",
  lang: "en",
  reducedMotion: false,
};

function readStoredState(): AiecThemeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AiecThemeState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

const AiecThemeContext = createContext<AiecThemeContextValue | null>(null);

export function AiecThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AiecThemeState>(readStoredState);

  // Root element carries the attributes every token file selects on.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-aiec-theme", state.theme);
    if (state.variant === "default") {
      root.removeAttribute("data-aiec-variant");
    } else {
      root.setAttribute("data-aiec-variant", state.variant);
    }
    if (state.a11y === "normal") {
      root.removeAttribute("data-aiec-a11y");
    } else {
      root.setAttribute("data-aiec-a11y", state.a11y);
    }
    root.setAttribute("data-aiec-lang", state.lang);
    if (state.reducedMotion) {
      root.setAttribute("data-aiec-motion", "reduced");
    } else {
      root.removeAttribute("data-aiec-motion");
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Best-effort only — theme choice not persisting is not a correctness
      // failure, unlike anything gate- or evidence-related.
    }
  }, [state]);

  const setTheme = useCallback(
    (theme: AiecThemeName) => setState((s) => ({ ...s, theme })),
    [],
  );
  const setVariant = useCallback(
    (variant: AiecThemeVariant) => setState((s) => ({ ...s, variant })),
    [],
  );
  const setA11y = useCallback(
    (a11y: AiecA11yVariant) => setState((s) => ({ ...s, a11y })),
    [],
  );
  const setLang = useCallback(
    (lang: AiecLang) => setState((s) => ({ ...s, lang })),
    [],
  );
  const setReducedMotion = useCallback(
    (reducedMotion: boolean) => setState((s) => ({ ...s, reducedMotion })),
    [],
  );

  const value = useMemo<AiecThemeContextValue>(
    () => ({
      ...state,
      setTheme,
      setVariant,
      setA11y,
      setLang,
      setReducedMotion,
    }),
    [state, setTheme, setVariant, setA11y, setLang, setReducedMotion],
  );

  return (
    <AiecThemeContext.Provider value={value}>
      {children}
    </AiecThemeContext.Provider>
  );
}

export function useAiecTheme(): AiecThemeContextValue {
  const ctx = useContext(AiecThemeContext);
  if (!ctx) {
    throw new Error("useAiecTheme must be used within an AiecThemeProvider");
  }
  return ctx;
}
