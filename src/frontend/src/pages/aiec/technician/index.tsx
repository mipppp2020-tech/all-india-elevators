import {
  EvidenceCapture,
  type EvidenceCaptureState,
  LanguageSwitch,
  MoneyMeter,
  SafetyOverride,
  VerificationResult,
} from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useEvidenceRejection,
  useTechnicianStep,
} from "@/hooks/aiec/useAiecData";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type ScreenState = "step" | "rejected" | "frozen";

export default function TechnicianApp() {
  const { t } = useTranslation();
  const { data: step, isLoading } = useTechnicianStep();
  const [screen, setScreen] = useState<ScreenState>("step");
  const [captureState, setCaptureState] =
    useState<EvidenceCaptureState>("ready");
  const { data: rejection } = useEvidenceRejection(screen !== "step");

  const handleShutter = () => {
    setCaptureState("checking");
    setTimeout(() => {
      setCaptureState("captured");
      setScreen("rejected"); // demo path: show the fail/appeal flow every time
    }, 600);
  };

  // Demo stand-in for the real emergency dispatch call (admin call + location
  // + nearest hospital + emergency contact + incident record + insurance
  // claim). Backend-integration work, out of scope for this frontend-only round.
  const handleSos = () => {};

  if (isLoading || !step) {
    return (
      <div className="mx-auto max-w-md space-y-aiec-12 p-aiec-24">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="aspect-[4/5] w-full rounded-aiec-sheet" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background pb-aiec-32">
      <header className="flex items-center justify-between px-aiec-16 pt-aiec-16">
        <div>
          <p className="text-field-caption text-muted-foreground sm:text-caption">
            {t("technician.stepOf", {
              n: step.stepNumber,
              total: step.stepTotal,
              name: step.stepName,
            })}
          </p>
          {screen === "step" && (
            <p className="text-field-body font-semibold text-foreground sm:text-body">
              🔓{" "}
              {t("technician.stepUnlocked", {
                n: step.stepNumber - 1,
                time: step.unlockedAt,
              })}
            </p>
          )}
        </div>
        <LanguageSwitch />
      </header>

      <MoneyMeter
        today="₹280"
        week="₹2,940"
        pending="₹840"
        cleared="₹2,100"
        className="mt-aiec-16"
      />

      <div className="mx-auto max-w-md p-aiec-16">
        {screen === "step" && (
          <>
            <EvidenceCapture
              requirementIndex={step.requirementIndex}
              requirementTotal={step.requirementTotal}
              guideText={step.guideText}
              state={captureState}
              onShutter={handleShutter}
            />
            <div className="mt-aiec-16 rounded-aiec-card border-2 border-foreground bg-card p-aiec-12">
              <p className="text-field-body font-extrabold text-foreground sm:text-body">
                {t("technician.harnessMandatory")}
              </p>
            </div>
            <p className="mt-aiec-8 text-field-caption text-muted-foreground sm:text-caption">
              {step.amount} {t("technician.moneyOnVerify")} ·{" "}
              {t("technician.nextStepLocked", {
                n: step.stepNumber + 1,
                count: step.requirementTotal,
              })}
            </p>
          </>
        )}

        {screen === "rejected" && rejection && (
          <VerificationResult
            status="fail"
            instruction={rejection.instruction}
            reason={rejection.reason}
            retriesLeft={rejection.retriesLeft}
            heldAmount={rejection.heldAmount}
            onRetake={() => {
              setCaptureState("ready");
              setScreen("step");
            }}
            onAppeal={() => setScreen("frozen")}
          />
        )}

        {screen === "frozen" && rejection && (
          <VerificationResult
            status="frozen"
            appealClockLabel={rejection.appealClockLabel}
            heldAmount={rejection.heldAmount}
            note={t("technician.frozenBody", { n: 2 })}
          />
        )}
      </div>

      <SafetyOverride
        onTrigger={handleSos}
        className="fixed bottom-aiec-24 right-aiec-16"
      />
    </div>
  );
}
