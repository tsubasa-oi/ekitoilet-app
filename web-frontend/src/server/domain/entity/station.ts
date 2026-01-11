import type { Decimal } from "@prisma/client/runtime/library";

export type Station = {
  stationId: bigint;
  name: string;
  nameEn: string | null;
  stationUrl: string | null;
  passengers: number | null;
  lat: Decimal | null;
  lon: Decimal | null;
};

export type StationWithToiletCount = Station & {
  toiletCount: number;
};

export type StationWithCongestionIndex = StationWithToiletCount & {
  congestionIndex: number | null;
};
