'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { MapPin, ChevronRight, Navigation } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { nearbyStationsResponseSchema } from '@/schemas/nearby/nearby.schema';
import { useTranslation, getDisplayName } from '@/lib/i18n';

const fetcher = createSwrFetcher(nearbyStationsResponseSchema);

type Props = {
  lat: number;
  lon: number;
};

function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

export function NearbyStationList({ lat, lon }: Props) {
  const { t, locale } = useTranslation();
  const { data: stations, isLoading, error } = useSWR(
    `/api/nearby-stations?lat=${lat}&lon=${lon}&radius=5000&limit=5`,
    fetcher
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-20 rounded-lg bg-[var(--card)] animate-pulse"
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

  if (!stations || stations.length === 0) {
    return (
      <div className="text-center text-[var(--color-text-muted)] py-8">
        {t.common.notFound}
      </div>
    );
  }

  const toiletCountText = (count: number) => {
    return locale === 'ja'
      ? `トイレ ${count}件`
      : `${count} toilet${count !== 1 ? 's' : ''}`;
  };

  return (
    <div className="space-y-3">
      {stations.map((station, index) => (
        <Link
          key={station.stationId}
          href={`/stations/${station.stationId}/toilets`}
          className="block animate-fade-in-up"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex items-center gap-4 p-4 bg-[var(--card)] rounded-lg border-l-4 border-[var(--color-accent-glow)] card-interactive line-card-hover">
            <MapPin className="w-5 h-5 text-[var(--color-accent-glow)]" />
            <div className="flex-1">
              <span className="font-medium text-[var(--foreground)]">
                {getDisplayName(station.name, station.nameEn, locale)}
              </span>
              <div className="flex items-center gap-3 mt-1 text-sm text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1">
                  <Navigation className="w-3 h-3" />
                  {formatDistance(station.distance)}
                </span>
                <span>{toiletCountText(station.toiletCount)}</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)]" />
          </div>
        </Link>
      ))}
    </div>
  );
}
