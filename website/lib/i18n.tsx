"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Localized } from "./site";

export type Lang = "en" | "fr";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick a string in the active language. */
  t: (en: string, fr: string) => string;
  /** Pick a localized record in the active language. */
  pick: (value: Localized) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("eow-lang");
    } catch {
      /* storage unavailable */
    }
    const initial: Lang =
      saved === "fr" || saved === "en"
        ? saved
        : (navigator.language || "").toLowerCase().startsWith("fr")
          ? "fr"
          : "en";
    if (initial !== lang) setLangState(initial);
    // Only on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("eow-lang", next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (en, fr) => (lang === "fr" ? fr : en),
      pick: (v) => (lang === "fr" ? v.fr : v.en),
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}

/**
 * Document metadata for a page, kept in sync with the active language.
 * React 19 hoists <title> and <meta> into <head> during server rendering and
 * updates them in place when the language changes, so the title is correct in
 * the server HTML for crawlers and after a client-side EN/FR switch.
 */
export function PageMeta({ meta }: { meta: { en: { title: string; desc: string }; fr: { title: string; desc: string } } }) {
  const { lang } = useLang();
  const m = meta[lang];
  // Every page title carries the foundation's name, once.
  const title = /Euleebene Global Outreach/.test(m.title) ? m.title : `${m.title} · Euleebene Global Outreach`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={m.desc} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={m.desc} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={m.desc} />
    </>
  );
}
