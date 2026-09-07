import type {
  AiecA11yVariant,
  AiecThemeName,
  AiecThemeVariant,
} from "@/components/theme-provider";
import { LIFECYCLE, LIFECYCLE_ORDER } from "@/styles/tokens/lifecycle";
import { useState } from "react";

/**
 * Token sheet — spec 01's own deliverable ("a visual token sheet rendering
 * every token in every theme, both polarities, at 200% scale"), not a
 * product screen. Reached via ?tab=tokens; not linked from any nav chrome.
 *
 * This renders swatches directly against each theme's CSS custom
 * properties by setting data-aiec-* attributes on a wrapper div, so what
 * you see here is exactly what index.css/tailwind.config.js resolve for
 * that theme — not a re-implementation of the palette in JS.
 */

const THEMES: AiecThemeName[] = [
  "sunlight",
  "slate",
  "premium",
  "command",
  "executive",
];

const A11Y_VARIANTS: AiecA11yVariant[] = ["normal", "high-contrast", "night"];

const THEME_TOKEN_KEYS: Record<AiecThemeName, string[]> = {
  sunlight: ["surface", "surface-2", "ink", "ink-2", "accent", "accent-ink"],
  slate: [
    "surface",
    "surface-2",
    "surface-3",
    "ink",
    "ink-2",
    "accent",
    "slate-safety",
  ],
  premium: ["surface", "surface-2", "ink", "ink-2", "accent", "accent-2"],
  command: ["surface", "panel", "panel-2", "ink", "ink-2", "focus"],
  executive: ["surface", "ink", "ink-2", "positive", "negative"],
};

function Swatch({ tokenKey }: { tokenKey: string }) {
  return (
    <div
      className="flex flex-col gap-1 rounded border border-white/10 p-2"
      style={{
        backgroundColor: `var(--aiec-${tokenKey}, transparent)`,
      }}
    >
      <span
        className="rounded px-1 text-xs font-mono"
        style={{
          backgroundColor: "rgba(0,0,0,0.55)",
          color: "white",
          width: "fit-content",
        }}
      >
        --aiec-{tokenKey}
      </span>
    </div>
  );
}

function ThemePanel({
  theme,
  variant,
  a11y,
  scale,
}: {
  theme: AiecThemeName;
  variant: AiecThemeVariant;
  a11y: AiecA11yVariant;
  scale: number;
}) {
  return (
    <div
      data-aiec-theme={theme}
      data-aiec-variant={variant === "default" ? undefined : variant}
      data-aiec-a11y={a11y === "normal" ? undefined : a11y}
      className="rounded-lg border p-4"
      style={{
        backgroundColor: "var(--aiec-surface)",
        color: "var(--aiec-ink)",
        borderColor: "var(--aiec-ink-2)",
        fontSize: `${scale}%`,
      }}
    >
      <div className="mb-2 flex items-center justify-between font-mono text-xs opacity-70">
        <span>
          {theme}
          {variant !== "default" ? ` / ${variant}` : ""}
          {a11y !== "normal" ? ` / ${a11y}` : ""}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {THEME_TOKEN_KEYS[theme].map((k) => (
          <Swatch key={k} tokenKey={k} />
        ))}
      </div>
    </div>
  );
}

function LifecycleStrip() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {LIFECYCLE_ORDER.map((state) => {
        const d = LIFECYCLE[state];
        return (
          <div
            key={state}
            className="flex items-center gap-2 rounded border border-white/10 p-2 text-xs"
            style={{
              backgroundColor: "var(--aiec-surface)",
              color: "var(--aiec-ink)",
            }}
          >
            <span
              className={
                d.animates ? "aiec-lifecycle-blocked-pulse" : undefined
              }
              style={{
                display: "inline-block",
                width: "var(--aiec-space-16)",
                height: "var(--aiec-space-16)",
                borderRadius: d.shape.includes("circle")
                  ? "var(--aiec-radius-full)"
                  : "var(--aiec-radius-input)",
                backgroundColor: `var(${d.colorVar})`,
                flexShrink: 0,
              }}
            />
            <span className="font-mono">{d.label}</span>
            <span className="ml-auto opacity-60">{d.shape}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function TokenSheet() {
  const [scale, setScale] = useState(100);

  return (
    <div className="min-h-screen bg-zinc-950 p-6 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">
              AIEC Token Sheet
            </h1>
            <p className="text-sm text-zinc-400">
              Spec 01 verification surface — every theme, every accessibility
              variant, the lifecycle ramp.
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            200% scale test
            <input
              type="checkbox"
              checked={scale === 200}
              onChange={(e) => setScale(e.target.checked ? 200 : 100)}
            />
          </label>
        </header>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold">
            Lifecycle ramp (theme-independent, dark surface)
          </h2>
          <LifecycleStrip />
        </section>

        {THEMES.map((theme) => (
          <section key={theme}>
            <h2 className="mb-3 font-display text-lg font-semibold capitalize">
              {theme}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {A11Y_VARIANTS.map((a11y) => (
                <ThemePanel
                  key={`${theme}-default-${a11y}`}
                  theme={theme}
                  variant="default"
                  a11y={a11y}
                  scale={scale}
                />
              ))}
              {theme === "command" &&
                A11Y_VARIANTS.map((a11y) => (
                  <ThemePanel
                    key={`${theme}-light-${a11y}`}
                    theme={theme}
                    variant="light"
                    a11y={a11y}
                    scale={scale}
                  />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
