import { z } from 'zod';

export const babyChangingAvailabilitySchema = z.enum([
  'NONE',
  'ONLY_MULTIPURPOSE',
  'ONLY_WOMEN',
  'WOMEN_AND_MULTIPURPOSE',
  'FULL',
  'UNKNOWN',
]);

export type BabyChangingAvailability = z.infer<typeof babyChangingAvailabilitySchema>;

export const powderCornerLevelSchema = z.enum([
  'NONE',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'UNKNOWN',
]);

export type PowderCornerLevel = z.infer<typeof powderCornerLevelSchema>;

export const toiletCleanlinessSchema = z.enum([
  'CLEAN',
  'NORMAL',
  'DIRTY',
  'UNKNOWN',
]);

export type ToiletCleanliness = z.infer<typeof toiletCleanlinessSchema>;
