import type { BabyChangingAvailability } from "@prisma/client";
import { findStationById } from "@/server/infrastructure/repository/station.repository";
import { findToiletsByStationId } from "@/server/infrastructure/repository/toilet.repository";
import {
  presentToiletList,
  type ToiletListResponse,
} from "@/server/presenter/toilet.presenter";

export type ListToiletsFilters = {
  hasWashlet?: boolean;
  hasMultipurpose?: boolean;
  babyChanging?: BabyChangingAvailability;
};

export async function listToiletsByStation(
  stationId: string,
  filters?: ListToiletsFilters
): Promise<ToiletListResponse[] | null> {
  const station = await findStationById(BigInt(stationId));
  if (!station) return null;

  const toilets = await findToiletsByStationId(BigInt(stationId), filters);
  return presentToiletList(toilets);
}
