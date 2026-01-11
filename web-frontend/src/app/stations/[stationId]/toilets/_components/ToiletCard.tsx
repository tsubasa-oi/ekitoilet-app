'use client';

import Link from 'next/link';
import { Droplets, Accessibility, Baby, ChevronRight } from 'lucide-react';
import type { ToiletListItem } from '@/schemas/toilet/toilet.schema';
import { getTranslations, getDisplayName, type Locale } from '@/lib/i18n';

type Props = {
  toilet: ToiletListItem;
  index?: number;
  locale: Locale;
};

function CleanlinessIndicator({ cleanliness, locale }: { cleanliness: string; locale: Locale }) {
  const t = getTranslations(locale);
  const config = {
    CLEAN: { label: t.stations.cleanliness.clean, color: 'var(--color-clean)' },
    NORMAL: { label: t.stations.cleanliness.normal, color: 'var(--color-normal)' },
    DIRTY: { label: t.stations.cleanliness.dirty, color: 'var(--color-dirty)' },
    UNKNOWN: { label: t.stations.cleanliness.unknown, color: 'var(--color-text-muted)' },
  }[cleanliness] ?? { label: t.stations.cleanliness.unknown, color: 'var(--color-text-muted)' };

  return (
    <span
      className="text-xs px-2 py-1 rounded font-medium"
      style={{
        color: config.color,
        backgroundColor: `color-mix(in srgb, ${config.color} 15%, transparent)`,
        border: `1px solid color-mix(in srgb, ${config.color} 30%, transparent)`,
      }}
    >
      {config.label}
    </span>
  );
}

function GateBadge({ isInsideGate, locale }: { isInsideGate: boolean; locale: Locale }) {
  const t = getTranslations(locale);
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded font-semibold tracking-wide ${
        isInsideGate ? 'gate-badge-inside' : 'gate-badge-outside'
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-current animate-pulse-glow" />
      {isInsideGate ? t.stations.insideGate : t.stations.outsideGate}
    </span>
  );
}

function FacilityIcon({
  active,
  icon: Icon,
  label,
}: {
  active: boolean;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  if (!active) return null;

  return (
    <div
      className="facility-icon-active w-8 h-8 flex items-center justify-center rounded-md transition-all"
      title={label}
    >
      <Icon className="w-4 h-4" />
    </div>
  );
}

export function ToiletCard({ toilet, index = 0, locale }: Props) {
  const t = getTranslations(locale);
  const isInsideGate = toilet.isInsideGate;
  const hasBabyChanging = toilet.babyChanging !== 'NONE' && toilet.babyChanging !== 'UNKNOWN';

  const walkingTimeText = toilet.walkingTime
    ? t.stations.walkingSeconds.replace('{seconds}', String(toilet.walkingTime))
    : null;

  return (
    <Link
      href={`/toilets/${toilet.toiletId}`}
      className="block animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div
        className={`relative p-4 bg-[var(--card)] rounded-xl card-interactive overflow-hidden shadow-sm ${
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

        <div className="flex justify-between items-start mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <GateBadge isInsideGate={isInsideGate} locale={locale} />
              <CleanlinessIndicator cleanliness={toilet.cleanliness} locale={locale} />
            </div>
            <h3 className="font-semibold text-[var(--foreground)]">
              {toilet.gateName
                ? getDisplayName(toilet.gateName, toilet.gateNameEn, locale)
                : t.stations.gateInfoNone}
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
              {toilet.floor && `${toilet.floor}`}
              {toilet.floor && walkingTimeText && ' · '}
              {walkingTimeText}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)] flex-shrink-0" />
        </div>

        {/* 設備アイコン */}
        <div className="flex gap-2">
          <FacilityIcon active={toilet.hasWashlet} icon={Droplets} label={t.stations.washlet} />
          <FacilityIcon active={toilet.hasMultipurpose} icon={Accessibility} label={t.stations.multipurposeToilet} />
          <FacilityIcon active={hasBabyChanging} icon={Baby} label={t.stations.babyChangingTable} />
        </div>
      </div>
    </Link>
  );
}
