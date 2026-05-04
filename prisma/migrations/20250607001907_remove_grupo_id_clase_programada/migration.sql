/*
  Warnings:

  - You are about to drop the column `grupo_id` on the `clase_programada` table. All the data in the column will be lost.
  - The primary key for the `materia` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "clase_programada" DROP CONSTRAINT "clase_programada_materia_id_fkey";

-- DropForeignKey
ALTER TABLE "salon_apartado" DROP CONSTRAINT "salon_apartado_materia_id_fkey";

-- AlterTable
ALTER TABLE "clase_programada" DROP COLUMN "grupo_id",
ALTER COLUMN "materia_id" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "materia" DROP CONSTRAINT "materia_pkey",
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "materia_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "salon_apartado" ALTER COLUMN "materia_id" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "clase_programada" ADD CONSTRAINT "clase_programada_materia_id_fkey" FOREIGN KEY ("materia_id") REFERENCES "materia"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salon_apartado" ADD CONSTRAINT "salon_apartado_materia_id_fkey" FOREIGN KEY ("materia_id") REFERENCES "materia"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
