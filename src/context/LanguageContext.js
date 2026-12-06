import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import en from "../locales/en";
import ar from "../locales/ar";

const STORAGE_KEY = "lang";
const DEFAULT_LANG = "en";
const dictionaries = { en, ar };

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && dictionaries[saved]) return saved;
  } catch (e) {
  }
  return DEFAULT_LANG;
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);
  const t = dictionaries[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = t.lang;
    root.dir = t.dir;
    document.title = t.meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
    }
  }, [lang, t]);

  const toggleLang = useCallback(
    () => setLang((prev) => (prev === "en" ? "ar" : "en")),
    []
  );

  const value = useMemo(
    () => ({ lang, t, isRtl: t.dir === "rtl", setLang, toggleLang }),
    [lang, t, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}