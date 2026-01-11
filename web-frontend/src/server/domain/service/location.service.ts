export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export type CoordinateValidationResult =
  | { valid: true }
  | { valid: false; error: string };

export function validateCoordinates(
  lat: number,
  lon: number
): CoordinateValidationResult {
  if (isNaN(lat) || isNaN(lon)) {
    return { valid: false, error: "緯度・経度が不正です" };
  }

  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return { valid: false, error: "緯度・経度の範囲が不正です" };
  }

  return { valid: true };
}
