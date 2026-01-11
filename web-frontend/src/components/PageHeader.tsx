'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { useTranslation } from '@/lib/i18n';

type PageHeaderProps = {
  backHref?: string;
  backLabel?: string;
  title?: string;
  titleIcon?: React.ReactNode;
};

export function PageHeader({
  backHref,
  backLabel,
  title,
  titleIcon,
}: PageHeaderProps) {
  const { t } = useTranslation();

  return (
    <header className="mb-6">
      <div className="flex items-center justify-between">
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {backLabel ?? t.common.backToHome}
          </Link>
        ) : (
          <div />
        )}
        <LanguageToggle />
      </div>
      {title && (
        <h1 className="text-2xl font-bold mt-3 flex items-center gap-3">
          {titleIcon}
          {title}
        </h1>
      )}
    </header>
  );
}
