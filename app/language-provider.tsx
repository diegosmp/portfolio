"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "pt" | "en";

const LanguageContext = createContext<{
  language: Language;
  toggleLanguage: () => void;
} | null>(null);

const storageKey = "dev-hideout-language";
const changeEvent = "dev-hideout-language-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function getSnapshot(): Language {
  return window.localStorage.getItem(storageKey) === "en" ? "en" : "pt";
}

function getServerSnapshot(): Language {
  return "pt";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
  }, [language]);

  function toggleLanguage() {
    window.localStorage.setItem(storageKey, language === "pt" ? "en" : "pt");
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
