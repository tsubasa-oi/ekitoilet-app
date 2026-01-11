'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import {
  ChevronLeft,
  Clock,
  Accessibility,
  Baby,
  Sparkles,
} from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { toiletDetailSchema } from '@/schemas/toilet/toilet.schema';
import { NearestCarList } from './_components/NearestCarList';
import { useTranslation, getTranslations, getDisplayName, type Locale } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';

const fetcher = createSwrFetcher(toiletDetailSchema);

type Props = {
  params: Promise<{ toiletId: string }>;
};

type TabType = 'male' | 'female';

function GateBadge({ isInsideGate, locale }: { isInsideGate: boolean; locale: Locale }) {
  const t = getTranslations(locale);
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm px-2.5 py-1.5 rounded font-semibold tracking-wide ${
        isInsideGate ? 'gate-badge-inside' : 'gate-badge-outside'
      }`}
    >
      <span className="w-2.5 h-2.5 rounded-full bg-current animate-pulse-glow" />
      {isInsideGate ? t.toilet.insideGate : t.toilet.outsideGate}
    </span>
  );
}

function CleanlinessDisplay({ cleanliness, locale }: { cleanliness: string; locale: Locale }) {
  const t = getTranslations(locale);
  const config = {
    CLEAN: { label: t.toilet.cleanliness.clean, color: 'var(--color-clean)' },
    NORMAL: { label: t.toilet.cleanliness.normal, color: 'var(--color-normal)' },
    DIRTY: { label: t.toilet.cleanliness.dirty, color: 'var(--color-dirty)' },
    UNKNOWN: { label: t.toilet.cleanliness.unknown, color: 'var(--color-text-muted)' },
  }[cleanliness] ?? { label: t.toilet.cleanliness.unknown, color: 'var(--color-text-muted)' };

  return (
    <span className="font-medium" style={{ color: config.color }}>
      {config.label}
    </span>
  );
}

function PowderCornerDisplay({ value, locale }: { value: string; locale: Locale }) {
  const t = getTranslations(locale);
  const labels: Record<string, string> = {
    NONE: t.toilet.powderCornerSize.none,
    SMALL: t.toilet.powderCornerSize.small,
    MEDIUM: t.toilet.powderCornerSize.medium,
    LARGE: t.toilet.powderCornerSize.large,
    UNKNOWN: t.toilet.powderCornerSize.unknown,
  };
  return <span>{labels[value] ?? t.toilet.powderCornerSize.unknown}</span>;
}

function InfoCard({
  title,
  icon: Icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="bg-[var(--card)] rounded-xl p-5 border border-[var(--border)] animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <h3 className="text-base font-semibold text-[var(--color-text-secondary)] mb-4 flex items-center gap-2">
        <Icon className="w-5 h-5 text-[var(--color-facility-active)]" />
        {title}
      </h3>
      <div className="space-y-3 text-base">{children}</div>
    </div>
  );
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-[var(--color-text-muted)] text-base">{label}</span>
      <span className="text-[var(--foreground)] text-base font-medium">{children}</span>
    </div>
  );
}

function FacilityBadge({ active, locale }: { active: boolean; locale: Locale }) {
  const t = getTranslations(locale);
  return (
    <span
      className={`text-sm px-3 py-1.5 rounded font-medium ${
        active ? 'facility-icon-active' : 'bg-[var(--secondary)] text-[var(--color-text-muted)]'
      }`}
    >
      {active ? t.common.yes : t.common.no}
    </span>
  );
}

function GenderTabs({
  activeTab,
  onTabChange,
  locale,
}: {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  locale: Locale;
}) {
  const t = getTranslations(locale);
  return (
    <div className="flex gap-2 mb-4">
      <button
        onClick={() => onTabChange('male')}
        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-base transition-all ${
          activeTab === 'male'
            ? 'bg-blue-500 text-white shadow-lg'
            : 'bg-[var(--secondary)] text-[var(--color-text-muted)] hover:bg-blue-100'
        }`}
      >
        {t.toilet.male}
      </button>
      <button
        onClick={() => onTabChange('female')}
        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-base transition-all ${
          activeTab === 'female'
            ? 'bg-pink-500 text-white shadow-lg'
            : 'bg-[var(--secondary)] text-[var(--color-text-muted)] hover:bg-pink-100'
        }`}
      >
        {t.toilet.female}
      </button>
    </div>
  );
}

export default function ToiletDetailPage({ params }: Props) {
  const { toiletId } = use(params);
  const { t, locale } = useTranslation();
  const { data: toilet, isLoading, error } = useSWR(`/api/toilets/${toiletId}`, fetcher);
  const [activeTab, setActiveTab] = useState<TabType>('male');

  if (isLoading) {
    return (
      <div className="min-h-screen relative">
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />
        <div className="fixed top-0 left-0 right-0 h-1 overflow-hidden z-50">
          <div
            className="loading-line"
            style={{ background: 'var(--color-accent-glow)', animationDelay: '0s' }}
          />
        </div>
        <div className="container mx-auto px-4 py-6 max-w-2xl">
          <div className="h-8 w-32 rounded bg-[var(--card)] animate-pulse mb-6" />
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-xl bg-[var(--card)] animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !toilet) {
    return (
      <div className="min-h-screen relative">
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />
        <div className="container mx-auto px-4 py-6 max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-base text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              {t.common.backToHome}
            </Link>
            <LanguageToggle />
          </div>
          <div className="text-center text-[var(--color-text-muted)] py-8 mt-6 text-base">
            {t.toilet.errorLoading}
          </div>
        </div>
      </div>
    );
  }

  const isInsideGate = toilet.isInsideGate;

  // おむつ交換台の判定
  // 男性: FULLの場合のみあり
  const hasMaleBabyChanging = toilet.babyChanging === 'FULL';
  // 女性: 女子トイレが含まれていればあり（ONLY_WOMEN, WOMEN_AND_MULTIPURPOSE, FULL）
  const hasFemaleBabyChanging = ['ONLY_WOMEN', 'WOMEN_AND_MULTIPURPOSE', 'FULL'].includes(
    toilet.babyChanging
  );

  return (
    <div className="min-h-screen relative">
      {/* 背景グリッドパターン */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <Link
              href={`/stations/${toilet.stationId}/toilets`}
              className="inline-flex items-center gap-1 text-base text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              {t.stations.backToStation}
            </Link>
            <LanguageToggle />
          </div>

          {/* ヘッダーカード */}
          <div
            className={`mt-4 relative p-5 bg-[var(--card)] rounded-xl overflow-hidden animate-fade-in-up shadow-sm ${
              isInsideGate
                ? 'border border-[var(--color-inside-gate)]/30'
                : 'border border-[var(--color-outside-gate)]/30'
            }`}
          >
            {/* 上部カラーライン */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background: isInsideGate
                  ? 'linear-gradient(90deg, var(--color-inside-gate), transparent)'
                  : 'linear-gradient(90deg, var(--color-outside-gate), transparent)',
              }}
            />

            <div className="flex items-start gap-3 mb-2">
              <GateBadge isInsideGate={isInsideGate} locale={locale} />
            </div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">
              {toilet.gateName
                ? getDisplayName(toilet.gateName, toilet.gateNameEn, locale)
                : t.toilet.gateInfoNone}
            </h1>
            <p className="text-[var(--color-text-muted)] mt-1 text-base">
              {toilet.floor && `${toilet.floor}`}
            </p>
          </div>
        </header>

        <main className="space-y-4">
          {/* 共通情報 */}
          <InfoCard title={t.toilet.commonInfo} icon={Clock} delay={0.1}>
            <InfoRow label={t.toilet.walkingTime}>
              {toilet.walkingTime ? `${toilet.walkingTime}${t.toilet.seconds}` : t.common.unknown}
            </InfoRow>
            <InfoRow label={t.toilet.cleanlinessLabel}>
              <CleanlinessDisplay cleanliness={toilet.cleanliness} locale={locale} />
            </InfoRow>
            <InfoRow label={t.toilet.multipurposeToilet}>
              <FacilityBadge active={toilet.hasMultipurpose} locale={locale} />
            </InfoRow>
            <InfoRow label={t.toilet.babyRoom}>
              <FacilityBadge active={toilet.hasBabyRoom} locale={locale} />
            </InfoRow>
          </InfoCard>

          {/* 男性/女性タブ */}
          <div
            className="bg-[var(--card)] rounded-xl p-5 border border-[var(--border)] animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <GenderTabs activeTab={activeTab} onTabChange={setActiveTab} locale={locale} />

            {activeTab === 'male' ? (
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-blue-500 mb-4">{t.toilet.maleToiletFacilities}</h3>
                <InfoRow label={t.toilet.maleStalls}>{toilet.maleStalls ?? t.common.unknown}</InfoRow>
                <InfoRow label={t.toilet.urinals}>{toilet.maleUrinals ?? t.common.unknown}</InfoRow>
                <InfoRow label={t.toilet.washlet}>
                  <FacilityBadge active={toilet.hasWashlet} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.babyChangingTable}>
                  <FacilityBadge active={hasMaleBabyChanging} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.fittingBoard}>
                  <FacilityBadge active={toilet.hasFittingBoard} locale={locale} />
                </InfoRow>
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-pink-500 mb-4">{t.toilet.femaleToiletFacilities}</h3>
                <InfoRow label={t.toilet.femaleStalls}>{toilet.femaleStalls ?? t.common.unknown}</InfoRow>
                <InfoRow label={t.toilet.washlet}>
                  <FacilityBadge active={toilet.hasWashlet} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.babyChangingTable}>
                  <FacilityBadge active={hasFemaleBabyChanging} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.powderCorner}>
                  <PowderCornerDisplay value={toilet.powderCorner} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.fittingBoard}>
                  <FacilityBadge active={toilet.hasFittingBoard} locale={locale} />
                </InfoRow>
                <InfoRow label={t.toilet.kidsUrinal}>
                  <FacilityBadge active={toilet.hasKidsUrinal} locale={locale} />
                </InfoRow>
              </div>
            )}
          </div>

          {/* 備考 */}
          {toilet.notes && (
            <InfoCard title={t.toilet.notes} icon={Sparkles} delay={0.3}>
              <p className="text-[var(--foreground)] whitespace-pre-wrap text-base">{toilet.notes}</p>
            </InfoCard>
          )}

          {/* 至近号車情報 */}
          <NearestCarList nearestCars={toilet.nearestCars} locale={locale} />
        </main>
      </div>
    </div>
  );
}
