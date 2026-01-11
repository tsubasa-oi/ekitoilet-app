import { prisma } from "@/lib/db/prisma";
import type { Station, StationWithToiletCount, StationWithCongestionIndex } from "@/server/domain/entity/station";

// 混雑指数を計算する関数
function calculateCongestionIndex(
  passengers: number | null,
  toilets: { maleStalls: number | null; femaleStalls: number | null }[]
): number | null {
  if (passengers === null || passengers === 0) return null;

  const totalStalls = toilets.reduce((sum, toilet) => {
    return sum + (toilet.maleStalls ?? 0) + (toilet.femaleStalls ?? 0);
  }, 0);

  if (totalStalls === 0) return null;

  return Math.round(passengers / totalStalls);
}

export async function findStationsByLineId(
  lineId: bigint
): Promise<StationWithCongestionIndex[]> {
  const stationLines = await prisma.stationLine.findMany({
    where: { lineId },
    orderBy: { displayOrder: "asc" },
    include: {
      station: {
        include: {
          toilets: {
            select: {
              maleStalls: true,
              femaleStalls: true,
            },
          },
          _count: {
            select: { toilets: true },
          },
        },
      },
    },
  });

  return stationLines.map((sl) => ({
    stationId: sl.station.stationId,
    name: sl.station.name,
    nameEn: sl.station.nameEn,
    stationUrl: sl.station.stationUrl,
    passengers: sl.station.passengers,
    lat: sl.station.lat,
    lon: sl.station.lon,
    toiletCount: sl.station._count.toilets,
    congestionIndex: calculateCongestionIndex(sl.station.passengers, sl.station.toilets),
  }));
}

export async function findStationById(
  stationId: bigint
): Promise<Station | null> {
  const station = await prisma.station.findUnique({
    where: { stationId },
  });

  if (!station) return null;

  return {
    stationId: station.stationId,
    name: station.name,
    nameEn: station.nameEn,
    stationUrl: station.stationUrl,
    passengers: station.passengers,
    lat: station.lat,
    lon: station.lon,
  };
}

export async function searchStationsByName(
  query: string,
  limit: number = 10
): Promise<Station[]> {
  const stations = await prisma.station.findMany({
    where: {
      name: {
        contains: query,
      },
    },
    orderBy: { name: "asc" },
    take: limit,
  });

  return stations.map((station) => ({
    stationId: station.stationId,
    name: station.name,
    nameEn: station.nameEn,
    stationUrl: station.stationUrl,
    passengers: station.passengers,
    lat: station.lat,
    lon: station.lon,
  }));
}

export async function findAllStationsWithToiletCount(): Promise<StationWithToiletCount[]> {
  const stations = await prisma.station.findMany({
    where: {
      lat: { not: null },
      lon: { not: null },
    },
    include: {
      _count: {
        select: { toilets: true },
      },
    },
  });

  return stations.map((station) => ({
    stationId: station.stationId,
    name: station.name,
    nameEn: station.nameEn,
    stationUrl: station.stationUrl,
    passengers: station.passengers,
    lat: station.lat,
    lon: station.lon,
    toiletCount: station._count.toilets,
  }));
}
