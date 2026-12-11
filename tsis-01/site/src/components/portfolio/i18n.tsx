import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  LANG_CODES,
  LOCALES,
  translations,
  type Lang,
  type Translation,
} from "@/content/translations";

const KEY = "portfolio-lang";
type Ctx = { lang: Lang; t: Translation; setLang: (l: Lang) => void };
const I18nContext = createContext<Ctx | null>(null);

/** Accept only a declared language code; the former `kz` spelling maps to `kk`. */
export function normalizeLang(value: string | null | undefined): Lang | null {
  if (!value) return null;
  const code = value.trim().toLowerCase().replace(/^kz$/, "kk");
  return (LANG_CODES as string[]).includes(code) ? (code as Lang) : null;
}

function langFromQuery(): Lang | null {
  try {
    return normalizeLang(new URLSearchParams(window.location.search).get("lang"));
  } catch (error) {
    console.error("Could not read the language from the address.", error);
    return null;
  }
}

function rememberLang(lang: Lang) {
  try {
    window.localStorage.setItem(KEY, lang);
  } catch (error) {
    console.error("Could not save the language preference.", error);
  }
}

/** Keep the address shareable: same document, no reload, no history entry. */
function reflectLangInUrl(lang: Lang) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", LOCALES[lang].htmlLang);
    window.history.replaceState(window.history.state, "", url.toString());
  } catch (error) {
    console.error("Could not write the language to the address.", error);
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const fromAddress = langFromQuery();
    if (fromAddress) {
      setLangState(fromAddress);
      rememberLang(fromAddress);
      return;
    }
    try {
      const saved = window.localStorage.getItem(KEY);
      const normalized = normalizeLang(saved);
      if (normalized) {
        setLangState(normalized);
        if (saved !== normalized) rememberLang(normalized);
      }
    } catch (error) {
      console.error("Could not read the saved language preference.", error);
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = LOCALES[lang].htmlLang;
    document.title = translations[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations[lang].meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", translations[lang].meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", translations[lang].meta.description);
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    rememberLang(l);
    reflectLangInUrl(l);
  };
  return (
    <I18nContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
