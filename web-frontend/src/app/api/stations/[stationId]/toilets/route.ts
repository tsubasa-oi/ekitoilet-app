import { NextResponse } from "next/server";
import type { BabyChangingAvailability } from "@prisma/client";
import { listToiletsByStation } from "@/server/usecase/toilet/list-toilets.usecase";

type Params = {
  params: Promise<{ stationId: string }>;
};

const BABY_CHANGING_VALUES = new Set([
  "NONE",
  "ONLY_MULTIPURPOSE",
  "ONLY_WOMEN",
  "WOMEN_AND_MULTIPURPOSE",
  "FULL",
  "UNKNOWN",
]);

function parseBabyChanging(
  value: string | null
): BabyChangingAvailability | undefined {
  if (value && BABY_CHANGING_VALUES.has(value)) {
    return value as BabyChangingAvailability;
  }
  return undefined;
}

export async function GET(request: Request, { params }: Params) {
  const { stationId } = await params;
  const { searchParams } = new URL(request.url);

  const filters = {
    hasWashlet: searchParams.get("hasWashlet") === "true",
    hasMultipurpose: searchParams.get("hasMultipurpose") === "true",
    babyChanging: parseBabyChanging(searchParams.get("babyChanging")),
  };

  const toilets = await listToiletsByStation(stationId, filters);

  if (!toilets) {
    return NextResponse.json({ message: "駅が見つかりません" }, { status: 404 });
  }

  return NextResponse.json(toilets);
}
