import { cn } from "@/lib/utils";

/**
 * The AI's verdict — the most emotionally consequential card in the app.
 * On fail: four mandatory blocks in fixed order (specific instruction,
 * reference/your-photo pair, retries-left + money-held, retake + AppealPath).
 * AppealPath (Law V) is a REQUIRED child of every negative verdict — one
 * tap, no form, worker paid while it's open. Never the word "rejected" in
 * worker-facing copy; never a confidence score shown to a worker.
 * Source: 01_AIEC_UX_Architecture.md §3.7, §3.8.
 */
export interface VerificationResultFailProps {
  status: "fail";
  instruction: string;
  reason: string;
  retriesLeft: number;
  heldAmount: string;
  onRetake: () => void;
  onAppeal: () => void;
}

export interface VerificationResultFrozenProps {
  status: "frozen";
  appealClockLabel: string;
  heldAmount: string;
  note: string;
}

export type VerificationResultProps = (
  | VerificationResultFailProps
  | VerificationResultFrozenProps
) & { className?: string };

export function VerificationResult(props: VerificationResultProps) {
  if (props.status === "frozen") {
    return (
      <div
        className={cn(
          "rounded-aiec-card border border-lifecycle-installing bg-lifecycle-installing/10 p-aiec-16",
          props.className,
        )}
      >
        <div className="flex items-baseline justify-between">
          <span className="text-field-body font-bold sm:text-body">
            Appeal open
          </span>
          <span className="aiec-tabular-nums text-field-body font-bold sm:text-body">
            {props.appealClockLabel}
          </span>
        </div>
        <p className="mt-2 text-field-caption text-muted-foreground sm:text-caption">
          {props.note}
        </p>
        <div className="mt-aiec-12 flex items-center justify-between rounded-lg border border-border bg-card px-aiec-12 py-aiec-8">
          <span className="aiec-tabular-nums text-field-body font-semibold sm:text-body">
            {props.heldAmount}
          </span>
          <span className="text-field-caption text-muted-foreground sm:text-caption">
            held, under review
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-aiec-16", props.className)}>
      <p className="text-field-caption text-foreground sm:text-body">
        {props.instruction}
      </p>

      <div className="grid grid-cols-2 gap-aiec-8">
        <div>
          <p className="mb-1 text-field-caption text-muted-foreground sm:text-micro">
            Reference
          </p>
          <div className="aspect-square rounded-lg border border-border bg-muted" />
        </div>
        <div>
          <p className="mb-1 text-field-caption text-muted-foreground sm:text-micro">
            Your photo
          </p>
          <div className="aspect-square rounded-lg border border-border bg-black" />
        </div>
      </div>

      <p className="text-field-caption text-muted-foreground sm:text-caption">
        {props.reason}
      </p>

      <div className="rounded-lg border border-border bg-muted p-aiec-12">
        <p className="text-field-body font-semibold sm:text-body">
          {props.retriesLeft} {props.retriesLeft === 1 ? "retry" : "retries"}{" "}
          left
        </p>
        <p className="text-field-caption text-muted-foreground sm:text-caption">
          {props.heldAmount} is still held, not lost.
        </p>
      </div>

      <div className="flex flex-col gap-aiec-8">
        <button
          type="button"
          onClick={props.onRetake}
          className="h-target-primary rounded-full bg-primary text-field-body font-bold text-primary-foreground sm:h-12 sm:text-body"
        >
          Retake
        </button>
        {/* AppealPath — mandatory, one tap, no form */}
        <button
          type="button"
          onClick={props.onAppeal}
          className="h-target-primary rounded-full border-2 border-primary text-field-body font-semibold text-primary sm:h-12 sm:text-body"
        >
          This is correct — ask a person
        </button>
      </div>
    </div>
  );
}
