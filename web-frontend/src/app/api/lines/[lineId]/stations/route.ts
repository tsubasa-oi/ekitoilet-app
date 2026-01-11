import { NextResponse } from "next/server";
import { listStationsByLine } from "@/server/usecase/station/list-stations-by-line.usecase";

type Params = {
  params: Promise<{ lineId: string }>;
};

export async function GET(_request: Request, { params }: Params) {
  const { lineId } = await params;
  const stations = await listStationsByLine(lineId);

  if (!stations) {
    return NextResponse.json({ message: "路線が見つかりません" }, { status: 404 });
  }

  return NextResponse.json(stations);
}
