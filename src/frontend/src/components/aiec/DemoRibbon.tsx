import { useTranslation } from "react-i18next";

/**
 * Law X / Part 0.8: demo mode is a sales surface, designed with the same
 * care as the customer's progress ring — a deliberate brand element, not a
 * warning banner. Persistent, cannot be dismissed.
 * Source: 01_AIEC_UX_Architecture.md §3.25.
 */
export function DemoRibbon({ onConvert }: { onConvert?: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between gap-aiec-16 bg-aiec-demo px-aiec-16 py-2 text-white">
      <span className="text-micro font-extrabold uppercase tracking-wide">
        {t("common.demoMode")}
      </span>
      {onConvert && (
        <button
          type="button"
          onClick={onConvert}
          className="text-micro font-semibold underline"
        >
          {t("common.demoConversion")} →
        </button>
      )}
    </div>
  );
}
