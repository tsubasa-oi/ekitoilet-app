import { z } from 'zod';
import {
  babyChangingAvailabilitySchema,
  powderCornerLevelSchema,
  toiletCleanlinessSchema,
} from '../enums.schema';

export const toiletListItemSchema = z.object({
  toiletId: z.string(),
  gateName: z.string().nullable(),
  gateNameEn: z.string().nullable(),
  isInsideGate: z.boolean(),
  floor: z.string().nullable(),
  walkingTime: z.number().nullable(),
  hasWashlet: z.boolean(),
  hasMultipurpose: z.boolean(),
  babyChanging: babyChangingAvailabilitySchema,
  cleanliness: toiletCleanlinessSchema,
});

export type ToiletListItem = z.infer<typeof toiletListItemSchema>;

export const listToiletsResponseSchema = z.array(toiletListItemSchema);

export type ListToiletsResponse = z.infer<typeof listToiletsResponseSchema>;

export const nearestCarSchema = z.object({
  lineId: z.string(),
  lineName: z.string(),
  lineNameEn: z.string().nullable(),
  direction: z.string().nullable(),
  directionEn: z.string().nullable(),
  carNumber: z.number().nullable(),
  formation: z.number().nullable(),
  isElevator: z.boolean(),
  notes: z.string().nullable(),
});

export type NearestCar = z.infer<typeof nearestCarSchema>;

export const toiletDetailSchema = z.object({
  toiletId: z.string(),
  stationId: z.string(),
  gateName: z.string().nullable(),
  gateNameEn: z.string().nullable(),
  isInsideGate: z.boolean(),
  floor: z.string().nullable(),
  walkingTime: z.number().nullable(),
  hasWashlet: z.boolean(),
  hasMultipurpose: z.boolean(),
  babyChanging: babyChangingAvailabilitySchema,
  cleanliness: toiletCleanlinessSchema,
  maleStalls: z.number().nullable(),
  maleUrinals: z.number().nullable(),
  femaleStalls: z.number().nullable(),
  hasFittingBoard: z.boolean(),
  powderCorner: powderCornerLevelSchema,
  hasKidsUrinal: z.boolean(),
  hasBabyRoom: z.boolean(),
  notes: z.string().nullable(),
  nearestCars: z.array(nearestCarSchema),
});

export type ToiletDetail = z.infer<typeof toiletDetailSchema>;
