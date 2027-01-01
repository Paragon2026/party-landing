import { useEffect } from 'react';
import { useTranslation } from './context/LanguageContext';

/** The document's language, title and description follow the language switch. */
export function usePageMeta(title, description) {
  const { lang } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [lang, title, description]);
}
