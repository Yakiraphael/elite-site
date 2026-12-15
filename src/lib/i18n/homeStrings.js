import { useTranslation } from './LanguagesContext';
import he from './dictionaries/home_he';
import ar from './dictionaries/home_ar';
import en from './dictionaries/home_en';

const DICTS = { he, ar, en };

// וו ייעודי למחרוזות דף הבית — מחזיר אובייקט מובנה לפי סקציות רכיבים.
// שימוש: const { hero, mission } = useHomeStrings();
export function useHomeStrings() {
  const { lang } = useTranslation();
  return DICTS[lang] || DICTS.he;
}
import pagesHe from './dictionaries/pages_he';
import pagesAr from './dictionaries/pages_ar';
import pagesEn from './dictionaries/pages_en';

const PAGE_DICTS = { he: pagesHe, ar: pagesAr, en: pagesEn };

// מחרוזות לעמודי המחירים והשאלות הנפוצות ולרכיבים משותפים (כרטיס, טופס, רשתות).
export function usePageStrings() {
  const { lang } = useTranslation();
  return { ...(PAGE_DICTS[lang] || PAGE_DICTS.he), lang, dir: lang === 'en' ? 'ltr' : 'rtl' };
}
