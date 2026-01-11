import { z } from 'zod';

export const lineSchema = z.object({
  lineId: z.string(),
  name: z.string(),
  nameEn: z.string().nullable(),
});

export type Line = z.infer<typeof lineSchema>;

export const listLinesResponseSchema = z.array(lineSchema);

export type ListLinesResponse = z.infer<typeof listLinesResponseSchema>;
