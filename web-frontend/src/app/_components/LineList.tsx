'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { ChevronRight } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { listLinesResponseSchema } from '@/schemas/line/line.schema';
import { useTranslation, getDisplayName } from '@/lib/i18n';

const fetcher = createSwrFetcher(listLinesResponseSchema);

// 路線名からカラーを取得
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
  return 'var(--line-keihin-tohoku)'; // デフォルト
}

export function LineList() {
  const { t, locale } = useTranslation();
  const { data: lines, isLoading, error } = useSWR('/api/lines', fetcher);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-16 rounded-lg bg-[var(--card)] animate-pulse"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-[var(--color-text-muted)] py-8">
        {t.common.error}
      </div>
    );
  }

  // 新幹線を除外
  const filteredLines = lines?.filter((line) => !line.name.includes('新幹線'));

  return (
    <div className="space-y-3">
      {filteredLines?.map((line, index) => {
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
              style={{
                borderLeftColor: lineColor,
              }}
            >
              {/* 路線カラーインジケーター */}
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: lineColor }}
              />

              {/* 路線名 */}
              <span className="flex-1 font-medium text-[var(--foreground)]">
                {getDisplayName(line.name, line.nameEn, locale)}
              </span>

              {/* 矢印 */}
              <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)]" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
