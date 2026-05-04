/*
  Warnings:

  - You are about to drop the column `salon_apartado_id` on the `clase_registro` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "clase_registro" DROP CONSTRAINT "clase_registro_salon_apartado_id_fkey";

-- AlterTable
ALTER TABLE "clase_registro" DROP COLUMN "salon_apartado_id";
