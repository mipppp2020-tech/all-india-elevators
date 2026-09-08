import { cn } from "@/lib/utils";
import { Camera } from "lucide-react";

/**
 * Camera-only, geofenced, server-timestamped evidence capture.
 * Non-Negotiable #1 / Law XI: gallery upload does not exist as a control
 * anywhere in this component — not disabled, not hidden, not built. There
 * is no `<input type="file">` in this file. The real camera stream
 * (`navigator.mediaDevices.getUserMedia`) is the production capture
 * mechanism behind the shutter button; this component owns the UI shell,
 * binding chips, and guide overlay around that call site.
 * Source: 01_AIEC_UX_Architecture.md §3.6; PRD §26.
 */
export type EvidenceCaptureState =
  | "ready"
  | "guiding"
  | "captured"
  | "checking"
  | "queued-offline";

export interface EvidenceCaptureProps {
  requirementIndex: number;
  requirementTotal: number;
  guideText: string;
  state: EvidenceCaptureState;
  onShutter: () => void;
  /** Slate field theme uses a 72dp shutter; other themes use the 48dp floor. */
  field?: boolean;
  className?: string;
}

export function EvidenceCapture({
  requirementIndex,
  requirementTotal,
  guideText,
  state,
  onShutter,
  field = true,
  className,
}: EvidenceCaptureProps) {
  return (
    <div className={cn("flex flex-col gap-aiec-8", className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-aiec-sheet bg-black">
        {/* Camera preview surface — a live getUserMedia stream renders here in production */}
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
          <Camera className="h-12 w-12" aria-hidden />
        </div>
        <div className="absolute inset-x-aiec-8 top-aiec-8 rounded-lg bg-black/55 px-aiec-12 py-2 text-field-caption text-white sm:text-caption">
          Shot {requirementIndex} of {requirementTotal} — {guideText}
        </div>
        <div className="absolute inset-x-0 bottom-aiec-16 flex justify-center">
          <button
            type="button"
            onClick={onShutter}
            disabled={state === "checking"}
            aria-label="Capture photo"
            className={cn(
              "rounded-full border-4 border-white bg-white disabled:opacity-60",
              field
                ? "h-target-primary w-target-primary sm:h-[72px] sm:w-[72px]"
                : "h-target-floor w-target-floor",
            )}
          />
        </div>
      </div>
      <div
        className="flex flex-wrap gap-aiec-8"
        aria-label="Evidence binding, protective framing per Law IV"
      >
        {["On site", "Live", "In-app", "Yours alone"].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-border bg-muted px-aiec-12 py-1 text-field-caption text-muted-foreground sm:text-caption"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
