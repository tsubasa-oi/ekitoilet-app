import {
  calculateHaversineDistance,
  validateCoordinates,
} from "@/server/domain/service/location.service";
import { findAllToiletsWithStation } from "@/server/infrastructure/repository/toilet.repository";
import {
  presentNearbyToilet,
  type NearbyToiletResponse,
} from "@/server/presenter/toilet.presenter";

export type FindNearbyToiletsResult =
  | { success: true; toilets: NearbyToiletResponse[] }
  | { success: false; error: string };

export async function findNearbyToilets(
  lat: number,
  lon: number,
  radius: number,
  limit: number
): Promise<FindNearbyToiletsResult> {
  const validation = validateCoordinates(lat, lon);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const toilets = await findAllToiletsWithStation();

  const toiletsWithDistance = toilets
    .filter((toilet) => toilet.station.lat !== null && toilet.station.lon !== null)
    .map((toilet) => ({
      toilet,
      distance: calculateHaversineDistance(
        lat,
        lon,
        Number(toilet.station.lat),
        Number(toilet.station.lon)
      ),
    }))
    .filter((item) => item.distance <= radius)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);

  const response = toiletsWithDistance.map(({ toilet, distance }) =>
    presentNearbyToilet(toilet, distance)
  );

  return { success: true, toilets: response };
}
