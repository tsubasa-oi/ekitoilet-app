'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)] mt-auto">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="flex flex-col items-center gap-4">
          {/* リンク */}
          <nav className="flex gap-6 text-sm">
            <Link
              href="/terms"
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
            >
              {t.footer.terms}
            </Link>
            <Link
              href="/privacy"
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
            >
              {t.footer.privacy}
            </Link>
          </nav>

          {/* コピーライト */}
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; {currentYear} EKITOILET
          </p>
        </div>
      </div>
    </footer>
  );
}
