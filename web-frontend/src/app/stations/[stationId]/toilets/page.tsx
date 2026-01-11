'use client';

import { use, useState } from 'react';
import useSWR from 'swr';
import { MapPin } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { listToiletsResponseSchema } from '@/schemas/toilet/toilet.schema';
import { FilterPanel, type FilterState } from './_components/FilterPanel';
import { ToiletCard } from './_components/ToiletCard';
import { useTranslation } from '@/lib/i18n';
import { PageHeader } from '@/components/PageHeader';

const fetcher = createSwrFetcher(listToiletsResponseSchema);

type Props = {
  params: Promise<{ stationId: string }>;
};

export default function ToiletsPage({ params }: Props) {
  const { stationId } = use(params);
  const { t, locale } = useTranslation();
  const [filters, setFilters] = useState<FilterState>({
    hasWashlet: false,
    hasMultipurpose: false,
    hasBabyChanging: false,
  });

  const queryParams = new URLSearchParams();
  if (filters.hasWashlet) queryParams.set('hasWashlet', 'true');
  if (filters.hasMultipurpose) queryParams.set('hasMultipurpose', 'true');
  if (filters.hasBabyChanging) queryParams.set('babyChanging', 'true');

  const queryString = queryParams.toString();
  const apiPath = `/api/stations/${stationId}/toilets${queryString ? `?${queryString}` : ''}`;

  const { data: toilets, isLoading, error } = useSWR(apiPath, fetcher);

  // 改札内/外でグループ化
  const insideGateToilets = toilets?.filter((t) => t.isInsideGate) ?? [];
  const outsideGateToilets = toilets?.filter((t) => !t.isInsideGate) ?? [];

  return (
    <div className="min-h-screen relative">
      {/* 背景グリッドパターン */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      {/* ローディングライン */}
      {isLoading && (
        <div className="fixed top-0 left-0 right-0 h-1 overflow-hidden z-50">
          <div
            className="loading-line"
            style={{ background: 'var(--color-inside-gate)', animationDelay: '0s' }}
          />
          <div
            className="loading-line"
            style={{ background: 'var(--color-outside-gate)', animationDelay: '0.3s' }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <PageHeader
          backHref="/"
          title={t.stations.toiletList}
          titleIcon={<MapPin className="w-6 h-6 text-[var(--color-facility-active)]" />}
        />

        <FilterPanel filters={filters} onChange={setFilters} locale={locale} />

        <main>
          {isLoading && (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-28 rounded-xl bg-[var(--card)] animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}

          {error && (
            <div className="text-center text-[var(--color-text-muted)] py-8">
              {t.stations.errorLoading}
            </div>
          )}

          {toilets && toilets.length === 0 && (
            <div className="text-center text-[var(--color-text-muted)] py-8">
              {t.stations.noResults}
            </div>
          )}

          {toilets && toilets.length > 0 && (
            <div className="space-y-6">
              {/* 改札内セクション */}
              {insideGateToilets.length > 0 && (
                <section>
                  <h2 className="text-sm font-semibold text-[var(--color-inside-gate)] mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-inside-gate)] animate-pulse-glow" />
                    {t.stations.insideGate}
                  </h2>
                  <div className="space-y-3">
                    {insideGateToilets.map((toilet, index) => (
                      <ToiletCard key={toilet.toiletId} toilet={toilet} index={index} locale={locale} />
                    ))}
                  </div>
                </section>
              )}

              {/* 改札外セクション */}
              {outsideGateToilets.length > 0 && (
                <section>
                  <h2 className="text-sm font-semibold text-[var(--color-outside-gate)] mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-outside-gate)] animate-pulse-glow" />
                    {t.stations.outsideGate}
                  </h2>
                  <div className="space-y-3">
                    {outsideGateToilets.map((toilet, index) => (
                      <ToiletCard key={toilet.toiletId} toilet={toilet} index={index} locale={locale} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
