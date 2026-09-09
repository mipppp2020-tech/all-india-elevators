import {
  EvidenceCapture,
  type EvidenceCaptureState,
  LanguageSwitch,
  SafetyOverride,
} from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useQcChecklist, useSignQcReport } from "@/hooks/aiec/useAiecData";
import { cn } from "@/lib/utils";
import {
  QC_DEFECT_BONUS,
  QC_REPORT_FEE,
  type QcVerdict,
} from "@/mocks/aiecData";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const VERDICTS: QcVerdict[] = ["PASS", "CONDITIONAL", "FAIL"];
const VERDICT_KEY: Record<QcVerdict, string> = {
  PASS: "qc.verdictPass",
  CONDITIONAL: "qc.verdictConditional",
  FAIL: "qc.verdictFail",
};

type Screen = "checklist" | "summary" | "signed";

/**
 * QC Inspector — Gate 2 pre-install clearance, Slate theme (judicial
 * variant). Law VII exception 1: PASS/CONDITIONAL/FAIL are visually
 * identical — same size, weight, border, no colour advantage for passing.
 * A photo is mandatory for every item; a note is mandatory unless PASS.
 * Source: 01_AIEC_UX_Architecture.md Part 2; QC.dc.html canvas artboard;
 * AIEC_Platform_Master_PRD.md §14.1 (checklist groups, ₹450/₹150 figures).
 */
export default function QcApp() {
  const { t } = useTranslation();
  const { data: checklist, isLoading } = useQcChecklist();
  const signReport = useSignQcReport();

  const [screen, setScreen] = useState<Screen>("checklist");
  const [index, setIndex] = useState(0);
  const [verdicts, setVerdicts] = useState<Record<string, QcVerdict>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [captureState, setCaptureState] =
    useState<EvidenceCaptureState>("ready");
  const [signedAllPass, setSignedAllPass] = useState(false);

  if (isLoading || !checklist) {
    return (
      <div className="mx-auto max-w-md space-y-aiec-12 p-aiec-24">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="aspect-[4/5] w-full rounded-aiec-sheet" />
      </div>
    );
  }

  const item = checklist[index];
  const verdict = verdicts[item.id];
  const note = notes[item.id] ?? "";
  const noteOk = verdict === "PASS" || note.trim().length > 0;
  const canProceed =
    captureState === "captured" && verdict !== undefined && noteOk;

  const handleShutter = () => {
    setCaptureState("checking");
    setTimeout(() => setCaptureState("captured"), 500);
  };

  const handleNext = () => {
    if (index < checklist.length - 1) {
      setIndex(index + 1);
      setCaptureState("ready");
    } else {
      setScreen("summary");
    }
  };

  const handleSign = () => {
    signReport.mutate(verdicts, {
      onSuccess: (result) => {
        setSignedAllPass(result.allPass);
        setScreen("signed");
      },
    });
  };

  if (screen === "summary" || screen === "signed") {
    const reworkItems = checklist.filter((c) => verdicts[c.id] !== "PASS");
    const allPass = reworkItems.length === 0;

    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col gap-aiec-16 bg-background p-aiec-24">
        <div className="flex items-center justify-between">
          <h1 className="text-title font-bold text-foreground">
            {t(screen === "signed" ? "qc.signedTitle" : "qc.summaryTitle")}
          </h1>
          <LanguageSwitch />
        </div>

        <p className="text-body text-foreground">
          {allPass
            ? t("qc.summaryAllPass", { total: checklist.length })
            : t("qc.summaryRework", {
                count: reworkItems.length,
                total: checklist.length,
              })}
        </p>

        {reworkItems.length > 0 && (
          <ul className="flex flex-col gap-aiec-8">
            {reworkItems.map((c) => (
              <li
                key={c.id}
                className="rounded-aiec-card border border-border bg-card p-aiec-12 text-caption text-foreground"
              >
                <span className="font-semibold">{verdicts[c.id]}</span> ·{" "}
                {c.group} — {c.name}
                {notes[c.id] && (
                  <p className="mt-1 text-muted-foreground">{notes[c.id]}</p>
                )}
              </li>
            ))}
          </ul>
        )}

        {screen === "summary" ? (
          <button
            type="button"
            onClick={handleSign}
            disabled={signReport.isPending}
            className="mt-auto h-target-primary rounded-full bg-primary text-body font-bold text-primary-foreground disabled:opacity-60"
          >
            {t("qc.signAndSubmit")}
          </button>
        ) : (
          <div className="mt-auto rounded-aiec-card bg-card p-aiec-16 text-caption text-foreground">
            {signedAllPass ? t("qc.signedAllPass") : t("qc.signedRework")}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col gap-aiec-8 bg-background p-aiec-16 pb-aiec-32">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-field-caption text-muted-foreground sm:text-micro">
            {t("qc.itemOf", {
              n: index + 1,
              total: checklist.length,
              group: item.group,
            })}
          </p>
          <p className="text-field-body font-semibold text-foreground sm:text-body">
            {item.name}
          </p>
        </div>
        <LanguageSwitch />
      </div>

      <div className="flex gap-aiec-8">
        {(["referenceCorrect", "referenceIncorrect"] as const).map((key) => (
          <div
            key={key}
            className="flex h-28 flex-1 items-center justify-center rounded-aiec-card border border-border bg-muted text-center text-field-caption text-muted-foreground sm:text-caption"
          >
            {t(`qc.${key}`)}
          </div>
        ))}
      </div>

      <EvidenceCapture
        requirementIndex={1}
        requirementTotal={1}
        guideText={t("qc.yourPhoto")}
        state={captureState}
        onShutter={handleShutter}
      />

      <p className="text-field-caption text-muted-foreground sm:text-caption">
        {t("qc.noteRequired")}
      </p>

      <div className="grid grid-cols-3 gap-aiec-8">
        {VERDICTS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVerdicts((prev) => ({ ...prev, [item.id]: v }))}
            aria-pressed={verdict === v}
            className={cn(
              "h-16 rounded-aiec-card border-2 text-field-caption font-bold text-foreground sm:text-body",
              verdict === v
                ? "border-foreground bg-secondary"
                : "border-border bg-muted",
            )}
          >
            {t(VERDICT_KEY[v])}
          </button>
        ))}
      </div>

      {verdict && verdict !== "PASS" && (
        <Textarea
          value={note}
          onChange={(e) =>
            setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
          }
          placeholder={t("qc.notePlaceholder")}
          className="min-h-20"
        />
      )}

      <p className="text-micro text-muted-foreground">
        {t("qc.equalWeightNote")}
      </p>

      <button
        type="button"
        onClick={handleNext}
        disabled={!canProceed}
        className="h-target-primary rounded-full bg-primary text-body font-bold text-primary-foreground disabled:opacity-40"
      >
        {t("qc.next")}
      </button>

      <p className="text-center text-micro text-muted-foreground">
        {t("qc.earnings", { fee: QC_REPORT_FEE, bonus: QC_DEFECT_BONUS })}
      </p>

      <SafetyOverride
        onTrigger={() => {}}
        className="fixed bottom-aiec-24 right-aiec-16"
      />
    </div>
  );
}
