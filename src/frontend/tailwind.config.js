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
    screens: {
      xs: "360px", // AIEC breakpoint: old budget Android floor
      sm: "480px", // AIEC breakpoint: standard phone
      md: "834px", // AIEC breakpoint: tablet
      lg: "1440px", // AIEC breakpoint: laptop
      xl: "1441px", // AIEC breakpoint: admin desktop / wall
      "2xl": "1536px",
    },
    extend: {
      colors: {
        // AIEC theme-driven slots — RGB-channel CSS vars so Tailwind's
        // opacity modifiers (e.g. bg-primary/50) keep working per theme.
        // See src/styles/tokens/*.css for the per-theme values.
        border: "rgb(var(--border) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "rgb(var(--destructive) / <alpha-value>)",
          foreground: "rgb(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "rgb(var(--popover) / <alpha-value>)",
          foreground: "rgb(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        // AIEC semantic tokens, exposed directly for components that need
        // a theme value Tailwind's generic slots above don't cover
        // (e.g. Slate's reserved safety red, Premium's ring-only gold).
        aiec: {
          surface: "rgb(var(--aiec-surface) / <alpha-value>)",
          "surface-2": "rgb(var(--aiec-surface-2) / <alpha-value>)",
          ink: "rgb(var(--aiec-ink) / <alpha-value>)",
          "ink-2": "rgb(var(--aiec-ink-2) / <alpha-value>)",
          accent: "rgb(var(--aiec-accent, var(--aiec-focus)) / <alpha-value>)",
          "accent-2": "rgb(var(--aiec-accent-2, var(--aiec-accent)) / <alpha-value>)",
          safety: "rgb(var(--aiec-safety, 255 77 61) / <alpha-value>)",
          focus: "rgb(var(--aiec-focus) / <alpha-value>)",
          demo: "rgb(var(--aiec-demo-orange) / <alpha-value>)",
        },
        lifecycle: {
          new: "rgb(var(--aiec-lifecycle-new-dark) / <alpha-value>)",
          sales: "rgb(var(--aiec-lifecycle-sales-dark) / <alpha-value>)",
          won: "rgb(var(--aiec-lifecycle-won-dark) / <alpha-value>)",
          transit: "rgb(var(--aiec-lifecycle-transit-dark) / <alpha-value>)",
          installing: "rgb(var(--aiec-lifecycle-installing-dark) / <alpha-value>)",
          complete: "rgb(var(--aiec-lifecycle-complete-dark) / <alpha-value>)",
          blocked: "rgb(var(--aiec-lifecycle-blocked-dark) / <alpha-value>)",
          lost: "rgb(var(--aiec-lifecycle-lost-dark) / <alpha-value>)",
        },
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
        "target-floor": "var(--aiec-target-floor)",
        "target-primary": "var(--aiec-target-primary, var(--aiec-target-floor))",
        "target-sos": "var(--aiec-target-sos)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        // AIEC type system — DS §1.1. Anek's width axis is the structural
        // answer to Devanagari running 15-30% longer than English.
        aiec: [
          "'Anek Latin'",
          "'Anek Devanagari'",
          "'Noto Sans Devanagari'",
          "system-ui",
          "sans-serif",
        ],
        "aiec-serif": [
          "'Tiro Devanagari Hindi'",
          "'Tiro Devanagari Marathi'",
          "Georgia",
          "serif",
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "aiec-input": "var(--aiec-radius-input)",
        "aiec-card": "var(--aiec-radius-card)",
        "aiec-sheet": "var(--aiec-radius-sheet)",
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
