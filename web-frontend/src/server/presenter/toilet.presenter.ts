import type {
  BabyChangingAvailability,
  PowderCornerLevel,
  ToiletCleanliness,
} from "@prisma/client";
import type {
  Toilet,
  ToiletWithNearestCars,
  ToiletWithStation,
} from "@/server/domain/entity/toilet";

export type ToiletListResponse = {
  toiletId: string;
  gateName: string | null;
  gateNameEn: string | null;
  isInsideGate: boolean;
  floor: string | null;
  walkingTime: number | null;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  cleanliness: ToiletCleanliness;
};

export type ToiletDetailResponse = {
  toiletId: string;
  stationId: string;
  gateName: string | null;
  gateNameEn: string | null;
  isInsideGate: boolean;
  floor: string | null;
  walkingTime: number | null;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  cleanliness: ToiletCleanliness;
  maleStalls: number | null;
  maleUrinals: number | null;
  femaleStalls: number | null;
  hasFittingBoard: boolean;
  powderCorner: PowderCornerLevel;
  hasKidsUrinal: boolean;
  hasBabyRoom: boolean;
  notes: string | null;
  nearestCars: NearestCarResponse[];
};

export type NearestCarResponse = {
  lineId: string;
  lineName: string;
  lineNameEn: string | null;
  direction: string | null;
  directionEn: string | null;
  carNumber: number | null;
  formation: number | null;
  isElevator: boolean;
  notes: string | null;
};

export type NearbyToiletResponse = {
  toiletId: string;
  stationName: string;
  stationNameEn: string | null;
  gateName: string | null;
  gateNameEn: string | null;
  isInsideGate: boolean;
  distance: number;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  cleanliness: ToiletCleanliness;
};

export function presentToiletListItem(toilet: Toilet): ToiletListResponse {
  return {
    toiletId: toilet.toiletId.toString(),
    gateName: toilet.gateName,
    gateNameEn: toilet.gateName_en,
    isInsideGate: toilet.isInsideGate,
    floor: toilet.floor,
    walkingTime: toilet.walkingTime,
    hasWashlet: toilet.hasWashlet,
    hasMultipurpose: toilet.hasMultipurpose,
    babyChanging: toilet.babyChanging,
    cleanliness: toilet.cleanliness,
  };
}

export function presentToiletList(toilets: Toilet[]): ToiletListResponse[] {
  return toilets.map(presentToiletListItem);
}

export function presentToiletDetail(
  toilet: ToiletWithNearestCars
): ToiletDetailResponse {
  return {
    toiletId: toilet.toiletId.toString(),
    stationId: toilet.stationId.toString(),
    gateName: toilet.gateName,
    gateNameEn: toilet.gateName_en,
    isInsideGate: toilet.isInsideGate,
    floor: toilet.floor,
    walkingTime: toilet.walkingTime,
    hasWashlet: toilet.hasWashlet,
    hasMultipurpose: toilet.hasMultipurpose,
    babyChanging: toilet.babyChanging,
    cleanliness: toilet.cleanliness,
    maleStalls: toilet.maleStalls,
    maleUrinals: toilet.maleUrinals,
    femaleStalls: toilet.femaleStalls,
    hasFittingBoard: toilet.hasFittingBoard,
    powderCorner: toilet.powderCorner,
    hasKidsUrinal: toilet.hasKidsUrinal,
    hasBabyRoom: toilet.hasBabyRoom,
    notes: toilet.notes,
    nearestCars: toilet.nearestCars.map((nc) => ({
      lineId: nc.lineId.toString(),
      lineName: nc.lineName,
      lineNameEn: nc.lineNameEn,
      direction: nc.direction,
      directionEn: nc.directionEn,
      carNumber: nc.carNumber,
      formation: nc.formation,
      isElevator: nc.isElevator,
      notes: nc.notes,
    })),
  };
}

export function presentNearbyToilet(
  toilet: ToiletWithStation,
  distance: number
): NearbyToiletResponse {
  return {
    toiletId: toilet.toiletId.toString(),
    stationName: toilet.station.name,
    stationNameEn: toilet.station.nameEn,
    gateName: toilet.gateName,
    gateNameEn: toilet.gateName_en,
    isInsideGate: toilet.isInsideGate,
    distance: Math.round(distance),
    hasWashlet: toilet.hasWashlet,
    hasMultipurpose: toilet.hasMultipurpose,
    babyChanging: toilet.babyChanging,
    cleanliness: toilet.cleanliness,
  };
}
