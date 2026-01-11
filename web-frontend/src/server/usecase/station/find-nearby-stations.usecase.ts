import {
  calculateHaversineDistance,
  validateCoordinates,
} from "@/server/domain/service/location.service";
import { findAllStationsWithToiletCount } from "@/server/infrastructure/repository/station.repository";

export type NearbyStationResponse = {
  stationId: string;
  name: string;
  nameEn: string | null;
  toiletCount: number;
  distance: number;
};

export type FindNearbyStationsResult =
  | { success: true; stations: NearbyStationResponse[] }
  | { success: false; error: string };

export async function findNearbyStations(
  lat: number,
  lon: number,
  radius: number,
  limit: number
): Promise<FindNearbyStationsResult> {
  const validation = validateCoordinates(lat, lon);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const stations = await findAllStationsWithToiletCount();

  const stationsWithDistance = stations
    .filter((station) => station.lat !== null && station.lon !== null)
    .map((station) => ({
      station,
      distance: calculateHaversineDistance(
        lat,
        lon,
        Number(station.lat),
        Number(station.lon)
      ),
    }))
    .filter((item) => item.distance <= radius)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);

  const response: NearbyStationResponse[] = stationsWithDistance.map(
    ({ station, distance }) => ({
      stationId: station.stationId.toString(),
      name: station.name,
      nameEn: station.nameEn,
      toiletCount: station.toiletCount,
      distance: Math.round(distance),
    })
  );

  return { success: true, stations: response };
}
