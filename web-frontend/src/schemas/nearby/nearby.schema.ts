import { z } from 'zod';
import {
  babyChangingAvailabilitySchema,
  toiletCleanlinessSchema,
} from '../enums.schema';

export const nearbyToiletSchema = z.object({
  toiletId: z.string(),
  stationName: z.string(),
  stationNameEn: z.string().nullable(),
  gateName: z.string().nullable(),
  gateNameEn: z.string().nullable(),
  isInsideGate: z.boolean(),
  distance: z.number(),
  hasWashlet: z.boolean(),
  hasMultipurpose: z.boolean(),
  babyChanging: babyChangingAvailabilitySchema,
  cleanliness: toiletCleanlinessSchema,
});

export type NearbyToilet = z.infer<typeof nearbyToiletSchema>;

export const nearbyToiletsResponseSchema = z.array(nearbyToiletSchema);

export type NearbyToiletsResponse = z.infer<typeof nearbyToiletsResponseSchema>;

// Nearby stations schema
export const nearbyStationSchema = z.object({
  stationId: z.string(),
  name: z.string(),
  nameEn: z.string().nullable(),
  toiletCount: z.number(),
  distance: z.number(),
});

export type NearbyStation = z.infer<typeof nearbyStationSchema>;

export const nearbyStationsResponseSchema = z.array(nearbyStationSchema);

export type NearbyStationsResponse = z.infer<typeof nearbyStationsResponseSchema>;
