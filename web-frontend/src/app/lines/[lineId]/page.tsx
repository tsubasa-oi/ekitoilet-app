'use client';

import { use } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import { ChevronRight, MapPin, Users } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { listStationsResponseSchema } from '@/schemas/station/station.schema';
import { listLinesResponseSchema } from '@/schemas/line/line.schema';
import { useTranslation, getDisplayName } from '@/lib/i18n';
import { PageHeader } from '@/components/PageHeader';

const stationsFetcher = createSwrFetcher(listStationsResponseSchema);
const linesFetcher = createSwrFetcher(listLinesResponseSchema);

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

type Props = {
  params: Promise<{ lineId: string }>;
};

export default function StationsPage({ params }: Props) {
  const { lineId } = use(params);
  const { t, locale } = useTranslation();
  const { data: stations, isLoading, error } = useSWR(
    `/api/lines/${lineId}/stations`,
    stationsFetcher
  );

  const { data: lines } = useSWR('/api/lines', linesFetcher);
  const currentLine = lines?.find((l) => l.lineId === lineId);
  const lineColor = currentLine ? getLineColor(currentLine.name) : 'var(--line-keihin-tohoku)';

  const toiletCountText = (count: number) => {
    return locale === 'ja'
      ? `トイレ ${count}件`
      : `${count} toilet${count !== 1 ? 's' : ''}`;
  };

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      {isLoading && (
        <div className="fixed top-0 left-0 right-0 h-1 overflow-hidden z-50">
          <div
            className="loading-line"
            style={{ background: lineColor, animationDelay: '0s' }}
          />
          <div
            className="loading-line"
            style={{ background: lineColor, animationDelay: '0.3s' }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <PageHeader
          backHref="/lines"
          backLabel={t.lines.backToLines}
          title={currentLine ? getDisplayName(currentLine.name, currentLine.nameEn, locale) : t.lines.stationList}
          titleIcon={
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: lineColor }}
            />
          }
        />

        {/* 混雑指数の説明 */}
        <div className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] mb-4 px-1">
          <Users className="w-3.5 h-3.5" />
          <span>{t.lines.congestionIndexDescription}</span>
        </div>

        <main>
          {isLoading && (
            <div className="space-y-3">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="h-20 rounded-lg bg-[var(--card)] animate-pulse"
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

          {stations && (
            <div className="space-y-3">
              {stations.map((station, index) => (
                <Link
                  key={station.stationId}
                  href={`/stations/${station.stationId}/toilets`}
                  className="block animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div
                    className="flex items-center gap-4 p-4 bg-[var(--card)] rounded-lg border-l-4 card-interactive line-card-hover"
                    style={{ borderLeftColor: lineColor }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: lineColor }} />
                    <div className="flex-1">
                      <span className="font-medium text-[var(--foreground)]">
                        {getDisplayName(station.name, station.nameEn, locale)}
                      </span>
                      <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                        {toiletCountText(station.toiletCount)}
                      </p>
                    </div>
                    {station.congestionIndex !== null && (
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[var(--secondary)]">
                        <Users className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
                        <span className="font-[family-name:var(--font-oswald)] text-sm font-semibold" style={{ color: lineColor }}>
                          {station.congestionIndex.toLocaleString()}
                        </span>
                      </div>
                    )}
                    <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
