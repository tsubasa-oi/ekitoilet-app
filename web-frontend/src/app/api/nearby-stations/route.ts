import { NextResponse } from "next/server";
import { findNearbyStations } from "@/server/usecase/station/find-nearby-stations.usecase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const latStr = searchParams.get("lat");
  const lonStr = searchParams.get("lon");
  const radiusStr = searchParams.get("radius");
  const limitStr = searchParams.get("limit");

  if (!latStr || !lonStr) {
    return NextResponse.json(
      { message: "緯度・経度が必要です" },
      { status: 400 }
    );
  }

  const lat = parseFloat(latStr);
  const lon = parseFloat(lonStr);
  const radius = radiusStr ? parseInt(radiusStr, 10) : 3000;
  const limit = limitStr ? parseInt(limitStr, 10) : 5;

  const result = await findNearbyStations(lat, lon, radius, limit);

  if (!result.success) {
    return NextResponse.json({ message: result.error }, { status: 400 });
  }

  return NextResponse.json(result.stations);
}
