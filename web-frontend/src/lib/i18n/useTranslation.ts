'use client';

import { useLanguage } from './context';
import { getTranslations } from './translations';

export function useTranslation() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);

  return { t, locale };
}
