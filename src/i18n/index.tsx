import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fr" | "en" | "ar";
export type L = { fr: string; en: string; ar: string };

export const l = (fr: string, en: string, ar: string): L => ({ fr, en, ar });

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
  { code: "ar", label: "العربية", short: "ع" },
];

const STORAGE_KEY = "imen-lang";

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: (value: L) => string; dir: "ltr" | "rtl" };

const LangContext = createContext<Ctx | null>(null);

const isLang = (v: unknown): v is Lang => v === "fr" || v === "en" || v === "ar";

export function LangProvider({ children }: { children: ReactNode }) {
  // French is the default and what the server renders; a saved choice applies after load.
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: (v) => v[lang], dir: lang === "ar" ? "rtl" : "ltr" }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
