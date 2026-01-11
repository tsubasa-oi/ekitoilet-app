/*
  Warnings:

  - A unique constraint covering the columns `[name_en]` on the table `line` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name_en]` on the table `station` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "line" ADD COLUMN     "name_en" TEXT;

-- AlterTable
ALTER TABLE "station" ADD COLUMN     "name_en" TEXT;

-- AlterTable
ALTER TABLE "toilet" ADD COLUMN     "gate_name_en" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "line_name_en_key" ON "line"("name_en");

-- CreateIndex
CREATE UNIQUE INDEX "station_name_en_key" ON "station"("name_en");
