'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { ChevronRight, Train } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { listLinesResponseSchema } from '@/schemas/line/line.schema';
import { useTranslation, getDisplayName } from '@/lib/i18n';
import { PageHeader } from '@/components/PageHeader';

const fetcher = createSwrFetcher(listLinesResponseSchema);

function getLineColor(lineName: string): string {
  const colorMap: Record<string, string> = {
    '山手線': 'var(--line-yamanote)',
    '中央線快速': 'var(--line-chuo-rapid)',
    '中央線': 'var(--line-chuo-rapid)',
    '中央・総武線': 'var(--line-chuo-sobu)',
    '総武線': 'var(--line-chuo-sobu)',
    '京浜東北線': 'var(--line-keihin-tohoku)',
    '埼京線': 'var(--line-saikyo)',
    '横須賀線': 'var(--line-yokosuka-sobu)',
    '横須賀・総武快速線': 'var(--line-yokosuka-sobu)',
    '湘南新宿ライン': 'var(--line-shonan-shinjuku)',
    '常磐線': 'var(--line-joban)',
    '上野東京ライン': 'var(--line-ueno-tokyo)',
    '京葉線': 'var(--line-keiyo)',
    '武蔵野線': 'var(--line-musashino)',
  };

  for (const [key, color] of Object.entries(colorMap)) {
    if (lineName.includes(key)) {
      return color;
    }
  }
  return 'var(--line-keihin-tohoku)';
}

export default function LinesPage() {
  const { t, locale } = useTranslation();
  const { data: lines, isLoading, error } = useSWR('/api/lines', fetcher);

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      {isLoading && (
        <div className="fixed top-0 left-0 right-0 h-1 overflow-hidden z-50">
          <div
            className="loading-line"
            style={{ background: 'var(--line-yamanote)', animationDelay: '0s' }}
          />
          <div
            className="loading-line"
            style={{ background: 'var(--line-chuo-rapid)', animationDelay: '0.2s' }}
          />
          <div
            className="loading-line"
            style={{ background: 'var(--line-keihin-tohoku)', animationDelay: '0.4s' }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <PageHeader
          backHref="/"
          title={t.lines.title}
          titleIcon={<Train className="w-6 h-6 text-[var(--color-facility-active)]" />}
        />

        <main>
          {isLoading && (
            <div className="space-y-3">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-lg bg-[var(--card)] animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}

          {error && (
            <div className="text-center text-[var(--color-text-muted)] py-8">
              {t.common.error}
            </div>
          )}

          {lines && (
            <div className="space-y-3">
              {lines.filter((line) => !line.name.includes('新幹線')).map((line, index) => {
                const lineColor = getLineColor(line.name);
                return (
                  <Link
                    key={line.lineId}
                    href={`/lines/${line.lineId}`}
                    className="block animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div
                      className="flex items-center gap-4 p-4 bg-[var(--card)] rounded-lg border-l-4 card-interactive line-card-hover"
                      style={{ borderLeftColor: lineColor }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: lineColor }}
                      />
                      <span className="flex-1 font-medium text-[var(--foreground)]">
                        {getDisplayName(line.name, line.nameEn, locale)}
                      </span>
                      <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
