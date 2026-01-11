import { searchStationsByName } from "@/server/infrastructure/repository/station.repository";
import {
  presentStationSearchResults,
  type StationSearchResponse,
} from "@/server/presenter/station.presenter";

export async function searchStations(
  query: string
): Promise<StationSearchResponse[]> {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return [];
  }

  const stations = await searchStationsByName(trimmedQuery);
  return presentStationSearchResults(stations);
}
