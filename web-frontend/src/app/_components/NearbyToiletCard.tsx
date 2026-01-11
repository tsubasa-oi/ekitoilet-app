'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { NearbyToilet } from '@/schemas/nearby/nearby.schema';
import { useTranslation, getDisplayName } from '@/lib/i18n';

type Props = {
  toilet: NearbyToilet;
};

export function NearbyToiletCard({ toilet }: Props) {
  const { t, locale } = useTranslation();

  const stationDisplayName = getDisplayName(toilet.stationName, toilet.stationNameEn, locale);
  const gateDisplayName = toilet.gateName
    ? getDisplayName(toilet.gateName, toilet.gateNameEn, locale)
    : t.stations.gateInfoNone;

  return (
    <Link href={`/toilets/${toilet.toiletId}`}>
      <Card className="hover:bg-accent transition-colors">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{stationDisplayName}</h3>
              <p className="text-sm text-muted-foreground">
                {gateDisplayName} /{' '}
                {toilet.isInsideGate ? t.stations.insideGate : t.stations.outsideGate}
              </p>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold">{toilet.distance}m</span>
            </div>
          </div>
          <div className="flex gap-2 mt-2 flex-wrap">
            {toilet.hasWashlet && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {t.home.washlet}
              </span>
            )}
            {toilet.hasMultipurpose && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {t.home.multipurpose}
              </span>
            )}
            {toilet.babyChanging !== 'NONE' && toilet.babyChanging !== 'UNKNOWN' && (
              <span className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded">
                {t.home.babyChanging}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
