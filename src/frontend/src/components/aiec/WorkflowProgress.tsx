/**
 * Two forms of the same data. Ring for the customer — one number, one
 * stage name, emotionally legible. On track: silent, no noise.
 * Source: 01_AIEC_UX_Architecture.md §3.13.
 */
export function ProgressRing({
  pct,
  stageLabel,
  size = 180,
}: {
  pct: number;
  stageLabel: string;
  size?: number;
}) {
  const r = (size - 20) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct / 100);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`${pct}% ${stageLabel}`}
    >
      <title>{`${pct}% — ${stageLabel}`}</title>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-muted"
        strokeWidth={10}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-aiec-accent-2 transition-[stroke-dashoffset]"
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transitionDuration: "var(--aiec-motion-progress)" }}
      />
      <text
        x="50%"
        y="46%"
        textAnchor="middle"
        className="fill-foreground text-[1.7rem] font-extrabold"
      >
        {pct}%
      </text>
      <text
        x="50%"
        y="60%"
        textAnchor="middle"
        className="fill-muted-foreground text-[0.7rem] font-semibold uppercase tracking-wide"
      >
        {stageLabel}
      </text>
    </svg>
  );
}
