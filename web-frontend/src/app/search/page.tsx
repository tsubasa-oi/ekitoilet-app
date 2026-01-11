'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import {
  Search,
  Train,
  MapPin,
  Droplets,
  Accessibility,
  Baby,
  Sparkles,
  LayoutGrid,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createSwrFetcher } from '@/lib/fetcher';
import { listLinesResponseSchema } from '@/schemas/line/line.schema';
import { toiletSearchResponseSchema } from '@/schemas/search/toilet-search.schema';
import { useTranslation, getDisplayName, getStationDisplayName } from '@/lib/i18n';
import { PageHeader } from '@/components/PageHeader';

const linesFetcher = createSwrFetcher(listLinesResponseSchema);
const searchFetcher = createSwrFetcher(toiletSearchResponseSchema);

type SearchFilters = {
  lineId: string;
  stationName: string;
  isInsideGate: string;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  hasBabyChanging: boolean;
  cleanliness: string;
  minStalls: string;
  powderCorner: string[];
};

const initialFilters: SearchFilters = {
  lineId: '',
  stationName: '',
  isInsideGate: '',
  hasWashlet: false,
  hasMultipurpose: false,
  hasBabyChanging: false,
  cleanliness: '',
  minStalls: '',
  powderCorner: [],
};

function buildSearchUrl(filters: SearchFilters): string {
  const params = new URLSearchParams();

  if (filters.lineId) params.set('lineId', filters.lineId);
  if (filters.stationName) params.set('stationName', filters.stationName);
  if (filters.isInsideGate) params.set('isInsideGate', filters.isInsideGate);
  if (filters.hasWashlet) params.set('hasWashlet', 'true');
  if (filters.hasMultipurpose) params.set('hasMultipurpose', 'true');
  if (filters.hasBabyChanging) params.set('hasBabyChanging', 'true');
  if (filters.cleanliness) params.set('cleanliness', filters.cleanliness);
  if (filters.minStalls) params.set('minStalls', filters.minStalls);
  if (filters.powderCorner.length > 0) params.set('powderCorner', filters.powderCorner.join(','));

  const queryString = params.toString();
  return `/api/search/toilets${queryString ? `?${queryString}` : ''}`;
}

function GateBadge({ isInsideGate, t }: { isInsideGate: boolean; t: ReturnType<typeof useTranslation>['t'] }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-medium ${
        isInsideGate ? 'gate-badge-inside' : 'gate-badge-outside'
      }`}
    >
      {isInsideGate ? t.home.insideGate : t.home.outsideGate}
    </span>
  );
}

function CleanlinessDisplay({ cleanliness, t }: { cleanliness: string; t: ReturnType<typeof useTranslation>['t'] }) {
  const config = {
    CLEAN: { label: t.home.clean, color: 'var(--color-clean)' },
    NORMAL: { label: t.home.normal, color: 'var(--color-normal)' },
    DIRTY: { label: t.home.old, color: 'var(--color-dirty)' },
    UNKNOWN: { label: t.common.unknown, color: 'var(--color-text-muted)' },
  }[cleanliness] ?? { label: t.common.unknown, color: 'var(--color-text-muted)' };

  return (
    <span className="text-xs font-medium" style={{ color: config.color }}>
      {config.label}
    </span>
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, locale } = useTranslation();
  const [showFilters, setShowFilters] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // URLパラメータからフィルターを初期化
  const [filters, setFilters] = useState<SearchFilters>(() => ({
    lineId: searchParams.get('lineId') ?? '',
    stationName: searchParams.get('stationName') ?? '',
    isInsideGate: searchParams.get('isInsideGate') ?? '',
    hasWashlet: searchParams.get('hasWashlet') === 'true',
    hasMultipurpose: searchParams.get('hasMultipurpose') === 'true',
    hasBabyChanging: searchParams.get('hasBabyChanging') === 'true',
    cleanliness: searchParams.get('cleanliness') ?? '',
    minStalls: searchParams.get('minStalls') ?? '',
    powderCorner: searchParams.get('powderCorner')?.split(',').filter(Boolean) ?? [],
  }));

  const { data: lines } = useSWR('/api/lines', linesFetcher);
  const searchUrl = buildSearchUrl(filters);
  const { data: results, isLoading, error } = useSWR(searchUrl, searchFetcher);

  // 新幹線を除外した路線リスト
  const filteredLines = lines?.filter((line) => !line.name.includes('新幹線'));

  const handleFilterChange = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handlePowderCornerToggle = (level: string) => {
    setFilters((prev) => {
      const current = prev.powderCorner;
      if (current.includes(level)) {
        return { ...prev, powderCorner: current.filter((l) => l !== level) };
      }
      return { ...prev, powderCorner: [...current, level] };
    });
  };

  const handleClear = useCallback(() => {
    setFilters(initialFilters);
    router.push('/search');
  }, [router]);

  const handleApplyFilters = useCallback(() => {
    const params = new URLSearchParams();

    if (filters.lineId) params.set('lineId', filters.lineId);
    if (filters.stationName) params.set('stationName', filters.stationName);
    if (filters.isInsideGate) params.set('isInsideGate', filters.isInsideGate);
    if (filters.hasWashlet) params.set('hasWashlet', 'true');
    if (filters.hasMultipurpose) params.set('hasMultipurpose', 'true');
    if (filters.hasBabyChanging) params.set('hasBabyChanging', 'true');
    if (filters.cleanliness) params.set('cleanliness', filters.cleanliness);
    if (filters.minStalls) params.set('minStalls', filters.minStalls);
    if (filters.powderCorner.length > 0) params.set('powderCorner', filters.powderCorner.join(','));

    const queryString = params.toString();
    router.push(`/search${queryString ? `?${queryString}` : ''}`);
    setShowFilters(false);
  }, [filters, router]);

  const activeFilterCount = [
    filters.lineId,
    filters.stationName,
    filters.isInsideGate,
    filters.hasWashlet,
    filters.hasMultipurpose,
    filters.hasBabyChanging,
    filters.cleanliness,
    filters.minStalls,
    filters.powderCorner.length > 0,
  ].filter(Boolean).length;

  // 詳細フィルターが設定されているか確認
  const hasAdvancedFilters = filters.cleanliness || filters.minStalls || filters.powderCorner.length > 0;

  useEffect(() => {
    if (hasAdvancedFilters) {
      setShowAdvanced(true);
    }
  }, [hasAdvancedFilters]);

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
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <PageHeader
          backHref="/"
          title={t.search.title}
          titleIcon={<Search className="w-6 h-6 text-[var(--color-facility-active)]" />}
        />

        <main className="space-y-4">
          {/* フィルター表示切り替えボタン */}
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={() => setShowFilters(!showFilters)}
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              {t.search.changeConditions}
              {activeFilterCount > 0 && (
                <span className="bg-[var(--color-accent-glow)] text-white text-xs px-2 py-0.5 rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </span>
            {showFilters ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>

          {/* フィルターフォーム */}
          {showFilters && (
            <div className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)] space-y-3 animate-fade-in-up">
              {/* 路線名 */}
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                  <Train className="w-3.5 h-3.5" />
                  {t.home.lineName}
                </label>
                <select
                  className="w-full p-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] text-sm"
                  value={filters.lineId}
                  onChange={(e) => handleFilterChange('lineId', e.target.value)}
                >
                  <option value="">{t.home.allLines}</option>
                  {filteredLines?.map((line) => (
                    <option key={line.lineId} value={line.lineId}>
                      {getDisplayName(line.name, line.nameEn, locale)}
                    </option>
                  ))}
                </select>
              </div>

              {/* 駅名 */}
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {t.home.stationName}
                </label>
                <input
                  type="text"
                  className="w-full p-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] text-sm"
                  placeholder={t.home.stationPlaceholder}
                  value={filters.stationName}
                  onChange={(e) => handleFilterChange('stationName', e.target.value)}
                />
              </div>

              {/* 改札 */}
              <div>
                <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">
                  {t.home.gate}
                </label>
                <div className="flex gap-2">
                  {[
                    { value: '', label: t.common.all },
                    { value: 'true', label: t.home.insideGate },
                    { value: 'false', label: t.home.outsideGate },
                  ].map((option) => (
                    <button
                      key={option.value}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                        filters.isInsideGate === option.value
                          ? 'bg-[var(--color-accent-glow)] text-white'
                          : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                      }`}
                      onClick={() => handleFilterChange('isInsideGate', option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 設備 */}
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {t.home.facilities}
                </label>
                <div className="flex flex-wrap gap-2">
                  <label className={`flex items-center gap-1.5 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    filters.hasWashlet
                      ? 'bg-[var(--color-accent-glow)] text-white'
                      : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                  }`}>
                    <input
                      type="checkbox"
                      checked={filters.hasWashlet}
                      onChange={(e) => handleFilterChange('hasWashlet', e.target.checked)}
                      className="sr-only"
                    />
                    <Droplets className="w-4 h-4" />
                    <span className="text-sm">{t.home.washlet}</span>
                  </label>
                  <label className={`flex items-center gap-1.5 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    filters.hasMultipurpose
                      ? 'bg-[var(--color-accent-glow)] text-white'
                      : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                  }`}>
                    <input
                      type="checkbox"
                      checked={filters.hasMultipurpose}
                      onChange={(e) => handleFilterChange('hasMultipurpose', e.target.checked)}
                      className="sr-only"
                    />
                    <Accessibility className="w-4 h-4" />
                    <span className="text-sm">{t.home.multipurpose}</span>
                  </label>
                  <label className={`flex items-center gap-1.5 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    filters.hasBabyChanging
                      ? 'bg-[var(--color-accent-glow)] text-white'
                      : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                  }`}>
                    <input
                      type="checkbox"
                      checked={filters.hasBabyChanging}
                      onChange={(e) => handleFilterChange('hasBabyChanging', e.target.checked)}
                      className="sr-only"
                    />
                    <Baby className="w-4 h-4" />
                    <span className="text-sm">{t.home.babyChanging}</span>
                  </label>
                </div>
              </div>

              {/* その他の条件（折りたたみ） */}
              <div className="pt-2 border-t border-[var(--border)]">
                <button
                  className="w-full flex items-center justify-between text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors py-1"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                >
                  <span>{t.home.otherConditions}</span>
                  {showAdvanced ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {showAdvanced && (
                  <div className="mt-3 space-y-3">
                    {/* 綺麗度 */}
                    <div>
                      <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {t.home.cleanliness}
                      </label>
                      <div className="flex gap-2">
                        {[
                          { value: '', label: t.common.all },
                          { value: 'CLEAN', label: t.home.clean },
                          { value: 'NORMAL', label: t.home.normal },
                          { value: 'DIRTY', label: t.home.old },
                        ].map((option) => (
                          <button
                            key={option.value}
                            className={`flex-1 py-2 px-2 rounded-lg text-sm font-medium transition-colors ${
                              filters.cleanliness === option.value
                                ? 'bg-[var(--color-accent-glow)] text-white'
                                : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                            }`}
                            onClick={() => handleFilterChange('cleanliness', option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 個室数 */}
                    <div>
                      <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">
                        {t.home.minStalls}
                      </label>
                      <select
                        className="w-full p-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] text-sm"
                        value={filters.minStalls}
                        onChange={(e) => handleFilterChange('minStalls', e.target.value)}
                      >
                        <option value="">{t.home.noLimit}</option>
                        <option value="3">3{t.home.stallsOrMore}</option>
                        <option value="5">5{t.home.stallsOrMore}</option>
                        <option value="10">10{t.home.stallsOrMore}</option>
                      </select>
                    </div>

                    {/* パウダーコーナー */}
                    <div>
                      <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">
                        {t.home.powderCorner}
                      </label>
                      <div className="flex gap-2">
                        {[
                          { value: 'SMALL', label: t.home.small },
                          { value: 'MEDIUM', label: t.home.medium },
                          { value: 'LARGE', label: t.home.large },
                        ].map((option) => (
                          <button
                            key={option.value}
                            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                              filters.powderCorner.includes(option.value)
                                ? 'bg-[var(--color-accent-glow)] text-white'
                                : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--secondary)]/80'
                            }`}
                            onClick={() => handlePowderCornerToggle(option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ボタン */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={handleClear}
                >
                  <X className="w-4 h-4" />
                  {t.common.clear}
                </Button>
                <Button
                  className="flex-1 gap-2 bg-[var(--color-accent-glow)] text-white hover:bg-[var(--color-accent-glow)]/90"
                  onClick={handleApplyFilters}
                >
                  <Search className="w-4 h-4" />
                  {t.common.search}
                </Button>
              </div>
            </div>
          )}

          {/* 検索結果 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                {t.search.results}
                {results && (
                  <span className="text-sm font-normal text-[var(--color-text-muted)]">
                    ({t.search.count.replace('{count}', String(results.length))})
                  </span>
                )}
              </h2>
            </div>

            {isLoading && (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 rounded-lg bg-[var(--card)] animate-pulse"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            )}

            {error && (
              <div className="text-center text-[var(--color-text-muted)] py-8">
                {t.search.errorMessage}
              </div>
            )}

            {results && results.length === 0 && (
              <div className="text-center text-[var(--color-text-muted)] py-8">
                {t.search.noResults}
              </div>
            )}

            {results && results.length > 0 && (
              <div className="space-y-3">
                {results.map((toilet, index) => {
                  const stationNameDisplay = getStationDisplayName(
                    toilet.stationName,
                    toilet.stationNameEn,
                    locale
                  );
                  return (
                    <Link
                      key={toilet.toiletId}
                      href={`/toilets/${toilet.toiletId}`}
                      className="block animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.03}s` }}
                    >
                      <div
                        className={`p-4 bg-[var(--card)] rounded-lg border card-interactive line-card-hover ${
                          toilet.isInsideGate
                            ? 'border-[var(--color-inside-gate)]/30'
                            : 'border-[var(--color-outside-gate)]/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <GateBadge isInsideGate={toilet.isInsideGate} t={t} />
                              <CleanlinessDisplay cleanliness={toilet.cleanliness} t={t} />
                            </div>
                            <p className="font-medium text-[var(--foreground)] truncate">
                              {stationNameDisplay}
                            </p>
                            <p className="text-sm text-[var(--color-text-secondary)]">
                              {toilet.gateName
                                ? getDisplayName(toilet.gateName, toilet.gateNameEn, locale)
                                : t.toilet.gateInfoNone}
                              {toilet.floor && ` / ${toilet.floor}`}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {toilet.hasWashlet && (
                                <span className="facility-icon-active text-xs px-1.5 py-0.5 rounded">
                                  {t.home.washlet}
                                </span>
                              )}
                              {toilet.hasMultipurpose && (
                                <span className="facility-icon-active text-xs px-1.5 py-0.5 rounded">
                                  {t.home.multipurpose}
                                </span>
                              )}
                              {toilet.babyChanging !== 'NONE' && toilet.babyChanging !== 'UNKNOWN' && (
                                <span className="facility-icon-active text-xs px-1.5 py-0.5 rounded">
                                  {t.home.babyChanging}
                                </span>
                              )}
                              {toilet.powderCorner !== 'NONE' && toilet.powderCorner !== 'UNKNOWN' && (
                                <span className="facility-icon-active text-xs px-1.5 py-0.5 rounded">
                                  {t.home.powderCorner}
                                </span>
                              )}
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)] flex-shrink-0" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen relative">
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />
        <div className="container mx-auto px-4 py-6 max-w-2xl">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-lg bg-[var(--card)] animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
