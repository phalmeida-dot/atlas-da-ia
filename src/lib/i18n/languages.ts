export type LangCode =
  | "pt-BR"
  | "pt-PT"
  | "en"
  | "es"
  | "fr"
  | "it"
  | "de"
  | "ru"
  | "zh"
  | "ja"
  | "ko"
  | "ar"
  | "hi";

export interface Language {
  code: LangCode;
  label: string;
  nativeLabel: string;
  flag: string;
  rtl?: boolean;
  /** Full name used for AI translation prompts */
  promptName: string;
}

export const DEFAULT_LANG: LangCode = "pt-BR";

export const LANGUAGES: Language[] = [
  { code: "pt-BR", label: "Português (Brasil)", nativeLabel: "Português (Brasil)", flag: "🇧🇷", promptName: "Brazilian Portuguese" },
  { code: "pt-PT", label: "Português (Portugal)", nativeLabel: "Português (Portugal)", flag: "🇵🇹", promptName: "European Portuguese (Portugal)" },
  { code: "en",    label: "Inglês",    nativeLabel: "English",       flag: "🇺🇸", promptName: "English" },
  { code: "es",    label: "Espanhol",  nativeLabel: "Español",       flag: "🇪🇸", promptName: "Spanish" },
  { code: "fr",    label: "Francês",   nativeLabel: "Français",      flag: "🇫🇷", promptName: "French" },
  { code: "it",    label: "Italiano",  nativeLabel: "Italiano",      flag: "🇮🇹", promptName: "Italian" },
  { code: "de",    label: "Alemão",    nativeLabel: "Deutsch",       flag: "🇩🇪", promptName: "German" },
  { code: "ru",    label: "Russo",     nativeLabel: "Русский",       flag: "🇷🇺", promptName: "Russian" },
  { code: "zh",    label: "Chinês",    nativeLabel: "中文",           flag: "🇨🇳", promptName: "Simplified Chinese" },
  { code: "ja",    label: "Japonês",   nativeLabel: "日本語",         flag: "🇯🇵", promptName: "Japanese" },
  { code: "ko",    label: "Coreano",   nativeLabel: "한국어",         flag: "🇰🇷", promptName: "Korean" },
  { code: "ar",    label: "Árabe",     nativeLabel: "العربية",        flag: "🇸🇦", promptName: "Arabic", rtl: true },
  { code: "hi",    label: "Hindi",     nativeLabel: "हिन्दी",          flag: "🇮🇳", promptName: "Hindi" },
];

export function getLanguage(code: string): Language {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}