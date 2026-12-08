import { createContext, useContext, useEffect, useState } from 'react';
import fr from '../locales/fr';
import en from '../locales/en';
import es from '../locales/es';

const translations = { fr, en, es };
const LANGS = ['fr', 'en', 'es'];

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('fr');

  // La langue choisie est gardée d'une page à l'autre (avant, chaque changement de page repassait en français).
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wd-lang');
      if (LANGS.includes(saved)) setLangState(saved);
    } catch (e) {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem('wd-lang', l); } catch (e) {}
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
      value = value?.[k];
    }
    return value ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
