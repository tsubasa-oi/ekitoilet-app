import { z } from 'zod';

export const stationSearchResultSchema = z.object({
  stationId: z.string(),
  name: z.string(),
  nameEn: z.string().nullable(),
});

export type StationSearchResult = z.infer<typeof stationSearchResultSchema>;

export const searchStationsResponseSchema = z.array(stationSearchResultSchema);

export type SearchStationsResponse = z.infer<typeof searchStationsResponseSchema>;
