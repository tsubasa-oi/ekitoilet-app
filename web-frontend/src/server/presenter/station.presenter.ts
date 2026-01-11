import type { Station, StationWithCongestionIndex } from "@/server/domain/entity/station";

export type StationResponse = {
  stationId: string;
  name: string;
  nameEn: string | null;
  toiletCount: number;
  congestionIndex: number | null;
};

export type StationSearchResponse = {
  stationId: string;
  name: string;
  nameEn: string | null;
};

export function presentStation(station: StationWithCongestionIndex): StationResponse {
  return {
    stationId: station.stationId.toString(),
    name: station.name,
    nameEn: station.nameEn,
    toiletCount: station.toiletCount,
    congestionIndex: station.congestionIndex,
  };
}

export function presentStations(
  stations: StationWithCongestionIndex[]
): StationResponse[] {
  return stations.map(presentStation);
}

export function presentStationSearch(station: Station): StationSearchResponse {
  return {
    stationId: station.stationId.toString(),
    name: station.name,
    nameEn: station.nameEn,
  };
}

export function presentStationSearchResults(
  stations: Station[]
): StationSearchResponse[] {
  return stations.map(presentStationSearch);
}
