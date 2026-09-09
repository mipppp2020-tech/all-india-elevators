import type { AiecLanguage } from "@/i18n";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

/**
 * Law 6: instant, non-destructive, total. Globe icon, top bar, every
 * screen. Switching a react-i18next language is a synchronous re-render
 * against already-loaded bundles — no remount, so in-progress form state
 * (held in component state, untouched by this switch) is never lost.
 * Source: 01_AIEC_UX_Architecture.md §3.23.
 */
const LANGS: { code: AiecLanguage; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "mr", label: "मर" },
  { code: "hi", label: "हि" },
];

export function LanguageSwitch({ className }: { className?: string }) {
  const { i18n } = useTranslation();

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full border border-border bg-card p-1",
        className,
      )}
    >
      <Globe className="ml-1.5 h-3.5 w-3.5 text-muted-foreground" aria-hidden />
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => i18n.changeLanguage(l.code)}
          aria-pressed={i18n.language === l.code}
          className={cn(
            "rounded-full px-2 py-0.5 text-micro font-semibold",
            i18n.language === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground",
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
