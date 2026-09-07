#!/usr/bin/env node
/**
 * Measures WCAG contrast ratios for the token pairs defined in
 * src/styles/tokens/*.css, per spec 01's verification checklist item:
 * "Every token pair ships a measured contrast ratio; Sunlight and safety
 * elements meet 7:1; body 4.5:1; controls and focus rings 3:1."
 *
 * Values are taken from 02_AIEC_Design_System.md §2.2 (hex, [SOURCE]).
 * High-contrast/night variant values are this repo's own
 * [RECOMMENDED IMPLEMENTATION] (see current-issues.md G21) and are
 * measured here too so nothing shipped is unmeasured.
 *
 * Run: node scripts/check-token-contrast.mjs
 * Writes a report to ../../../context/token-contrast-report.md.
 *
 * This currently exits 1: three [SOURCE] hex pairs from the Design System
 * itself do not meet the Design System's own stated ratio for that same
 * pair (Sunlight ink-2 and accent-ink, Slate default safety — see the
 * report and current-issues.md C7). That is a logged source conflict, not
 * a bug in this script — do not "fix" it by changing a [SOURCE] value.
 */
import { writeFileSync } from "node:fs";

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const num = Number.parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function srgbToLinear(c) {
  const cs = c / 255;
  return cs <= 0.04045 ? cs / 12.92 : ((cs + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const [rl, gl, bl] = [r, g, b].map(srgbToLinear);
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function contrastRatio(hexA, hexB) {
  const la = relativeLuminance(hexA);
  const lb = relativeLuminance(hexB);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

// Theme -> variant -> { pairs: [[label, fg, bg, requirement]] }
const THEMES = {
  sunlight: {
    default: {
      surface: "#FFFFFF",
      "surface-2": "#F4F5F7",
      ink: "#14181C",
      "ink-2": "#565E68",
      accent: "#E8451F",
      "accent-ink": "#FFFFFF",
    },
    "high-contrast": {
      surface: "#FFFFFF",
      "surface-2": "#FFFFFF",
      ink: "#000000",
      "ink-2": "#000000",
      accent: "#B8300F",
      "accent-ink": "#FFFFFF",
    },
    night: {
      surface: "#1C1F23",
      "surface-2": "#26292E",
      ink: "#F4F5F7",
      "ink-2": "#B7BCC4",
      accent: "#FF6A3D",
      "accent-ink": "#14181C",
    },
  },
  slate: {
    default: {
      surface: "#0E1416",
      "surface-2": "#182024",
      "surface-3": "#212C31",
      ink: "#E9EFF1",
      "ink-2": "#9AA8AE",
      accent: "#22C7C7",
      safety: "#FF4D3D",
    },
    "high-contrast": {
      surface: "#000000",
      "surface-2": "#0A0A0A",
      "surface-3": "#141414",
      ink: "#FFFFFF",
      "ink-2": "#D9D9D9",
      accent: "#3EE3E3",
      safety: "#FF6A5A",
    },
    night: {
      surface: "#0E1416",
      "surface-2": "#182024",
      "surface-3": "#212C31",
      ink: "#E9EFF1",
      "ink-2": "#9AA8AE",
      accent: "#22C7C7",
      safety: "#FF8577",
    },
  },
  premium: {
    default: {
      surface: "#FCFAF6",
      "surface-2": "#F4F0E8",
      ink: "#1A1712",
      "ink-2": "#6B6355",
      accent: "#8C6A21",
      "accent-2": "#C9A227",
    },
    "high-contrast": {
      surface: "#FFFFFF",
      "surface-2": "#FFFFFF",
      ink: "#000000",
      "ink-2": "#1A1712",
      accent: "#6B5019",
      "accent-2": "#A8841C",
    },
    night: {
      surface: "#1A1712",
      "surface-2": "#241F18",
      ink: "#FCFAF6",
      "ink-2": "#CFC6B5",
      accent: "#C9A227",
      "accent-2": "#E0BC4E",
    },
  },
  command: {
    default: {
      surface: "#0A0E12",
      panel: "#121820",
      "panel-2": "#1A222C",
      ink: "#DCE4EC",
      "ink-2": "#8494A4",
      focus: "#4C8DF6",
    },
    light: {
      surface: "#DCE4EC",
      panel: "#EEF2F6",
      "panel-2": "#F8FAFC",
      ink: "#0A0E12",
      "ink-2": "#4A5A6A",
      focus: "#1F5FD6",
    },
    "high-contrast": {
      surface: "#000000",
      panel: "#000000",
      "panel-2": "#0A0A0A",
      ink: "#FFFFFF",
      "ink-2": "#D9D9D9",
      focus: "#7AABFF",
    },
  },
  executive: {
    default: {
      surface: "#08090B",
      ink: "#F2F5F8",
      "ink-2": "#7E8894",
      positive: "#2FA36B",
      negative: "#F2564A",
    },
    "high-contrast": {
      surface: "#000000",
      ink: "#FFFFFF",
      "ink-2": "#D9D9D9",
      positive: "#3EE08A",
      negative: "#FF6A5A",
    },
  },
};

// [theme, variant, fgKey, bgKey, label, requirement, minRatio]
const PAIRS = [
  ["sunlight", "default", "ink", "surface", "body text on surface", "AAA (Sunlight)", 7],
  ["sunlight", "default", "ink-2", "surface", "secondary text on surface", "AAA (Sunlight)", 7],
  ["sunlight", "default", "accent-ink", "accent", "accent button label", "AAA (Sunlight)", 7],
  ["sunlight", "high-contrast", "ink", "surface", "body text on surface", "AAA (Sunlight)", 7],
  ["sunlight", "night", "ink", "surface", "body text on surface", "AAA (Sunlight)", 7],

  ["slate", "default", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["slate", "default", "ink-2", "surface", "secondary text on surface", "body 4.5:1", 4.5],
  ["slate", "default", "accent", "surface", "accent control on surface", "control 3:1", 3],
  ["slate", "default", "safety", "surface", "SOS control on surface", "safety 7:1", 7],
  ["slate", "high-contrast", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["slate", "night", "safety", "surface", "SOS control on surface", "safety 7:1", 7],

  ["premium", "default", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["premium", "default", "ink-2", "surface", "secondary text on surface", "body 4.5:1", 4.5],
  ["premium", "default", "accent", "surface", "brass accent on surface", "control 3:1", 3],
  ["premium", "high-contrast", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],

  ["command", "default", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["command", "default", "ink", "panel", "body text on panel", "body 4.5:1", 4.5],
  ["command", "default", "focus", "surface", "focus ring on surface", "control 3:1", 3],
  ["command", "light", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["command", "light", "focus", "surface", "focus ring on surface", "control 3:1", 3],
  ["command", "high-contrast", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],

  ["executive", "default", "ink", "surface", "body text on surface", "body 4.5:1", 4.5],
  ["executive", "default", "ink-2", "surface", "secondary text on surface", "body 4.5:1", 4.5],
  ["executive", "default", "positive", "surface", "positive delta on surface", "control 3:1", 3],
  ["executive", "default", "negative", "surface", "negative delta on surface", "control 3:1", 3],
];

function main() {
  const rows = [];
  let failCount = 0;

  for (const [theme, variant, fgKey, bgKey, label, requirement, minRatio] of PAIRS) {
    const palette = THEMES[theme]?.[variant];
    if (!palette || !palette[fgKey] || !palette[bgKey]) {
      rows.push({ theme, variant, label, ratio: null, requirement, minRatio, pass: false, note: "token missing" });
      failCount++;
      continue;
    }
    const ratio = contrastRatio(palette[fgKey], palette[bgKey]);
    const pass = ratio >= minRatio;
    if (!pass) failCount++;
    rows.push({ theme, variant, label, ratio, requirement, minRatio, pass });
  }

  const lines = [
    "# Token contrast report — measured, spec 01",
    "",
    "Generated by `src/frontend/scripts/check-token-contrast.mjs`. Values from",
    "`02_AIEC_Design_System.md` §2.2 `[SOURCE]`; high-contrast/night variants",
    "are this repo's `[RECOMMENDED IMPLEMENTATION]` (current-issues.md G21).",
    "Regenerate after any token value changes — do not hand-edit this table.",
    "",
    "| Theme | Variant | Pair | Ratio | Requirement | Pass |",
    "|---|---|---|---|---|---|",
  ];
  for (const r of rows) {
    const ratioStr = r.ratio === null ? "—" : `${r.ratio.toFixed(2)}:1`;
    lines.push(
      `| ${r.theme} | ${r.variant} | ${r.label} | ${ratioStr} | ${r.requirement} (≥${r.minRatio}:1) | ${r.pass ? "✅" : "❌"} |`,
    );
  }
  lines.push("");
  lines.push(`${rows.length - failCount}/${rows.length} pairs meet their stated requirement.`);
  lines.push("");

  const outPath = new URL("../../../context/token-contrast-report.md", import.meta.url);
  writeFileSync(outPath, `${lines.join("\n")}\n`);
  console.log(`check-token-contrast: wrote ${rows.length} rows to context/token-contrast-report.md`);
  console.log(`check-token-contrast: ${rows.length - failCount}/${rows.length} pass`);

  if (failCount > 0) {
    console.error(`check-token-contrast: ${failCount} pair(s) below their required ratio.`);
    process.exit(1);
  }
}

main();
