'use client';

import { useLanguage } from '@/lib/i18n';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--secondary)] hover:bg-[var(--secondary)]/80 text-[var(--foreground)] text-sm font-medium transition-colors border border-[var(--border)]"
      aria-label={locale === 'ja' ? 'Switch to English' : '日本語に切り替え'}
    >
      <Globe className="w-4 h-4" />
      <span>{locale === 'ja' ? 'EN' : 'JA'}</span>
    </button>
  );
}
