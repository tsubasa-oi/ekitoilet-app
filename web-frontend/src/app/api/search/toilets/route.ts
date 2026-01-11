import { NextResponse } from "next/server";
import type { PowderCornerLevel, ToiletCleanliness } from "@prisma/client";
import { searchToiletsUsecase } from "@/server/usecase/toilet/search-toilets.usecase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const lineId = searchParams.get("lineId") ?? undefined;
  const stationName = searchParams.get("stationName") ?? undefined;
  const isInsideGateStr = searchParams.get("isInsideGate");
  const hasWashletStr = searchParams.get("hasWashlet");
  const hasMultipurposeStr = searchParams.get("hasMultipurpose");
  const hasBabyChangingStr = searchParams.get("hasBabyChanging");
  const cleanliness = searchParams.get("cleanliness") as ToiletCleanliness | null;
  const minStallsStr = searchParams.get("minStalls");
  const powderCornerStr = searchParams.get("powderCorner");

  const isInsideGate = isInsideGateStr === "true" ? true : isInsideGateStr === "false" ? false : undefined;
  const hasWashlet = hasWashletStr === "true" ? true : undefined;
  const hasMultipurpose = hasMultipurposeStr === "true" ? true : undefined;
  const hasBabyChanging = hasBabyChangingStr === "true" ? true : undefined;
  const minStalls = minStallsStr ? parseInt(minStallsStr, 10) : undefined;
  const powderCorner = powderCornerStr
    ? (powderCornerStr.split(",") as PowderCornerLevel[])
    : undefined;

  const result = await searchToiletsUsecase({
    lineId,
    stationName,
    isInsideGate,
    hasWashlet,
    hasMultipurpose,
    hasBabyChanging,
    cleanliness: cleanliness ?? undefined,
    minStalls,
    powderCorner,
  });

  if (!result.success) {
    return NextResponse.json({ message: result.error }, { status: 400 });
  }

  return NextResponse.json(result.toilets);
}
