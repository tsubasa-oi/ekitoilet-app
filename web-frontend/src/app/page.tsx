'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useTranslation, getDisplayName } from '@/lib/i18n';
import { NearbyStationList } from './_components/NearbyStationList';
import { LineList } from './_components/LineList';
import {
  MapPin,
  Train,
  Loader2,
  Search,
  ChevronDown,
  ChevronUp,
  Droplets,
  Accessibility,
  Baby,
  Sparkles,
  LayoutGrid,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LanguageToggle } from '@/components/LanguageToggle';
import { createSwrFetcher } from '@/lib/fetcher';
import { listLinesResponseSchema } from '@/schemas/line/line.schema';

const linesFetcher = createSwrFetcher(listLinesResponseSchema);

type ViewMode = 'lines' | 'nearby';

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

export default function HomePage() {
  const { t, locale } = useTranslation();
  const router = useRouter();
  const { status, coordinates, error, requestPermission } = useGeolocation({ autoRequest: false });
  const [viewMode, setViewMode] = useState<ViewMode>('lines');
  const [isRequestingLocation, setIsRequestingLocation] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const { data: lines } = useSWR('/api/lines', linesFetcher);
  const filteredLines = lines?.filter((line) => !line.name.includes('新幹線'));

  const handleNearbyClick = useCallback(async () => {
    if (status === 'granted' && coordinates) {
      setViewMode('nearby');
      return;
    }

    setIsRequestingLocation(true);
    try {
      const granted = await requestPermission();
      if (granted) {
        setViewMode('nearby');
      }
    } finally {
      setIsRequestingLocation(false);
    }
  }, [status, coordinates, requestPermission]);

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

  const handleSearch = useCallback(() => {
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
    if (queryString) {
      router.push(`/search?${queryString}`);
    } else {
      router.push('/search');
    }
  }, [filters, router]);

  const isNearbyLoading = isRequestingLocation || (viewMode === 'nearby' && status === 'pending');

  const hasAnyFilter = filters.lineId || filters.stationName || filters.isInsideGate ||
    filters.hasWashlet || filters.hasMultipurpose || filters.hasBabyChanging ||
    filters.cleanliness || filters.minStalls || filters.powderCorner.length > 0;

  const gateOptions = [
    { value: '', label: t.home.all },
    { value: 'true', label: t.home.insideGate },
    { value: 'false', label: t.home.outsideGate },
  ];

  const cleanlinessOptions = [
    { value: '', label: t.home.all },
    { value: 'CLEAN', label: t.home.clean },
    { value: 'NORMAL', label: t.home.normal },
    { value: 'DIRTY', label: t.home.old },
  ];

  const powderCornerOptions = [
    { value: 'SMALL', label: t.home.small },
    { value: 'MEDIUM', label: t.home.medium },
    { value: 'LARGE', label: t.home.large },
  ];

  return (
    <div className="min-h-screen relative">
      {/* 背景グリッドパターン */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      {/* 路線カラーが流れるローディング */}
      {isNearbyLoading && (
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

      {/* ヒーローセクション */}
      <section className="line-stripes hero-gradient pt-12 pb-8 px-4">
        <div className="container mx-auto max-w-2xl text-center relative">
          {/* 言語切り替えボタン */}
          <div className="absolute top-0 right-0">
            <LanguageToggle />
          </div>

          {/* LED風タイトル */}
          <h1
            className="font-[family-name:var(--font-oswald)] text-5xl md:text-6xl font-bold tracking-wider glow-title mb-2"
          >
            EKITOILET
          </h1>
          <p className="text-[var(--color-text-secondary)] tracking-[0.2em] text-sm mb-6">
            {t.home.subtitle}
          </p>
        </div>
      </section>

      {/* 検索フィルターセクション */}
      <section className="container mx-auto px-4 max-w-2xl -mt-4">
        <div className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)] shadow-sm">
          {/* 基本フィルター */}
          <div className="space-y-3">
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
                {gateOptions.map((option) => (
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
          </div>

          {/* その他の条件（折りたたみ） */}
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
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
              <div className="mt-3 space-y-3 animate-fade-in-up">
                {/* 綺麗度 */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.home.cleanliness}
                  </label>
                  <div className="flex gap-2">
                    {cleanlinessOptions.map((option) => (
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
                    {powderCornerOptions.map((option) => (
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

          {/* 検索ボタン */}
          <div className="mt-4">
            <Button
              className="w-full gap-2 bg-[var(--color-accent-glow)] text-white hover:bg-[var(--color-accent-glow)]/90 font-semibold"
              size="lg"
              onClick={handleSearch}
            >
              <Search className="w-5 h-5" />
              {hasAnyFilter ? t.home.searchWithConditions : t.home.showAllToilets}
            </Button>
          </div>
        </div>
      </section>

      {/* クイックアクセスボタン */}
      <section className="container mx-auto px-4 py-4 max-w-2xl">
        <div className="flex gap-3">
          <Button
            variant={viewMode === 'lines' ? 'default' : 'outline'}
            className={`flex-1 gap-2 ${
              viewMode === 'lines'
                ? 'bg-[var(--color-accent-glow)] text-white hover:bg-[var(--color-accent-glow)]/90'
                : 'border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)]'
            }`}
            onClick={() => setViewMode('lines')}
          >
            <Train className="w-4 h-4" />
            {t.home.lineList}
          </Button>
          <Button
            variant={viewMode === 'nearby' ? 'default' : 'outline'}
            className={`flex-1 gap-2 ${
              viewMode === 'nearby'
                ? 'bg-[var(--color-accent-glow)] text-white hover:bg-[var(--color-accent-glow)]/90'
                : 'border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)]'
            }`}
            onClick={handleNearbyClick}
            disabled={isNearbyLoading}
          >
            {isNearbyLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <MapPin className="w-4 h-4" />
            )}
            {isNearbyLoading ? t.home.gettingLocation : t.home.currentLocation}
          </Button>
        </div>
      </section>

      {/* メインコンテンツ */}
      <main className="container mx-auto px-4 pb-8 max-w-2xl">
        {/* 路線一覧 (デフォルト表示) */}
        {viewMode === 'lines' && (
          <section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Train className="w-5 h-5 text-[var(--color-facility-active)]" />
              {t.home.searchByLine}
            </h2>
            <LineList />
          </section>
        )}

        {/* 周辺の駅 */}
        {viewMode === 'nearby' && (
          <section>
            {/* 位置情報取得中 */}
            {status === 'pending' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent-glow)] animate-pulse-glow" />
                  {t.home.gettingLocationInfo}
                </div>
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-20 rounded-lg bg-[var(--card)] animate-pulse"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            )}

            {/* 位置情報が取得できた */}
            {status === 'granted' && coordinates && (
              <>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent-glow)] animate-pulse-glow" />
                  {t.home.nearbyStations}
                </h2>
                <NearbyStationList lat={coordinates.lat} lon={coordinates.lon} />
              </>
            )}

            {/* 位置情報が拒否された場合またはエラー */}
            {(status === 'denied' || status === 'error' || status === 'idle') && (
              <div className="text-center py-8">
                {error && (
                  <p className="text-sm text-[var(--color-text-muted)] mb-4">{error}</p>
                )}
                <p className="text-[var(--color-text-secondary)]">
                  {t.home.allowLocationMessage}
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setViewMode('lines')}
                >
                  {t.home.searchFromLines}
                </Button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
