import type { InterfaceLanguage } from "@/types/onboarding";

export type LanguageOption = {
  code: InterfaceLanguage;
  label: string;
  nativeLabel: string;
  helper: string;
};

export const languageOptions: LanguageOption[] = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
    helper: "Interface language for this prototype."
  },
  {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    helper: "इंटरफेस भाषा. Demo scheme content is not fully translated yet."
  }
];

export function isSupportedLanguage(value: string): value is InterfaceLanguage {
  return languageOptions.some((language) => language.code === value);
}
