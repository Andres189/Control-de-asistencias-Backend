-- CreateEnum
CREATE TYPE "estado" AS ENUM ('pendiente', 'finalizado');

-- CreateTable
CREATE TABLE "tarea" (
    "id" SERIAL NOT NULL,
    "tarea" TEXT NOT NULL,
    "estado" "estado" NOT NULL,
    "usuario_id" INTEGER NOT NULL,

    CONSTRAINT "tarea_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tarea" ADD CONSTRAINT "tarea_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
