'use client';

import { Droplets, Accessibility, Baby, X } from 'lucide-react';
import { getTranslations, type Locale } from '@/lib/i18n';

export type FilterState = {
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  hasBabyChanging: boolean;
};

type Props = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  locale: Locale;
};

function FilterChip({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? 'facility-icon-active'
          : 'bg-[var(--secondary)] text-[var(--color-text-muted)] hover:bg-[var(--accent)]'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}

export function FilterPanel({ filters, onChange, locale }: Props) {
  const t = getTranslations(locale);

  const handleToggle = (key: keyof FilterState) => {
    onChange({ ...filters, [key]: !filters[key] });
  };

  const handleClear = () => {
    onChange({
      hasWashlet: false,
      hasMultipurpose: false,
      hasBabyChanging: false,
    });
  };

  const hasAnyFilter = filters.hasWashlet || filters.hasMultipurpose || filters.hasBabyChanging;

  return (
    <div className="bg-[var(--card)] rounded-lg p-4 mb-4 border border-[var(--border)]">
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-sm text-[var(--color-text-secondary)]">
          {t.stations.facilityFilter}
        </span>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-glow)] transition-colors"
          >
            <X className="w-3 h-3" />
            {t.common.clear}
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={filters.hasWashlet}
          icon={Droplets}
          label={t.stations.washlet}
          onClick={() => handleToggle('hasWashlet')}
        />
        <FilterChip
          active={filters.hasMultipurpose}
          icon={Accessibility}
          label={t.stations.multipurposeToilet}
          onClick={() => handleToggle('hasMultipurpose')}
        />
        <FilterChip
          active={filters.hasBabyChanging}
          icon={Baby}
          label={t.stations.babyChangingTable}
          onClick={() => handleToggle('hasBabyChanging')}
        />
      </div>
    </div>
  );
}
