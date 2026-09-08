import { cn } from "@/lib/utils";
import { useMemo } from "react";

/**
 * The triple-key container unlock. All three keys must land within the
 * same 5-minute window and geofence. There is NO override at any level —
 * not Admin, not Owner — and 2-of-3 shows no partial-progress affordance.
 * The manual is explicit that the UI must not imply one exists.
 * Source: PRD §18; 01_AIEC_UX_Architecture.md §3.5.
 */
export interface TripleKeyPanelProps {
  key1Valid: boolean;
  key2Valid: boolean;
  /** Key 3 is never user-settable — it auto-approves only if 1+2 are valid
   * and 90% payment is confirmed. There is no code path to set it directly. */
  paymentConfirmed: boolean;
  className?: string;
}

export function TripleKeyPanel({
  key1Valid,
  key2Valid,
  paymentConfirmed,
  className,
}: TripleKeyPanelProps) {
  const key3Valid = key1Valid && key2Valid && paymentConfirmed;
  const count = [key1Valid, key2Valid, key3Valid].filter(Boolean).length;

  const status = useMemo(() => {
    if (count === 3) {
      return {
        text: "Unlock in 3 · 2 · 1",
        sub: "All three keys valid within the same 5-minute window and geofence.",
        tone: "complete" as const,
      };
    }
    if (count === 2) {
      return {
        text: "Lock stays sealed — 2 of 3",
        sub: "No override exists at any level. No partial progress. The sequence must complete or reset.",
        tone: "blocked" as const,
      };
    }
    if (count === 1) {
      return {
        text: "Lock stays sealed — 1 of 3",
        sub: "Waiting on the remaining keys, same window.",
        tone: "waiting" as const,
      };
    }
    return { text: "Container locked", sub: null, tone: "waiting" as const };
  }, [count]);

  const keys = [
    {
      n: 1,
      label: "Customer OTP",
      sub: "SMS to registered number",
      valid: key1Valid,
    },
    {
      n: 2,
      label: "Technician biometric",
      sub: "Fingerprint + geofence",
      valid: key2Valid,
    },
    {
      n: 3,
      label: "System approval",
      sub: "Automatic only if Keys 1+2 are valid and 90% is paid",
      valid: key3Valid,
    },
  ];

  return (
    <section
      aria-label="Triple-key container unlock"
      className={cn(
        "rounded-aiec-sheet border border-border bg-card p-aiec-24",
        className,
      )}
    >
      <div className="flex flex-col gap-aiec-12">
        {keys.map((k) => (
          <div
            key={k.n}
            className={cn(
              "flex items-center gap-aiec-16 rounded-aiec-card border p-aiec-16",
              k.valid
                ? "border-aiec-accent bg-aiec-accent/10"
                : "border-border bg-background",
            )}
          >
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-body font-extrabold",
                k.valid
                  ? "bg-aiec-accent text-aiec-surface"
                  : "bg-muted text-muted-foreground",
              )}
              aria-hidden
            >
              {k.n}
            </div>
            <div className="flex-1">
              <p className="text-body font-semibold text-foreground">
                {k.label}
              </p>
              <p className="text-caption text-muted-foreground">{k.sub}</p>
            </div>
            <span aria-hidden>{k.valid ? "✅" : "⏳"}</span>
          </div>
        ))}
      </div>

      <div className="mt-aiec-16 border-t border-border pt-aiec-16">
        <div
          className={cn(
            "rounded-aiec-card border p-aiec-16 text-center",
            status.tone === "complete" &&
              "border-aiec-accent bg-aiec-accent/10",
            status.tone === "blocked" &&
              "border-lifecycle-blocked bg-lifecycle-blocked/10",
            status.tone === "waiting" && "border-border bg-muted",
          )}
        >
          <p
            className={cn(
              "text-body font-extrabold",
              status.tone === "complete" && "text-aiec-accent",
              status.tone === "blocked" && "text-lifecycle-blocked",
            )}
          >
            {status.text}
          </p>
          {status.sub && (
            <p className="mt-1 text-caption text-muted-foreground">
              {status.sub}
            </p>
          )}
        </div>
      </div>

      {/* Deliberately absent: a "2 of 3" progress bar, any override or
          admin-bypass affordance. The manual states the UI must not imply
          one exists — do not add either, even for a "quick fix." */}
    </section>
  );
}
