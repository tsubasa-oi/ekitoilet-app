/*
  Warnings:

  - You are about to drop the column `has_baby_changing` on the `toilet` table. All the data in the column will be lost.
  - You are about to drop the column `has_powder_corner` on the `toilet` table. All the data in the column will be lost.
  - The `cleanliness` column on the `toilet` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "BabyChangingAvailability" AS ENUM ('NONE', 'ONLY_MULTIPURPOSE', 'ONLY_WOMEN', 'WOMEN_AND_MULTIPURPOSE', 'FULL', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "PowderCornerLevel" AS ENUM ('NONE', 'SMALL', 'MEDIUM', 'LARGE', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "ToiletCleanliness" AS ENUM ('CLEAN', 'NORMAL', 'DIRTY', 'UNKNOWN');

-- AlterTable
ALTER TABLE "toilet" DROP COLUMN "has_baby_changing",
DROP COLUMN "has_powder_corner",
ADD COLUMN     "baby_changing" "BabyChangingAvailability" NOT NULL DEFAULT 'UNKNOWN',
ADD COLUMN     "powder_corner" "PowderCornerLevel" NOT NULL DEFAULT 'UNKNOWN',
DROP COLUMN "cleanliness",
ADD COLUMN     "cleanliness" "ToiletCleanliness" NOT NULL DEFAULT 'UNKNOWN';
