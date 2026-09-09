import { cn } from "@/lib/utils";
import { useCallback, useRef, useState } from "react";

/**
 * SOS. Permanently present in the reachable thumb zone on every technician/QC
 * screen, exempt from the one-dominant-action law. Two-stage to prevent
 * pocket-fires: the second stage is a 500ms hold, never a confirmation
 * dialog — a person on a ladder cannot read a modal. Reserved safety red
 * (`--aiec-safety`) is used here and nowhere else in the product.
 * Source: 01_AIEC_UX_Architecture.md §3.24.
 */
const HOLD_MS = 500;

export function SafetyOverride({
  onTrigger,
  className,
}: { onTrigger: () => void; className?: string }) {
  const [holding, setHolding] = useState(false);
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startHold = useCallback(() => {
    if (!armed) {
      setArmed(true);
      return;
    }
    setHolding(true);
    timer.current = setTimeout(() => {
      setHolding(false);
      setArmed(false);
      onTrigger();
    }, HOLD_MS);
  }, [armed, onTrigger]);

  const cancelHold = useCallback(() => {
    setHolding(false);
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <button
      type="button"
      aria-label={
        armed ? "Hold to confirm SOS" : "SOS — tap then hold to confirm"
      }
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      className={cn(
        "flex h-target-sos w-target-sos shrink-0 items-center justify-center rounded-full bg-aiec-safety text-body font-extrabold text-white shadow-lg transition-transform",
        holding && "scale-95",
        className,
      )}
      style={{ transitionDuration: "var(--aiec-motion-micro)" }}
    >
      {armed ? "HOLD" : "SOS"}
    </button>
  );
}
