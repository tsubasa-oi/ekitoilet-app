import type { BabyChangingAvailability, PowderCornerLevel, ToiletCleanliness } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import type {
  Toilet,
  ToiletWithNearestCars,
  ToiletWithStation,
} from "@/server/domain/entity/toilet";

export type ToiletWithStationAndLines = ToiletWithStation & {
  lineNames: string[];
  lineNamesEn: (string | null)[];
};

export type ToiletFilters = {
  hasWashlet?: boolean;
  hasMultipurpose?: boolean;
  babyChanging?: BabyChangingAvailability;
};

export async function findToiletsByStationId(
  stationId: bigint,
  filters?: ToiletFilters
): Promise<Toilet[]> {
  const where: Record<string, unknown> = { stationId };

  if (filters?.hasWashlet) {
    where.hasWashlet = true;
  }
  if (filters?.hasMultipurpose) {
    where.hasMultipurpose = true;
  }
  if (filters?.babyChanging && filters.babyChanging !== "NONE") {
    where.babyChanging = { not: "NONE" };
  }

  return prisma.toilet.findMany({
    where,
    orderBy: [{ gateName: "asc" }, { floor: "asc" }],
  });
}

export async function findToiletById(
  toiletId: bigint
): Promise<ToiletWithNearestCars | null> {
  const toilet = await prisma.toilet.findUnique({
    where: { toiletId },
    include: {
      nearestCars: {
        include: {
          line: true,
        },
      },
    },
  });

  if (!toilet) return null;

  return {
    ...toilet,
    nearestCars: toilet.nearestCars.map((nc) => ({
      nearestCarId: nc.nearestCarId,
      toiletId: nc.toiletId,
      lineId: nc.lineId,
      direction: nc.direction,
      directionEn: nc.directionEn,
      carNumber: nc.carNumber,
      formation: nc.formation,
      isElevator: nc.isElevator,
      notes: nc.notes,
      lineName: nc.line.name,
      lineNameEn: nc.line.nameEn,
    })),
  };
}

export async function findAllToiletsWithStation(): Promise<ToiletWithStation[]> {
  const toilets = await prisma.toilet.findMany({
    include: {
      station: true,
    },
  });

  return toilets.map((toilet) => ({
    ...toilet,
    station: {
      stationId: toilet.station.stationId,
      name: toilet.station.name,
      nameEn: toilet.station.nameEn,
      stationUrl: toilet.station.stationUrl,
      passengers: toilet.station.passengers,
      lat: toilet.station.lat,
      lon: toilet.station.lon,
    },
  }));
}

export type AdvancedToiletFilters = {
  lineId?: bigint;
  stationName?: string;
  isInsideGate?: boolean;
  hasWashlet?: boolean;
  hasMultipurpose?: boolean;
  hasBabyChanging?: boolean;
  cleanliness?: ToiletCleanliness;
  minStalls?: number;
  powderCorner?: PowderCornerLevel[];
};

export async function searchToilets(
  filters: AdvancedToiletFilters,
  limit: number = 50
): Promise<ToiletWithStationAndLines[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {};

  // 駅名フィルター
  if (filters.stationName) {
    where.station = {
      name: {
        contains: filters.stationName,
      },
    };
  }

  // 路線フィルター
  if (filters.lineId) {
    where.station = {
      ...where.station,
      stationLines: {
        some: {
          lineId: filters.lineId,
        },
      },
    };
  }

  // 改札内外フィルター
  if (filters.isInsideGate !== undefined) {
    where.isInsideGate = filters.isInsideGate;
  }

  // ウォシュレットフィルター
  if (filters.hasWashlet) {
    where.hasWashlet = true;
  }

  // 多機能トイレフィルター
  if (filters.hasMultipurpose) {
    where.hasMultipurpose = true;
  }

  // おむつ交換台フィルター
  if (filters.hasBabyChanging) {
    where.babyChanging = {
      not: "NONE",
    };
  }

  // 綺麗度フィルター
  if (filters.cleanliness) {
    where.cleanliness = filters.cleanliness;
  }

  // 個室数フィルター (男性 + 女性の合計)
  if (filters.minStalls && filters.minStalls > 0) {
    where.OR = [
      { maleStalls: { gte: filters.minStalls } },
      { femaleStalls: { gte: filters.minStalls } },
    ];
  }

  // パウダーコーナーフィルター
  if (filters.powderCorner && filters.powderCorner.length > 0) {
    where.powderCorner = {
      in: filters.powderCorner,
    };
  }

  const toilets = await prisma.toilet.findMany({
    where,
    include: {
      station: {
        include: {
          stationLines: {
            include: {
              line: true,
            },
          },
        },
      },
    },
    orderBy: [
      { station: { name: "asc" } },
      { gateName: "asc" },
    ],
    take: limit,
  });

  return toilets.map((toilet) => ({
    ...toilet,
    station: {
      stationId: toilet.station.stationId,
      name: toilet.station.name,
      nameEn: toilet.station.nameEn,
      stationUrl: toilet.station.stationUrl,
      passengers: toilet.station.passengers,
      lat: toilet.station.lat,
      lon: toilet.station.lon,
    },
    lineNames: toilet.station.stationLines.map((sl) => sl.line.name),
    lineNamesEn: toilet.station.stationLines.map((sl) => sl.line.nameEn),
  }));
}
