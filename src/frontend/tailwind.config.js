import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        /*
         * AIEC design-token colours (spec 01). Additive namespace, mapped
         * straight to the CSS custom properties in src/styles/tokens/ — no
         * new screen consumes these yet; the shadcn/DESIGN.md tokens below
         * are untouched. See context/feature-specs/01-design-tokens-and-themes.md.
         */
        aiec: {
          surface: "var(--aiec-surface)",
          "surface-2": "var(--aiec-surface-2)",
          "surface-3": "var(--aiec-surface-3, var(--aiec-surface-2))",
          panel: "var(--aiec-panel, var(--aiec-surface))",
          "panel-2": "var(--aiec-panel-2, var(--aiec-surface-2))",
          ink: "var(--aiec-ink)",
          "ink-2": "var(--aiec-ink-2)",
          accent: "var(--aiec-accent)",
          "accent-ink": "var(--aiec-accent-ink, var(--aiec-ink))",
          "accent-2": "var(--aiec-accent-2, var(--aiec-accent))",
          focus: "var(--aiec-focus, var(--aiec-accent))",
          "slate-safety": "var(--aiec-slate-safety)",
          positive: "var(--aiec-positive)",
          negative: "var(--aiec-negative)",
          lifecycle: {
            new: "var(--aiec-lifecycle-new)",
            sales: "var(--aiec-lifecycle-sales)",
            won: "var(--aiec-lifecycle-won)",
            transit: "var(--aiec-lifecycle-transit)",
            installing: "var(--aiec-lifecycle-installing)",
            complete: "var(--aiec-lifecycle-complete)",
            blocked: "var(--aiec-lifecycle-blocked)",
            lost: "var(--aiec-lifecycle-lost)",
          },
        },
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "aiec-input": "var(--aiec-radius-input)",
        "aiec-card": "var(--aiec-radius-card)",
        "aiec-sheet": "var(--aiec-radius-sheet)",
        "aiec-full": "var(--aiec-radius-full)",
      },
      spacing: {
        "aiec-4": "var(--aiec-space-4)",
        "aiec-8": "var(--aiec-space-8)",
        "aiec-12": "var(--aiec-space-12)",
        "aiec-16": "var(--aiec-space-16)",
        "aiec-24": "var(--aiec-space-24)",
        "aiec-32": "var(--aiec-space-32)",
        "aiec-48": "var(--aiec-space-48)",
        "aiec-64": "var(--aiec-space-64)",
        "aiec-safe-edge": "var(--aiec-safe-edge)",
        "aiec-safe-edge-bottom": "var(--aiec-safe-edge-bottom)",
        "aiec-target-floor": "var(--aiec-target-floor)",
        "aiec-target-sunlight-primary": "var(--aiec-target-sunlight-primary)",
        "aiec-target-slate-evidence": "var(--aiec-target-slate-evidence)",
        "aiec-target-slate-shutter": "var(--aiec-target-slate-shutter)",
        "aiec-target-sos": "var(--aiec-target-sos)",
        "aiec-target-command-desktop": "var(--aiec-target-command-desktop)",
      },
      transitionDuration: {
        "aiec-micro": "var(--aiec-motion-micro)",
        "aiec-transition": "var(--aiec-motion-transition)",
        "aiec-progress": "var(--aiec-motion-progress)",
        "aiec-reward": "var(--aiec-motion-reward)",
        "aiec-alert-in": "var(--aiec-motion-alert-in)",
        "aiec-spatial": "var(--aiec-motion-spatial)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        card: "0 1px 3px 0 rgba(0,0,0,0.1)",
        elevation: "0 4px 6px 0 rgba(0,0,0,0.15)",
        "amber-glow": "0 4px 24px oklch(0.72 0.16 55 / 0.22)",
        "subtle": "0 1px 4px oklch(0 0 0 / 0.12)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in-right": {
          from: { transform: "translateX(10px)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(6px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          from: { transform: "translateY(0)", opacity: "1" },
          to: { transform: "translateY(-6px)", opacity: "0" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "pulse-live": {
          "0%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.5)", opacity: "0.5" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "state-transition": {
          "0%": { opacity: "0.5", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        /* Loading skeleton shimmer */
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        /* Status badge pulse for active/in-progress states */
        "badge-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 currentColor" },
          "50%": { boxShadow: "0 0 0 3px transparent" },
        },
        /* Ticker scroll animation */
        "ticker-in": {
          from: { transform: "translateY(8px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "ticker-out": {
          from: { transform: "translateY(0)", opacity: "1" },
          to: { transform: "translateY(-8px)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-up": "slide-up 0.35s ease-out",
        "pulse-subtle": "pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-live": "pulse-live 1.5s ease-in-out infinite",
        "state-transition": "state-transition 0.3s ease-out",
        "shimmer": "shimmer 1.6s linear infinite",
        "badge-pulse": "badge-pulse 2s ease-in-out infinite",
        "ticker-in": "ticker-in 0.35s ease-out forwards",
        "ticker-out": "ticker-out 0.25s ease-in forwards",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
