import { z } from 'zod';

export const stationSchema = z.object({
  stationId: z.string(),
  name: z.string(),
  nameEn: z.string().nullable(),
  toiletCount: z.number(),
  congestionIndex: z.number().nullable(),
});

export type Station = z.infer<typeof stationSchema>;

export const listStationsResponseSchema = z.array(stationSchema);

export type ListStationsResponse = z.infer<typeof listStationsResponseSchema>;
