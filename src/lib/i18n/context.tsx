import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DEFAULT_LANG, getLanguage, LANGUAGES, type LangCode } from "./languages";

const STORAGE_KEY = "atlas.lang";
const CACHE_KEY_PREFIX = "atlas.i18n.cache.";

interface I18nContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  /** Synchronously returns a translation if known, otherwise the Portuguese source. */
  t: (text: string) => string;
  /** Subscribe — re-render when translations are filled in. */
  version: number;
  /** A tradução automática por IA não existe mais nesta versão. */
  translationOffline: true;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/** In-memory translation map per language code. Loaded from localStorage on init. */
function loadCache(lang: LangCode): Map<string, string> {
  if (typeof window === "undefined") return new Map();
  try {
    const raw = window.localStorage.getItem(CACHE_KEY_PREFIX + lang);
    if (!raw) return new Map();
    const obj = JSON.parse(raw) as Record<string, string>;
    return new Map(Object.entries(obj));
  } catch {
    return new Map();
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(DEFAULT_LANG);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LANGUAGES.some((l) => l.code === saved)) setLangState(saved as LangCode);
    } catch { /* Storage unavailable: keep the default language. */ }
  }, []);
  const [version, setVersion] = useState(0);
  const cacheRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    cacheRef.current = loadCache(lang);
    setVersion((v) => v + 1);
    if (typeof document !== "undefined") {
      const meta = getLanguage(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = meta.rtl ? "rtl" : "ltr";
    }
  }, [lang]);

  const t = useCallback(
    (text: string): string => {
      if (!text) return text;
      if (lang === DEFAULT_LANG) return text;
      // Só devolve o que já estava salvo neste dispositivo. Não pede tradução nova.
      return cacheRef.current.get(text) ?? text;
    },
    [lang],
  );

  const setLang = useCallback((code: LangCode) => {
    setLangState(code);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, code);
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t, version, translationOffline: true }),
    [lang, setLang, t, version],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

/** Hook: translate one string. Re-renders when ready. */
export function useT(text: string): string {
  const { t, version } = useI18n();
  return useMemo(() => t(text), [t, text, version]);
}

/** Hook: translate many strings at once. */
export function useTMany<T extends readonly string[]>(texts: T): string[] {
  const { t, version } = useI18n();
  return useMemo(() => texts.map((s) => t(s)), [t, texts, version]);
}

/** Component: translate child text. */
export function T({ children }: { children: string }) {
  return <span className="contents" data-no-translate>{useT(children)}</span>;
}
