import type {
  BabyChangingAvailability,
  PowderCornerLevel,
  ToiletCleanliness,
} from "@prisma/client";
import type { Station } from "./station";

export type Toilet = {
  toiletId: bigint;
  stationId: bigint;
  gateName: string | null;
  gateName_en: string | null;
  isInsideGate: boolean;
  floor: string | null;
  walkingTime: number | null;
  maleStalls: number | null;
  maleUrinals: number | null;
  femaleStalls: number | null;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  hasFittingBoard: boolean;
  powderCorner: PowderCornerLevel;
  hasKidsUrinal: boolean;
  hasBabyRoom: boolean;
  cleanliness: ToiletCleanliness;
  notes: string | null;
};

export type NearestCar = {
  nearestCarId: bigint;
  toiletId: bigint;
  lineId: bigint;
  direction: string | null;
  directionEn: string | null;
  carNumber: number | null;
  formation: number | null;
  isElevator: boolean;
  notes: string | null;
  lineName: string;
  lineNameEn: string | null;
};

export type ToiletWithStation = Toilet & {
  station: Station;
};

export type ToiletWithNearestCars = Toilet & {
  nearestCars: NearestCar[];
};
