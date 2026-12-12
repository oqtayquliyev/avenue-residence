import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS, type TranslationSchema } from '../i18n/translations';
import type { InquiryContextPrefill, Lang, PageId } from '../types/cms';

const STORAGE_KEY = 'avenue_residence_lang';

const PAGE_SLUGS: Record<PageId, string> = {
  home: '',
  about: 'about',
  apartments: 'apartments',
  infrastructure: 'infrastructure',
  gallery: 'gallery',
  location: 'location',
  investment: 'investment',
  progress: 'progress',
  news: 'news',
  contact: 'contact',
  admin: 'admin',
};

const SLUG_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  about: 'about',
  layihe: 'about',
  apartments: 'apartments',
  menziller: 'apartments',
  infrastructure: 'infrastructure',
  infrastruktur: 'infrastructure',
  gallery: 'gallery',
  qalereya: 'gallery',
  location: 'location',
  mekan: 'location',
  investment: 'investment',
  investisiya: 'investment',
  progress: 'progress',
  tikinti: 'progress',
  news: 'news',
  xeberler: 'news',
  contact: 'contact',
  elaqe: 'contact',
  admin: 'admin',
};

function parseRouteFromLocation(): { lang: Lang; page: PageId } {
  const pathParts = window.location.pathname
    .split('/')
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);

  let lang: Lang = 'az';
  let pagePart = '';

  if (pathParts[0] === 'az' || pathParts[0] === 'en' || pathParts[0] === 'ru') {
    lang = pathParts[0];
    pagePart = pathParts[1] || '';
  } else {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'az' || saved === 'en' || saved === 'ru') {
      lang = saved;
    }
    pagePart = pathParts[0] || '';
  }

  const page: PageId = SLUG_TO_PAGE[pagePart] || 'home';
  return { lang, page };
}

function buildUrl(lang: Lang, page: PageId): string {
  const slug = PAGE_SLUGS[page];
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  page: PageId;
  navigate: (page: PageId, prefill?: InquiryContextPrefill) => void;
  t: TranslationSchema;
  inquiryPrefill: InquiryContextPrefill | null;
  setInquiryPrefill: (prefill: InquiryContextPrefill | null) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = parseRouteFromLocation();
  const [lang, setLangState] = useState<Lang>(initial.lang);
  const [page, setPage] = useState<PageId>(initial.page);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryContextPrefill | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromLocation();
      setLangState(parsed.lang);
      setPage(parsed.page);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLang = useCallback(
    (nextLang: Lang) => {
      setLangState(nextLang);
      const nextUrl = buildUrl(nextLang, page);
      window.history.pushState({ lang: nextLang, page }, '', nextUrl);
    },
    [page]
  );

  const navigate = useCallback(
    (nextPage: PageId, prefill?: InquiryContextPrefill) => {
      if (prefill) {
        setInquiryPrefill(prefill);
      }
      setPage(nextPage);
      const nextUrl = buildUrl(lang, nextPage);
      window.history.pushState({ lang, page: nextPage }, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        page,
        navigate,
        t: TRANSLATIONS[lang],
        inquiryPrefill,
        setInquiryPrefill,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
