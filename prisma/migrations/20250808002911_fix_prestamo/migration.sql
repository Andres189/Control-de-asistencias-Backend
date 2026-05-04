/*
  Warnings:

  - Made the column `profesor_id` on table `salon_apartado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `materia_id` on table `salon_apartado` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "salon_apartado" ALTER COLUMN "profesor_id" SET NOT NULL,
ALTER COLUMN "materia_id" SET NOT NULL,
ALTER COLUMN "alumno" DROP NOT NULL;
