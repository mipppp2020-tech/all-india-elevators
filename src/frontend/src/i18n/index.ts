import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import hi from "./hi.json";
import mr from "./mr.json";

export type AiecLanguage = "en" | "mr" | "hi";

const STORAGE_KEY = "aiec_lang";

function getStoredLanguage(): AiecLanguage {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "mr" || stored === "hi" || stored === "en") return stored;
  } catch {
    // localStorage unavailable — fall through to default
  }
  return "en";
}

// Law 6: switching language is instant and never destructive to in-progress
// form state. i18next's default keeps all three bundles loaded at once
// (no network fetch mid-session), so a switch is a synchronous re-render,
// never a remount that would drop form state.
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    mr: { translation: mr },
    hi: { translation: hi },
  },
  lng: getStoredLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnNull: false,
});

i18n.on("languageChanged", (lng) => {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // best-effort persistence only
  }
  document.documentElement.lang = lng;
});

export default i18n;
