'use client';

import useSWR from 'swr';
import { Skeleton } from '@/components/ui/skeleton';
import { createSwrFetcher } from '@/lib/fetcher';
import { nearbyToiletsResponseSchema } from '@/schemas/nearby/nearby.schema';
import { NearbyToiletCard } from './NearbyToiletCard';

const fetcher = createSwrFetcher(nearbyToiletsResponseSchema);

type Props = {
  lat: number;
  lon: number;
};

export function NearbyToiletList({ lat, lon }: Props) {
  const { data: toilets, isLoading, error } = useSWR(
    `/api/nearby?lat=${lat}&lon=${lon}&radius=3000&limit=5`,
    fetcher
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-muted-foreground py-8">
        周辺トイレ情報の取得に失敗しました
      </div>
    );
  }

  if (!toilets || toilets.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        周辺にトイレが見つかりませんでした
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {toilets.map((toilet) => (
        <NearbyToiletCard key={toilet.toiletId} toilet={toilet} />
      ))}
    </div>
  );
}
