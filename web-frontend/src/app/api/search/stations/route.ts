import { NextResponse } from "next/server";
import { searchStations } from "@/server/usecase/search/search-stations.usecase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";

  const stations = await searchStations(query);
  return NextResponse.json(stations);
}
