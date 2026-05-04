-- CreateTable
CREATE TABLE "historico" (
    "id" SERIAL NOT NULL,
    "clase_programada_id" INTEGER NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "hora_llegada" TEXT NOT NULL,
    "hora_salida" TEXT NOT NULL,
    "actividad" TEXT NOT NULL,
    "alumnos_asistencia" INTEGER NOT NULL,

    CONSTRAINT "historico_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "historico" ADD CONSTRAINT "historico_clase_programada_id_fkey" FOREIGN KEY ("clase_programada_id") REFERENCES "clase_programada"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
