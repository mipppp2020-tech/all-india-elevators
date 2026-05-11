# Design Brief: ALL INDIA ELEVATORS COMPANY (AIEC) Visual System

## Direction

Production-grade SaaS marketplace for Indian elevator services: dark industrial-modern, data-first design serving 4-sided marketplace (building owners, technicians, admins, OEM partners) with real-time job orchestration, compliance tracking, financial visibility. Brand: ALL INDIA ELEVATORS COMPANY with amber elevator + Ashoka Chakra logo.

## Tone

Investor-grade brutalist minimalism — uncompromising attention to operational detail, no decorative elements, clarity through layout and semantic color coding. Every pixel serves information hierarchy.

## Differentiation

Semantic 11-state job timeline visualization with color-coded badges (pending→gray, in-progress→amber, safety→orange, work→green, sign→purple, payment→blue, closed→muted, rejected→red, cancelled→slate, escalated→bold-red, no-show→amber); strict structural zones (fixed header, scrollable dense tables, fixed footer) convey four-sided marketplace architecture unmistakably.

## Color Palette: 11-State Job Lifecycle

| Job State    | OKLCH (Dark)     | Badge Color | Use |
| ------------ | ---------------- | ----------- | --- |
| pending      | 0.42 0.06 260    | Slate 200   | Awaiting assignment |
| in_progress  | 0.68 0.18 55     | Amber 300   | Tech en route |
| safety_check | 0.58 0.14 25     | Orange 300  | Pre-work PPE/site |
| work_ongoing | 0.65 0.18 150    | Green 300   | Active repair |
| sign_off     | 0.55 0.14 310    | Purple 300  | Awaiting client sign |
| payment      | 0.68 0.15 310    | Blue 300    | Payment pending |
| closed       | 0.48 0.08 260    | Zinc 300    | Complete & paid |
| rejected     | 0.55 0.22 25     | Red 300     | Job cancelled by customer |
| cancelled    | 0.42 0.06 260    | Slate 300   | Admin cancellation |
| escalated    | 0.65 0.22 25     | Red 200 (bold) | Safety/compliance issue |
| no_show      | 0.52 0.12 30     | Orange 200  | Tech failed to arrive |

## Core Palette

| Token       | Dark OKLCH       | Role |
| ----------- | ---------------- | ---- |
| background  | 0.14 0.012 260   | Page surface (0.14L dark navy) |
| card        | 0.18 0.015 260   | Elevated content containers |
| primary     | 0.72 0.16 55     | Warm amber for CTAs & navigation accents |
| accent      | 0.75 0.18 55     | Interactive highlights (same as primary) |
| foreground  | 0.93 0.008 260   | Body text on dark surfaces |
| muted       | 0.22 0.015 260   | Disabled, tertiary UI |
| destructive | 0.55 0.22 25     | Critical alerts, rejections, cancellations |
| border      | 0.28 0.018 260   | Container boundaries, dividers |

## Typography

- **Display:** Space Grotesk — Headlines, KPI labels, section titles; `font-bold tracking-tight`; hero `text-5xl`, h2 `text-3xl`, h3 `text-xl`
- **Body:** DM Sans — UI labels, table content, form fields, descriptions; `font-regular text-base`
- **Mono:** JetBrains Mono — Job IDs, GSTIN, error codes, financial values, timestamps; `font-mono text-xs/sm`
- **Scale hierarchy:** Display bold for emphasis, body regular for neutral, mono for data/IDs

## Elevation & Depth

No drop shadows (anti-pattern). Elevation via background color only: cards (0.18L) over content (0.14L); header/footer (0.16L) separate from main content. Borders (0.28L) define container boundaries. Header has bottom border, footer has top border, cards have border-top accent on critical elements.

## Structural Zones

| Zone    | Background | Border              | Notes |
| ------- | ---------- | ------------------- | ----- |
| Header  | 0.16L dark | 0.28L solid bottom  | Fixed top; logo, nav, search, user menu |
| Content | 0.14L dark | —                   | Scrollable main; tables, forms, charts |
| Section | 0.18L dark | 0.28L solid top     | Card containers; p-4, alternating row shading |
| Footer  | 0.16L dark | 0.28L solid top     | Fixed/sticky; pagination, help links, legal |
| Sidebar | 0.16L dark | 0.28L solid right   | Fixed left; role navigation, shortcuts |

## Spacing & Rhythm

Data-dense layouts prioritize information density: tables `gap-2 p-3`, cards `p-4`, section separation `gap-6`. No generous padding waste. Micro-interactions via `transition-smooth` (0.3s cubic-bezier). Row height 40-48px for readability in data-heavy dashboards.

## Component Patterns

- **Buttons:** Space Grotesk, amber primary accent (0.72L dark), no rounded corners (radius 0.5rem), full-width on mobile, `btn-primary`/`btn-secondary`/`btn-emergency` utilities
- **Status Badges:** 11-state semantic colors, inline-flex, text-xs, px-2.5 py-1, `status-{state}` utilities (pending/in-progress/safety-check/work-ongoing/sign-off/payment/closed/rejected/cancelled/escalated/no-show)
- **KPI Cards:** `kpi-card` (rounded border, bg-card, p-4, gap-2), `kpi-value` (display font, text-2xl bold), `kpi-label` (text-xs uppercase), `kpi-change` with color indicators
- **Data Tables:** `data-table` with `data-table-header`, `data-table-cell`, zebra striping via alternating row backgrounds (0.16L/0.18L), hover effects via `transition-smooth`
- **Timeline:** 11-step horizontal timeline with `timeline-dot` (h-4 w-4 rounded-full), `timeline-connector` (h-1 flex-1), state-color fill on active step, `timeline-label` showing job state name

## Motion & Transitions

- **Entrance:** Fade-in (opacity 0→100%, 0.3s) on page load; staggered +0.1s per table row
- **State Change:** 0.3s scale + color transition on status badge updates (`state-transition` keyframe)
- **Hover:** Color shift via `transition-smooth` on interactive elements (buttons, table rows)
- **Pulse:** Subtle pulse (opacity 70→100%) on pending/escalated items (`pulse-subtle` keyframe)
- **No bouncing, no carousels, no decorative effects — all motion is functional**

## Constraints

- No gradients on UI elements; only flat OKLCH colors
- Minimum contrast: AA+ (foreground-on-background ≥0.7L difference; verified in tokens)
- Dark mode exclusive for core dashboards; light mode available as accessibility fallback only
- No external image assets; SVG icons only, color-keyed to semantic tokens
- All color values raw OKLCH `L C H` (no hex, no rgb, no hsla)
- Max 2 font families (Space Grotesk + DM Sans + JetBrains Mono mono); no system font fallbacks

## Signature Detail

**11-State Job Lifecycle Timeline:** Horizontal timeline strip with semantic badge colors mapping each of 11 job states to visual progression (pending→gray, in_progress→amber, safety_check→orange, work_ongoing→green, sign_off→purple, payment→blue, closed→muted, rejected→red, cancelled→slate, escalated→bold-red, no_show→orange). Each state transitions via 0.3s fade + scale animation on status change; this timeline is the visual anchor differentiating AIEC from generic field-service platforms and communicates operational maturity to investors. Amber accent (0.72L 55°) signals trust in compliance-critical elevator services.

## Page Archetypes

1. **Admin Dashboard:** Header (fixed), sidebar (role nav), main grid of KPI cards (4-6 metrics), full job table (50+ rows), job detail panel (state override, financial breakdown, GST calc), footer (pagination)
2. **Client Portal:** Header, hero (booking CTA), 5-step wizard (building→elevator→issue→date→summary), emergency one-tap button, live job tracking (timeline + state updates), compliance vault (checklist items), footer
3. **Technician View:** Header, job list (status badges, sorted by priority), job execution flow (safety photo → checklist → work → sign → payment), earnings wallet (chart), footer
4. **Compliance:** Header, IS 17900:2025 checklist (checked/pending items), elevator asset registry (annual cert status), audit log, footer
5. **OEM Integration:** Header, API docs, job submission form, completed jobs feed (with completion reports), footer
