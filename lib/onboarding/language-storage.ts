import { isSupportedLanguage } from "./languages";
import type { InterfaceLanguage } from "@/types/onboarding";

const STORAGE_KEY = "schemematch.interfaceLanguage";

export function storeLanguage(language?: InterfaceLanguage) {
  if (typeof window === "undefined" || !language) {
    return;
  }

  window.sessionStorage.setItem(STORAGE_KEY, language);
}

export function readStoredLanguage(): InterfaceLanguage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  const stored = window.sessionStorage.getItem(STORAGE_KEY);
  return stored && isSupportedLanguage(stored) ? stored : undefined;
}
