import { z } from 'zod';
import {
  babyChangingAvailabilitySchema,
  powderCornerLevelSchema,
  toiletCleanlinessSchema,
} from '../enums.schema';

// 検索リクエストのスキーマ
export const toiletSearchRequestSchema = z.object({
  lineId: z.string().optional(),
  stationName: z.string().optional(),
  isInsideGate: z.boolean().optional(),
  hasWashlet: z.boolean().optional(),
  hasMultipurpose: z.boolean().optional(),
  hasBabyChanging: z.boolean().optional(),
  cleanliness: toiletCleanlinessSchema.optional(),
  minStalls: z.number().optional(),
  powderCorner: z.array(powderCornerLevelSchema).optional(),
});

export type ToiletSearchRequest = z.infer<typeof toiletSearchRequestSchema>;

// 検索結果のトイレスキーマ
export const searchResultToiletSchema = z.object({
  toiletId: z.string(),
  stationId: z.string(),
  stationName: z.string(),
  stationNameEn: z.string().nullable(),
  gateName: z.string().nullable(),
  gateNameEn: z.string().nullable(),
  isInsideGate: z.boolean(),
  floor: z.string().nullable(),
  hasWashlet: z.boolean(),
  hasMultipurpose: z.boolean(),
  babyChanging: babyChangingAvailabilitySchema,
  cleanliness: toiletCleanlinessSchema,
  powderCorner: powderCornerLevelSchema,
  maleStalls: z.number().nullable(),
  femaleStalls: z.number().nullable(),
  lineNames: z.array(z.string()),
  lineNamesEn: z.array(z.string().nullable()),
});

export type SearchResultToilet = z.infer<typeof searchResultToiletSchema>;

export const toiletSearchResponseSchema = z.array(searchResultToiletSchema);

export type ToiletSearchResponse = z.infer<typeof toiletSearchResponseSchema>;
