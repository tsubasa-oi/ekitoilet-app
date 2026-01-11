export { LanguageProvider, useLanguage, type Locale } from './context';
export { useTranslation } from './useTranslation';
export { getTranslations, type Translations } from './translations';

/**
 * 言語に応じた名前を取得（DBフィールドベース）
 * @param name 日本語名
 * @param nameEn 英語名（nullable）
 * @param locale 現在の言語
 */
export function getDisplayName(
  name: string,
  nameEn: string | null | undefined,
  locale: 'ja' | 'en'
): string {
  if (locale === 'en' && nameEn) {
    return nameEn;
  }
  return name;
}

/**
 * 駅名を「〇〇駅」/「XX Station」形式で取得
 */
export function getStationDisplayName(
  name: string,
  nameEn: string | null | undefined,
  locale: 'ja' | 'en'
): string {
  if (locale === 'en') {
    return `${nameEn || name} Station`;
  }
  return `${name}駅`;
}
