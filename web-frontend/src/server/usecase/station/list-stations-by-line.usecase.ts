import { findLineById } from "@/server/infrastructure/repository/line.repository";
import { findStationsByLineId } from "@/server/infrastructure/repository/station.repository";
import {
  presentStations,
  type StationResponse,
} from "@/server/presenter/station.presenter";

export async function listStationsByLine(
  lineId: string
): Promise<StationResponse[] | null> {
  const line = await findLineById(BigInt(lineId));
  if (!line) return null;

  const stations = await findStationsByLineId(BigInt(lineId));
  return presentStations(stations);
}
