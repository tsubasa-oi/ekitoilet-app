import type { PowderCornerLevel, ToiletCleanliness } from "@prisma/client";
import {
  searchToilets,
  type AdvancedToiletFilters,
} from "@/server/infrastructure/repository/toilet.repository";

export type SearchToiletsRequest = {
  lineId?: string;
  stationName?: string;
  isInsideGate?: boolean;
  hasWashlet?: boolean;
  hasMultipurpose?: boolean;
  hasBabyChanging?: boolean;
  cleanliness?: ToiletCleanliness;
  minStalls?: number;
  powderCorner?: PowderCornerLevel[];
};

export type SearchToiletsResultItem = {
  toiletId: string;
  stationId: string;
  stationName: string;
  stationNameEn: string | null;
  gateName: string | null;
  gateNameEn: string | null;
  isInsideGate: boolean;
  floor: string | null;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: string;
  cleanliness: string;
  powderCorner: string;
  maleStalls: number | null;
  femaleStalls: number | null;
  lineNames: string[];
  lineNamesEn: (string | null)[];
};

export type SearchToiletsResult =
  | { success: true; toilets: SearchToiletsResultItem[] }
  | { success: false; error: string };

export async function searchToiletsUsecase(
  request: SearchToiletsRequest
): Promise<SearchToiletsResult> {
  try {
    const filters: AdvancedToiletFilters = {
      lineId: request.lineId ? BigInt(request.lineId) : undefined,
      stationName: request.stationName,
      isInsideGate: request.isInsideGate,
      hasWashlet: request.hasWashlet,
      hasMultipurpose: request.hasMultipurpose,
      hasBabyChanging: request.hasBabyChanging,
      cleanliness: request.cleanliness,
      minStalls: request.minStalls,
      powderCorner: request.powderCorner,
    };

    const toilets = await searchToilets(filters);

    const results: SearchToiletsResultItem[] = toilets.map((toilet) => ({
      toiletId: toilet.toiletId.toString(),
      stationId: toilet.stationId.toString(),
      stationName: toilet.station.name,
      stationNameEn: toilet.station.nameEn,
      gateName: toilet.gateName,
      gateNameEn: toilet.gateName_en,
      isInsideGate: toilet.isInsideGate,
      floor: toilet.floor,
      hasWashlet: toilet.hasWashlet,
      hasMultipurpose: toilet.hasMultipurpose,
      babyChanging: toilet.babyChanging,
      cleanliness: toilet.cleanliness,
      powderCorner: toilet.powderCorner,
      maleStalls: toilet.maleStalls,
      femaleStalls: toilet.femaleStalls,
      lineNames: toilet.lineNames,
      lineNamesEn: toilet.lineNamesEn,
    }));

    return { success: true, toilets: results };
  } catch (error) {
    console.error("Search toilets error:", error);
    return { success: false, error: "検索中にエラーが発生しました" };
  }
}
