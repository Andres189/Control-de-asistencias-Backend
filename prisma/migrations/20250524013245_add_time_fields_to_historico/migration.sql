/*
  Warnings:

  - Changed the type of `hora_llegada` on the `historico` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `hora_salida` on the `historico` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "historico" ALTER COLUMN "fecha" SET DATA TYPE DATE,
DROP COLUMN "hora_llegada",
ADD COLUMN     "hora_llegada" TIME NOT NULL,
DROP COLUMN "hora_salida",
ADD COLUMN     "hora_salida" TIME NOT NULL;
